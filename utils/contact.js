//Require
const fs = require("fs"); //manipulasi file system

//Pengecekan
//dimana apakah ada sebuah folder Data jika tidak ada buatkan
const dirPath = "./Data";
if (!fs.existsSync(dirPath)) {
  fs.mkdirSync(dirPath);
}

//setelah itu apakah di dalam folder Data ada file contacts jika tidak buatkan
const dataPath = "./Data/contacts.json";
if (!fs.existsSync(dataPath)) {
  fs.writeFileSync(dataPath, "[]", "utf-8");
}

//membaca serta mengubah menjadi array
//Dimana awalnya akan dibaca dulu file contacts setelah dibaca ubah menjadi bentuk array
const loadContact = () => {
  const readJsonContact = fs.readFileSync("Data/contacts.json", "utf-8");
  const contactArray = JSON.parse(readJsonContact);
  return contactArray;
};

//cari contact berdasarkan nama
const findContact = (nama) => {
  const mencari = loadContact();

  //mencari nama yang sesuai
  const hasil = mencari.find(
    (isi) => isi.nama.toLowerCase() === nama.toLowerCase(),
  );
  return hasil;
};

//menulis / menimpa file contacts.jsop dengan yang baru
const saveContacts = (ContactsBaru) => {
  fs.writeFileSync("Data/contacts.json", JSON.stringify(ContactsBaru, null, 2));
};

//menambahkan data contact baru
const Addcontact = (Add) => {
  const contacts = loadContact();
  contacts.push(Add);
  saveContacts(contacts);
};

//cek nama yang duplikat
const cekDuplikat = (nama) => {
  const DataContacts = loadContact();
  return DataContacts.find((cari) => cari.nama === nama);
};


//hapus contact
const deleteContact =(nama)=>{
  const isi = loadContact();
  const fillteredContacts = isi.filter((hasil)=>{
    return hasil.nama !== nama
  })
saveContacts(fillteredContacts);
}

//update / timpa
const updateContacts = (contactBaru)=>{
  const contacts = loadContact();
  
  //menghilangkan contact lama
  const fillteredContacts = contacts.filter((isi)=> isi.nama !== contactBaru.oldname);
  delete contactBaru.oldname
  fillteredContacts.push(contactBaru);
  saveContacts(fillteredContacts);
}

module.exports = { loadContact, findContact, Addcontact, cekDuplikat, deleteContact, updateContacts};
