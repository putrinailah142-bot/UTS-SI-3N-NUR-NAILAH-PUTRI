// Ambil elemen header
const headerTitle = document.getElementById("header-title");
const headerNama = document.getElementById("header-nama");
const headerKelas = document.getElementById("header-kelas");
const headerDesc = document.getElementById("header-desc");

// Ambil menu sidebar
const menuHome = document.getElementById("menu-home");
const menuMahasiswa = document.getElementById("menu-mahasiswa");
const menuKelas = document.getElementById("menu-kelas");


// ➤ Fungsi reset kembali ke tampilan awal HOME
function setHome() {
    headerTitle.innerHTML = `Selamat Datang, Nama Mahasiswa<span id="header-nama"></span><br/>
    <span class="kelas" id="header-kelas">Kelas </span>`;
  
    headerDesc.textContent =
      "Kamu memiliki Statistik, 3 Frogres Kelas, 4 Aktifitas Selanjutnya dan 3 Lampiran Dokumen yang ada pada aplikasi ini.";
}


// ➤ Saat klik menu HOME
menuHome.addEventListener("click", () => {
    setHome();
});


// ➤ Saat klik menu MAHASISWA
menuMahasiswa.addEventListener("click", () => {
    headerTitle.innerHTML = `Nama Mahasiswa:<br/>
    <span class="kelas">Nur Nailah Putri</span>`;
  
    headerDesc.textContent = "Informasi lengkap data mahasiswa.";
});


// ➤ Saat klik menu KELAS
menuKelas.addEventListener("click", () => {
    headerTitle.innerHTML = `Kelas:<br/>
    <span class="kelas">SI-3N</span>`;
  
    headerDesc.textContent = "Informasi kelas yang sedang kamu ambil.";
});
