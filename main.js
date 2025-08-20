// Daftar jadwal piket
const jadwalPiket = {
  "Senin": "Hafizah, idris",
  "Selasa": "Resti",
  "Rabu": "Naila",
  "Kamis": "Mahda, Rosidin, Aulia",
  "Jumat": "Wida"
};

// Isi tabel jadwal
for (let hari in jadwalPiket) {
  document.getElementById(hari.toLowerCase()).textContent = jadwalPiket[hari];
}

// Cek hari ini
const hariSekarang = new Date().toLocaleDateString('id-ID', { weekday: 'long' });
const hariCapital = hariSekarang.charAt(0).toUpperCase() + hariSekarang.slice(1);
const petugas = jadwalPiket[hariCapital] || "Tidak ada jadwal";

// Tampilkan info
document.getElementById("info-hari").textContent = `Hari ini: ${hariCapital}, petugas piket: ${petugas}`;