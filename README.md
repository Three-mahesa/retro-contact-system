<div align="center">

```
██████╗ ███████╗████████╗██████╗  ██████╗      ██████╗ ██████╗ ███╗   ██╗████████╗ █████╗  ██████╗████████╗
██╔══██╗██╔════╝╚══██╔══╝██╔══██╗██╔═══██╗    ██╔════╝██╔═══██╗████╗  ██║╚══██╔══╝██╔══██╗██╔════╝╚══██╔══╝
██████╔╝█████╗     ██║   ██████╔╝██║   ██║    ██║     ██║   ██║██╔██╗ ██║   ██║   ███████║██║        ██║   
██╔══██╗██╔══╝     ██║   ██╔══██╗██║   ██║    ██║     ██║   ██║██║╚██╗██║   ██║   ██╔══██║██║        ██║   
██║  ██║███████╗   ██║   ██║  ██║╚██████╔╝    ╚██████╗╚██████╔╝██║ ╚████║   ██║   ██║  ██║╚██████╗   ██║   
╚═╝  ╚═╝╚══════╝   ╚═╝   ╚═╝  ╚═╝ ╚═════╝      ╚═════╝ ╚═════╝ ╚═╝  ╚═══╝   ╚═╝   ╚═╝  ╚═╝ ╚═════╝   ╚═╝   
```

**Aplikasi Manajemen Kontak berbasis Web — dibangun dengan Node.js & Express**

![Node.js](https://img.shields.io/badge/Node.js-18.x-339933?style=flat-square&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-4.x-000000?style=flat-square&logo=express&logoColor=white)
![EJS](https://img.shields.io/badge/EJS-Template-B4CA65?style=flat-square)
![License](https://img.shields.io/badge/License-ISC-blue?style=flat-square)
![Status](https://img.shields.io/badge/Status-Active-brightgreen?style=flat-square)

</div>

---

## 📋 Daftar Isi

- [Tentang Proyek](#-tentang-proyek)
- [Fitur](#-fitur)
- [Tech Stack](#-tech-stack)
- [Struktur Proyek](#-struktur-proyek)
- [Instalasi](#-instalasi)
- [Cara Penggunaan](#-cara-penggunaan)
- [API Routes](#-api-routes)
- [Validasi Data](#-validasi-data)
- [Developer](#-developer)

---

## 🖥️ Tentang Proyek

**Retro Contact System** adalah aplikasi manajemen kontak berbasis web yang dibangun menggunakan **Node.js** dan **Express.js**. Proyek ini merupakan bagian dari perjalanan belajar *backend development* menggunakan ekosistem JavaScript/Node.js.

Aplikasi ini memungkinkan pengguna untuk menyimpan, melihat, mengedit, dan menghapus data kontak secara efisien. Data disimpan dalam format **JSON lokal** tanpa memerlukan database eksternal, cocok sebagai proyek pembelajaran yang ringan dan mudah dijalankan.

Antarmuka dirancang dengan gaya **terminal klasik era 1980-an** — memberikan pengalaman unik yang memadukan estetika retro dengan fungsionalitas modern.

---

## ✨ Fitur

| Fitur | Deskripsi |
|---|---|
| ➕ **Tambah Kontak** | Menambahkan kontak baru dengan form validasi otomatis |
| 📋 **Lihat Semua Kontak** | Menampilkan daftar seluruh kontak yang tersimpan |
| 🔍 **Detail Kontak** | Melihat informasi lengkap kontak secara individual |
| ✏️ **Edit Kontak** | Memperbarui data kontak yang sudah ada |
| 🗑️ **Hapus Kontak** | Menghapus kontak dari sistem dengan aman |
| 🔒 **Cek Duplikat** | Mencegah nama kontak yang sama masuk ke sistem |
| ✅ **Validasi Email** | Memastikan format email yang dimasukkan valid |
| 📱 **Validasi Nomor HP** | Memvalidasi nomor HP sesuai format Indonesia (`id-ID`) |
| 💬 **Flash Message** | Notifikasi instan setelah setiap aksi (tambah/edit/hapus) |

---

## 🛠️ Tech Stack

```
Backend
├── Node.js          — Runtime JavaScript di sisi server
├── Express.js       — Framework web minimalis untuk Node.js
├── express-validator — Validasi & sanitasi input dari form
├── express-session  — Manajemen sesi pengguna
├── connect-flash    — Flash message berbasis sesi
└── cookie-parser    — Parser untuk HTTP cookies

Frontend / Templating
├── EJS              — Embedded JavaScript templating engine
└── express-ejs-layouts — Sistem layout reusable untuk EJS

Storage
└── JSON File        — Penyimpanan data kontak lokal (Data/contacts.json)

Dev Tools
└── nodemon          — Auto-restart server saat file berubah
```

---

## 📁 Struktur Proyek

```
15_NodeJs/
├── Data/
│   └── contacts.json          # Database kontak (format JSON)
├── public/
│   └── css/
│       └── style.css          # Stylesheet utama (retro terminal theme)
├── utils/
│   └── contact.js             # Fungsi CRUD untuk data kontak
├── views/
│   ├── layouts/
│   │   ├── main-layout.ejs    # Layout utama (wrapper halaman)
│   │   └── nav.ejs            # Komponen navigasi
│   ├── index.ejs              # Halaman beranda
│   ├── about.ejs              # Halaman tentang
│   ├── contact.ejs            # Daftar semua kontak
│   ├── add_contact.ejs        # Form tambah kontak
│   ├── editContact.ejs        # Form edit kontak
│   └── detail.ejs             # Detail kontak
├── Express_Contact.js         # Entry point aplikasi
├── package.json
└── package-lock.json
```

---

## ⚙️ Instalasi

### Prasyarat

Pastikan sudah terinstall:
- [Node.js](https://nodejs.org/) versi 14 atau lebih baru
- npm (sudah termasuk dalam instalasi Node.js)

### Langkah Instalasi

**1. Clone repository ini**

```bash
git clone https://github.com/username/retro-contact-system.git
cd retro-contact-system
```

**2. Install semua dependensi**

```bash
npm install
```

**3. Jalankan aplikasi**

```bash
# Mode development (dengan nodemon — auto-restart)
npm start

# Atau jalankan langsung
node Express_Contact.js
```

**4. Buka di browser**

```
http://localhost:3000
```

---

## 🚀 Cara Penggunaan

```
1. Buka http://localhost:3000 di browser
2. Klik menu "KONTAK" di navigasi
3. Gunakan tombol "TAMBAH DATA" untuk menambah kontak baru
4. Isi form dengan nama, email, nomor HP, dan alamat
5. Klik nama kontak untuk melihat detail
6. Gunakan tombol EDIT atau HAPUS untuk mengelola kontak
```

**Format data kontak yang tersimpan:**
```json
{
  "nama": "Three Mahesa",
  "gmail": "three@example.com",
  "nomer": "081234567890",
  "alamat": "Pekalongan, Jawa Tengah"
}
```

---

## 🗺️ API Routes

| Method | Route | Deskripsi |
|--------|-------|-----------|
| `GET` | `/` | Halaman beranda |
| `GET` | `/about` | Halaman tentang aplikasi |
| `GET` | `/contact` | Daftar semua kontak |
| `GET` | `/contact/add` | Form tambah kontak |
| `POST` | `/contact` | Simpan kontak baru |
| `GET` | `/contact/:nama` | Detail kontak berdasarkan nama |
| `GET` | `/contact/edit/:nama` | Form edit kontak |
| `POST` | `/contact/upadate` | Perbarui data kontak |
| `GET` | `/contact/delete/:nama` | Hapus kontak |

---

## 🔍 Validasi Data

Setiap kontak yang ditambahkan atau diperbarui akan melewati validasi:

- **Nama** — Tidak boleh duplikat dengan kontak yang sudah ada
- **Email** — Harus berformat email yang valid (contoh: `user@domain.com`)
- **Nomor HP** — Harus sesuai format nomor Indonesia (`id-ID`), contoh: `081234567890`

Jika validasi gagal, form akan menampilkan pesan error yang sesuai tanpa kehilangan data yang sudah diisi.

---

## 👨‍💻 Developer

<div align="center">

**Three Mahesa Agsa Ramadhan**

*Backend Developer — Pekalongan, Jawa Tengah, Indonesia*

Proyek ini dibuat sebagai bagian dari pembelajaran backend development menggunakan JavaScript dan ekosistem Node.js.

---

*"Build something. Learn from it. Ship it."*

</div>
