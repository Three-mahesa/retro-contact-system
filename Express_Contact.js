// Require
const express = require("express");
const app = express();
const { body, validationResult, check } = require("express-validator");
const expressLayouts = require("express-ejs-layouts");
const {
  loadContact,
  findContact,
  Addcontact,
  cekDuplikat,
  deleteContact,
  updateContacts,
} = require("./utils/contact");
const session = require("express-session");
const cookieParser = require("cookie-parser");
const flash = require("connect-flash");
const port = 3000;

//npm
app.set("view engine", "ejs");
app.use(expressLayouts);
app.use(cookieParser("secret"));
app.use(
  session({
    cookie: { maxAge: 6000 },
    secret: "secret",
    resave: true,
    saveUninitialized: true,
  }),
);
app.use(flash());
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

//Application level middleware
app.use((req, res, next) => {
  console.log(`Time: ${Date.now()}`);
  next();
});


app.get("/", (req, res) => {

  //index
  const contacts = loadContact();
  res.render("index", {
    title: "Index",
    layout: "layouts/main-layout",
    currentPage: "beranda",
    contacts,
  });
});

//about
app.get("/about", (req, res) => {
  res.render("about", {
    title: "about",
    layout: "layouts/main-layout",
    currentPage: "tentang",
  });
});

//contact
app.get("/contact", (req, res) => {
  const contacts = loadContact();
  console.log(contacts);
  res.render("contact", {
    title: "contact",
    layout: "layouts/main-layout",
    currentPage: "kontak",
    contacts: contacts,
    msg: req.flash("msg"),
  });
});

// Add
app.get("/contact/add", (req, res) => {
  res.render("add_contact", {
    title: "Form Tambah Data Contact",
    layout: "layouts/main-layout",
    currentPage: "kontak",
  });
});

//post
app.post(
  "/contact",
  [
    body("nama").custom((inputUser) => {
      const duplikat = cekDuplikat(inputUser);
      if (duplikat) {
        throw new Error("Nama contact sudah Digunakan!");
      }
      return true;
    }),
    check("gmail", ` Format email tidak valid`).isEmail(),
    check("nomer", `         Format nomor HP tidak valid`).isMobilePhone(
      "id-ID",
    ),
  ],
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.render("add_contact", {
        title: "Form Tambah Data Contact",
        layout: "layouts/main-layout",
        currentPage: "kontak",
        errors: errors.array(),
      });
    } else {
      Addcontact(req.body);
      //kirim flash message
      req.flash("msg", "Data contact Berhasil ditambahkan");
      res.redirect("/contact");
    }
  },
);

//delete
app.get("/contact/delete/:nama", (req, res) => {
  const contact = findContact(req.params.nama);

  //jika kosong
  if (!contact) {
    res.status(404);
    res.send("data kosong");
  } else {
    deleteContact(req.params.nama);
    req.flash("msg", "Data contact Berhasil Di Delete");
    res.redirect("/contact");
  }
});

//Edit
app.get("/contact/edit/:nama", (req, res) => {
  const contact = findContact(req.params.nama);

  res.render("editContact", {
    title: "Form Ubah Data Contact",
    layout: "layouts/main-layout",
    currentPage: "kontak",
    contact: contact,
  });
});

//update
app.post(
  "/contact/upadate",
  [
    body("nama").custom((inputUser, { req }) => {
      const duplikat = cekDuplikat(inputUser);
      if (inputUser !== req.body.oldname && duplikat) {
        throw new Error("Nama contact sudah Digunakan!");
      }
      return true;
    }),
    check("gmail", ` Format email tidak valid`).isEmail(),
    check("nomer", `         Format nomor HP tidak valid`).isMobilePhone(
      "id-ID",
    ),
  ],
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.render("editContact", {
        title: "Form Ubah Data Contact",
        layout: "layouts/main-layout",
        currentPage: "kontak",
        errors: errors.array(),
        contact: req.body,
      });
    } else {
      updateContacts(req.body);
      //kirim flash message
      req.flash("msg", "Data contact Berhasil ditambahkan");
      res.redirect("/contact");
    }
  },
);

//detail
app.get("/contact/:nama", (req, res) => {
  //contoh:
  //http://localhost:3000/contact/name
  const contact = findContact(req.params.nama);
  res.render("detail", {
    title: "Detail",
    layout: "layouts/main-layout",
    currentPage: "kontak",
    contact: contact,
  });
});

app.use((req, res) => {
  res.status(404);
  res.send("<h1>404</h1>");
});

//cara untuk mengaktifkan sebuah web nya
app.listen(port, () => {
  console.log(`Example app listen at http://localhost:${port}`);
});
