/* ===================================================
   SOAL 8 — DEBUGGING TIPE DATA
   =================================================== */


let stokBarang = "50";
let barangTerjual = 12;

// 2. Perhitungan Sebelum Perbaikan
let sisaStok = stokBarang - barangTerjual;

/*penjelas:
sisaStok (38)
    karena (-) menjadikan "50" menjadi angka secara otomatis, 
    karena operator (-) hanya berlaku untuk operasi matematika.

totalDenganTambahan (5012)
    karena "50" menjadi string maka fungsi tanda + berubah fungsi menjadi
    penggabungan teks (String Concatenation).
*/

// 3. Kode Setelah Perbaikan (Konversi "50" menjadi tipe Number)
let totalDenganTambahan = Number(stokBarang) + barangTerjual;

// 4. Output Hasil Perbaikan
console.log("Sisa Stok            :", sisaStok);// Output: 38 (Number)
console.log("Total Dengan Tambahan:", totalDenganTambahan); // Output: 62 (Number)

//hasil sesudah di perbaiki
//  $node js/DEBAGIG.JS
// Sisa Stok            : 38
// Total Dengan Tambahan: 62


//hasil sebelum
// node js/DEBAGIG.JS
// 38
// 5012