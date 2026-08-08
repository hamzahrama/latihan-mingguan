//Object Produk Menggunakan Const
const produk = {
    nama: "Buku Tulis",
    hargaSatuan: 10000,
    kategori :"Alat Tulis"
};

//2. Variabel JumlahBeli menggunakan let
let jumlahBeli = 3;
//3. KOnstanta Tarif_pajak (UPPERCASE untuk konstanta global
const TARIF_PAJAK = 0.11;

//4. Perhitungan subtotal, pajak, dan total akhir
const subtotal = produk.hargaSatuan * jumlahBeli;
const pajak = subtotal * TARIF_PAJAK;
const totalAkhir = subtotal + pajak;

//5. menampilkan seluruh informasi ke konsol
console.log("Nama Produk  :", produk.nama);
console.log("Harga Satuan :", produk.hargaSatuan);
console.log("Kategori     :", produk.kategori);
console.log("Jumlah Beli  :", jumlahBeli);
console.log("Subtotal     :", subtotal);
console.log("Pajak (11%)  :", pajak);
console.log("Total Akhir  :", totalAkhir);

//6. Mengubah Jumlah beli menjadi 5
jumlahBeli = 5;
console.log("Jumlah Beli Baru:", jumlahBeli);

//7. Memeriksa tipe data dari totalAkhir
console.log("Tipe data totalAkhir:", typeof totalAkhir);


