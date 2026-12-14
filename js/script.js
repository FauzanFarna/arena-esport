/* ==================================================
   ARENA ESPORTS
   Data turnamen, filter, jadwal, peserta, dan form.
   ================================================== */

/* 01. Data utama */

const dataTurnamen = [
  {
    id: "arena-clash",
    nama: "Arena Clash Championship",
    game: "Mobile Legends",
    simbol: "AC",
    kode: "AE-01",
    status: "Dibuka",
    tanggal: "14 Desember 2026",
    tanggalPendek: "14 DES 2026",
    waktu: "19.30 WIB",
    hadiah: "Rp5.000.000",
    biaya: 0,
    kapasitas: 16,
    jumlahPemain: 5,
    warna: "#7138d8",
    gambar: "https://unsplash.com/photos/l7UvNkgkjJI/download?force=true",
    deskripsi:
      "Kompetisi Mobile Legends untuk tim yang siap menampilkan strategi terbaik."
  },
  {
    id: "valorant-strike",
    nama: "Valorant Strike Open",
    game: "Valorant",
    simbol: "VS",
    kode: "AE-02",
    status: "Dibuka",
    tanggal: "18 Desember 2026",
    tanggalPendek: "18 DES 2026",
    waktu: "16.00 WIB",
    hadiah: "Rp4.000.000",
    biaya: 0,
    kapasitas: 16,
    jumlahPemain: 5,
    warna: "#8f48ff",
    gambar: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=85",
    deskripsi:
      "Pertandingan taktis Valorant untuk tim lima pemain dengan format eliminasi."
  },
  {
    id: "survival-ground",
    nama: "Survival Ground Series",
    game: "PUBG Mobile",
    simbol: "SG",
    kode: "AE-03",
    status: "Segera",
    tanggal: "21 Desember 2026",
    tanggalPendek: "21 DES 2026",
    waktu: "20.00 WIB",
    hadiah: "Rp3.000.000",
    biaya: 0,
    kapasitas: 20,
    jumlahPemain: 4,
    warna: "#5f2cc0",
    gambar: "https://unsplash.com/photos/ryRU-cd1yas/download?force=true",
    deskripsi:
      "Kompetisi battle royale untuk squad empat pemain dengan sistem poin klasemen."
  },
  {
    id: "fire-storm",
    nama: "Fire Storm Arena",
    game: "Free Fire",
    simbol: "FS",
    kode: "AE-04",
    status: "Dibuka",
    tanggal: "23 Desember 2026",
    tanggalPendek: "23 DES 2026",
    waktu: "15.00 WIB",
    hadiah: "Rp2.500.000",
    biaya: 0,
    kapasitas: 20,
    jumlahPemain: 4,
    warna: "#a56bff",
    gambar: "https://unsplash.com/photos/njmYtDR9AxU/download?force=true",
    deskripsi:
      "Arena kompetitif Free Fire untuk tim cepat, agresif, dan solid saat rotasi."
  }
];


const dataJadwal = [
  {
    tanggal: "14 DES 2026",
    waktu: "19.30 WIB",
    timA: "Nova Rising",
    timB: "Phantom X",
    game: "Mobile Legends",
    tahap: "Grand Final",
    status: "Akan datang"
  },
  {
    tanggal: "18 DES 2026",
    waktu: "16.00 WIB",
    timA: "Alpha Unit",
    timB: "Red Sector",
    game: "Valorant",
    tahap: "Penyisihan",
    status: "Akan datang"
  },
  {
    tanggal: "21 DES 2026",
    waktu: "20.00 WIB",
    timA: "Storm Four",
    timB: "Last Circle",
    game: "PUBG Mobile",
    tahap: "Kualifikasi",
    status: "Akan datang"
  },
  {
    tanggal: "23 DES 2026",
    waktu: "15.00 WIB",
    timA: "Blaze Squad",
    timB: "Night Owls",
    game: "Free Fire",
    tahap: "Penyisihan",
    status: "Akan datang"
  }
];

const KUNCI_PENDAFTARAN = "arenaEsportsPendaftaran";

/* 02. Utilitas dasar */
function formatRupiah(nilai) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(nilai);
}

function ambilPendaftaran() {
  try {
    const data = localStorage.getItem(KUNCI_PENDAFTARAN);
    return data ? JSON.parse(data) : [];
  } catch (kesalahan) {
    console.error("Gagal membaca LocalStorage:", kesalahan);
    return [];
  }
}

function simpanPendaftaran(data) {
  try {
    localStorage.setItem(KUNCI_PENDAFTARAN, JSON.stringify(data));
    return true;
  } catch (kesalahan) {
    console.error("Gagal menyimpan LocalStorage:", kesalahan);
    return false;
  }
}

function cariTurnamen(idTurnamen) {
  return dataTurnamen.find((turnamen) => turnamen.id === idTurnamen);
}

function buatElemen(tag, className, teks) {
  const elemen = document.createElement(tag);

  if (className) {
    elemen.className = className;
  }

  if (teks !== undefined) {
    elemen.textContent = teks;
  }

  return elemen;
}

/* 03. Navigasi */
function siapkanNavigasi() {
  const tombol = document.querySelector(".menu-button");
  const menu = document.querySelector(".main-nav");

  if (!tombol || !menu) {
    return;
  }

  tombol.addEventListener("click", () => {
    const terbuka = menu.classList.toggle("is-open");
    tombol.setAttribute("aria-expanded", String(terbuka));
  });

  menu.querySelectorAll("a").forEach((tautan) => {
    tautan.addEventListener("click", () => {
      menu.classList.remove("is-open");
      tombol.setAttribute("aria-expanded", "false");
    });
  });
}

/* 04. Render kartu turnamen */

function buatKartuTurnamen(turnamen) {
  const artikel = buatElemen("article", "tournament-item");
  const visual = buatElemen("div", "tournament-visual");

  const gambar = document.createElement("img");
  gambar.className = "tournament-image";
  gambar.src = turnamen.gambar;
  gambar.alt = `Foto kompetisi ${turnamen.game}`;
  gambar.loading = "lazy";

  const kode = buatElemen(
    "span",
    "visual-code",
    turnamen.kode
  );

  const game = buatElemen(
    "span",
    "visual-game",
    turnamen.game
  );

  const isi = buatElemen("div", "tournament-content");
  const atas = buatElemen("div", "tournament-top");

  const pill = buatElemen(
    "span",
    "game-pill",
    turnamen.game
  );

  const status = buatElemen(
    "span",
    `status-tag ${
      turnamen.status === "Dibuka"
        ? "status-open"
        : "status-soon"
    }`,
    turnamen.status === "Dibuka"
      ? "Pendaftaran Dibuka"
      : "Segera Dibuka"
  );

  const judul = buatElemen("h3", "", turnamen.nama);
  const deskripsi = buatElemen("p", "", turnamen.deskripsi);
  const meta = buatElemen("div", "tournament-meta");
  const aksi = buatElemen("div", "tournament-actions");

  const harga = buatElemen(
    "span",
    "price-note",
    turnamen.biaya === 0
      ? "Pendaftaran Gratis"
      : formatRupiah(turnamen.biaya)
  );

  const tombol = document.createElement("a");

  visual.append(gambar, kode, game);
  atas.append(pill, status);

  meta.append(
    buatMetaItem(
      "Jadwal",
      `${turnamen.tanggal} • ${turnamen.waktu}`
    ),
    buatMetaItem("Hadiah", turnamen.hadiah),
    buatMetaItem("Slot Tim", `${turnamen.kapasitas} tim`),
    buatMetaItem("Pemain", `${turnamen.jumlahPemain} orang`)
  );

  tombol.className = "button button-primary";
  tombol.href = turnamen.status === "Dibuka"
    ? `register.html?turnamen=${turnamen.id}`
    : "#jadwal";

  tombol.textContent = turnamen.status === "Dibuka"
    ? "Daftar Sekarang"
    : "Lihat Jadwal";

  aksi.append(harga, tombol);

  isi.append(
    atas,
    judul,
    deskripsi,
    meta,
    aksi
  );

  artikel.append(visual, isi);

  return artikel;
}


function buatMetaItem(label, nilai) {
  const bungkus = buatElemen("div", "");
  const judul = buatElemen("strong", "", label);
  const isi = buatElemen("span", "", nilai);

  bungkus.append(judul, isi);
  return bungkus;
}

function tampilkanTurnamen(daftarTurnamen) {
  const wadah = document.getElementById("daftar-turnamen");
  const jumlah = document.getElementById("jumlah-turnamen");

  if (!wadah) {
    return;
  }

  wadah.replaceChildren();

  if (jumlah) {
    jumlah.textContent = `${daftarTurnamen.length} KOMPETISI`;
  }

  if (daftarTurnamen.length === 0) {
    wadah.append(
      buatElemen(
        "p",
        "no-results",
        "Turnamen tidak ditemukan. Coba gunakan kata kunci atau filter lain."
      )
    );
    return;
  }

  daftarTurnamen.forEach((turnamen) => {
    wadah.append(buatKartuTurnamen(turnamen));
  });
}

function saringTurnamen() {
  const inputCari = document.getElementById("cari-turnamen");
  const filterGame = document.getElementById("filter-game");
  const filterStatus = document.getElementById("filter-status");

  if (!inputCari || !filterGame || !filterStatus) {
    return;
  }

  const kataKunci = inputCari.value.trim().toLowerCase();
  const gameDipilih = filterGame.value;
  const statusDipilih = filterStatus.value;

  const hasil = dataTurnamen.filter((turnamen) => {
    const cocokKata =
      turnamen.nama.toLowerCase().includes(kataKunci) ||
      turnamen.game.toLowerCase().includes(kataKunci) ||
      turnamen.deskripsi.toLowerCase().includes(kataKunci);
    const cocokGame =
      gameDipilih === "semua" || turnamen.game === gameDipilih;
    const cocokStatus =
      statusDipilih === "semua" || turnamen.status === statusDipilih;

    return cocokKata && cocokGame && cocokStatus;
  });

  tampilkanTurnamen(hasil);
}

function siapkanFilterTurnamen() {
  const inputCari = document.getElementById("cari-turnamen");
  const filterGame = document.getElementById("filter-game");
  const filterStatus = document.getElementById("filter-status");
  const tombolReset = document.getElementById("reset-filter");

  if (!inputCari || !filterGame || !filterStatus || !tombolReset) {
    return;
  }

  tampilkanTurnamen(dataTurnamen);

  if (window.jQuery) {
    window.jQuery("#cari-turnamen").on("input", saringTurnamen);
  } else {
    inputCari.addEventListener("input", saringTurnamen);
  }

  filterGame.addEventListener("change", saringTurnamen);
  filterStatus.addEventListener("change", saringTurnamen);

  tombolReset.addEventListener("click", () => {
    inputCari.value = "";
    filterGame.value = "semua";
    filterStatus.value = "semua";
    tampilkanTurnamen(dataTurnamen);
  });
}

/* 05. Render jadwal */
function tampilkanJadwal() {
  const wadah = document.getElementById("daftar-jadwal");

  if (!wadah) {
    return;
  }

  wadah.replaceChildren();

  dataJadwal.forEach((jadwal) => {
    const baris = document.createElement("tr");
    const kolomTanggal = document.createElement("td");
    const waktu = buatElemen("div", "schedule-time");
    const jam = buatElemen("strong", "", jadwal.waktu);
    const tanggal = buatElemen("span", "", jadwal.tanggal);
    const kolomMatch = document.createElement("td");
    const matchInfo = buatElemen("div", "match-info");
    const matchTitle = buatElemen(
      "strong",
      "",
      `${jadwal.timA} vs ${jadwal.timB}`
    );
    const matchStage = buatElemen("small", "", jadwal.tahap);
    const kolomGame = buatElemen("td", "", jadwal.game);
    const kolomTahap = buatElemen("td", "", jadwal.tahap);
    const kolomStatus = buatElemen("td", "", jadwal.status);

    waktu.append(jam, tanggal);
    kolomTanggal.append(waktu);
    matchInfo.append(matchTitle, matchStage);
    kolomMatch.append(matchInfo);
    baris.append(
      kolomTanggal,
      kolomMatch,
      kolomGame,
      kolomTahap,
      kolomStatus
    );

    wadah.append(baris);
  });
}

/* 06. Render peserta */
function tampilkanPeserta() {
  const wadah = document.getElementById("daftar-peserta");
  const jumlah = document.getElementById("jumlah-peserta");

  if (!wadah) {
    return;
  }

  const peserta = ambilPendaftaran();
  wadah.replaceChildren();

  if (jumlah) {
    jumlah.textContent = `${peserta.length} TIM TERDAFTAR`;
  }

  if (peserta.length === 0) {
    const kosong = buatElemen("div", "empty-state");
    const judul = buatElemen("strong", "", "Belum ada tim terdaftar");
    const keterangan = buatElemen(
      "p",
      "",
      "Tim yang berhasil mendaftar akan tampil di bagian ini."
    );

    kosong.append(judul, keterangan);
    wadah.append(kosong);
    return;
  }

  peserta.forEach((tim, indeks) => {
    const turnamen = cariTurnamen(tim.idTurnamen);
    const baris = buatElemen("article", "participant-item");
    const nomor = buatElemen(
      "span",
      "participant-number",
      String(indeks + 1).padStart(2, "0")
    );
    const nama = buatElemen("div", "participant-name");
    const judul = buatElemen("strong", "", tim.namaTim);
    const ketua = buatElemen("span", "", `Ketua: ${tim.namaKetua}`);
    const game = buatElemen(
      "span",
      "participant-game",
      turnamen ? turnamen.game : "Turnamen tidak tersedia"
    );
    const tanggal = buatElemen(
      "span",
      "participant-date",
      tim.tanggalDaftar
    );

    nama.append(judul, ketua);
    baris.append(nomor, nama, game, tanggal);
    wadah.append(baris);
  });
}

function siapkanHalamanTurnamen() {
  siapkanFilterTurnamen();
  tampilkanJadwal();
  tampilkanPeserta();
}

/* 07. Formulir pendaftaran */
function isiPilihanTurnamen() {
  const pilihan = document.getElementById("pilih-turnamen");

  if (!pilihan) {
    return;
  }

  dataTurnamen.forEach((turnamen) => {
    if (turnamen.status !== "Dibuka") {
      return;
    }

    const opsi = document.createElement("option");
    opsi.value = turnamen.id;
    opsi.textContent = `${turnamen.nama} — ${turnamen.game}`;
    pilihan.append(opsi);
  });

  const parameter = new URLSearchParams(window.location.search);
  const idTurnamen = parameter.get("turnamen");

  if (idTurnamen && cariTurnamen(idTurnamen)) {
    pilihan.value = idTurnamen;
  }
}

function buatKolomAnggota(jumlahPemain) {
  const wadah = document.getElementById("kolom-anggota");
  const petunjuk = document.getElementById("petunjuk-anggota");

  if (!wadah || !petunjuk) {
    return;
  }

  wadah.replaceChildren();

  if (!jumlahPemain) {
    petunjuk.textContent =
      "Pilih turnamen terlebih dahulu untuk menampilkan jumlah anggota.";
    wadah.append(
      buatElemen(
        "p",
        "member-placeholder",
        "Kolom anggota akan muncul setelah turnamen dipilih."
      )
    );
    return;
  }

  petunjuk.textContent =
    `Masukkan ${jumlahPemain - 1} anggota selain ketua tim.`;

  for (let nomor = 1; nomor < jumlahPemain; nomor += 1) {
    const label = buatElemen("label", "member-control");
    const judul = buatElemen("span", "", `Nama pemain ${nomor} *`);
    const input = document.createElement("input");

    input.type = "text";
    input.name = "anggota";
    input.dataset.member = "true";
    input.placeholder = `Nama pemain ${nomor}`;
    input.required = true;
    input.minLength = 2;

    label.append(judul, input);
    wadah.append(label);
  }
}

function perbaruiRingkasan() {
  const pilihan = document.getElementById("pilih-turnamen");

  if (!pilihan) {
    return;
  }

  const turnamen = cariTurnamen(pilihan.value);
  const nama = document.getElementById("ringkasan-turnamen");
  const game = document.getElementById("ringkasan-game");
  const jumlah = document.getElementById("ringkasan-jumlah");
  const biaya = document.getElementById("ringkasan-biaya");
  const jadwal = document.getElementById("ringkasan-jadwal");

  if (!turnamen) {
    nama.textContent = "Belum dipilih";
    game.textContent = "—";
    jumlah.textContent = "—";
    biaya.textContent = "Rp0";
    jadwal.textContent = "—";
    buatKolomAnggota(0);
    return;
  }

  nama.textContent = turnamen.nama;
  game.textContent = turnamen.game;
  jumlah.textContent = `${turnamen.jumlahPemain} pemain`;
  biaya.textContent = formatRupiah(turnamen.biaya);
  jadwal.textContent = `${turnamen.tanggal} • ${turnamen.waktu}`;
  buatKolomAnggota(turnamen.jumlahPemain);
}

function tampilkanKesalahan(namaKolom, pesan) {
  const elemenPesan = document.querySelector(
    `[data-error-for="${namaKolom}"]`
  );
  const input = document.querySelector(`[name="${namaKolom}"]`);

  if (elemenPesan) {
    elemenPesan.textContent = pesan;
  }

  if (input) {
    input.classList.toggle("invalid", Boolean(pesan));
  }
}

function bersihkanKesalahan() {
  document.querySelectorAll(".field-error").forEach((elemen) => {
    elemen.textContent = "";
  });

  document.querySelectorAll(".invalid").forEach((elemen) => {
    elemen.classList.remove("invalid");
  });

  const pesanForm = document.getElementById("pesan-form");

  if (pesanForm) {
    pesanForm.classList.add("hidden");
    pesanForm.textContent = "";
  }
}

function validasiEmail(email) {
  const pola = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pola.test(email);
}

function validasiTelepon(nomor) {
  const angka = nomor.replace(/\D/g, "");
  return angka.length >= 10 && angka.length <= 15;
}

function ambilAnggota() {
  return Array.from(document.querySelectorAll("[data-member='true']")).map(
    (input) => input.value.trim()
  );
}

function validasiFormulir(data, turnamen) {
  let valid = true;

  bersihkanKesalahan();

  if (!turnamen) {
    tampilkanKesalahan("turnamen", "Silakan pilih turnamen.");
    valid = false;
  }

  if (data.namaTim.length < 3) {
    tampilkanKesalahan("namaTim", "Nama tim minimal 3 karakter.");
    valid = false;
  }

  if (!data.asalKota) {
    tampilkanKesalahan("asalKota", "Asal kota wajib diisi.");
    valid = false;
  }

  if (data.namaKetua.length < 3) {
    tampilkanKesalahan("namaKetua", "Nama ketua minimal 3 karakter.");
    valid = false;
  }

  if (!validasiEmail(data.email)) {
    tampilkanKesalahan("email", "Masukkan email yang valid.");
    valid = false;
  }

  if (!validasiTelepon(data.telepon)) {
    tampilkanKesalahan(
      "telepon",
      "Nomor WhatsApp harus terdiri dari 10 sampai 15 angka."
    );
    valid = false;
  }

  const anggotaLengkap =
    data.anggota.length === (turnamen ? turnamen.jumlahPemain - 1 : 0) &&
    data.anggota.every((nama) => nama.length >= 2);

  if (!anggotaLengkap) {
    tampilkanKesalahan(
      "anggota",
      "Lengkapi nama seluruh anggota sesuai jumlah pemain."
    );
    valid = false;
  }

  if (!data.persetujuan) {
    tampilkanKesalahan(
      "persetujuan",
      "Persetujuan wajib dicentang sebelum mengirim data."
    );
    valid = false;
  }

  return valid;
}

function tampilkanKonfirmasi(dataPendaftaran, turnamen) {
  const hasil = document.getElementById("hasil-pendaftaran");
  const ringkasan = document.getElementById("ringkasan-sukses");
  const formulir = document.getElementById("form-pendaftaran");

  if (!hasil || !ringkasan || !formulir) {
    return;
  }

  ringkasan.textContent =
    `Tim ${dataPendaftaran.namaTim} berhasil tersimpan untuk ` +
    `${turnamen.nama}. Kode pendaftaran: ${dataPendaftaran.kode}.`;

  hasil.classList.remove("hidden");
  formulir.classList.add("hidden");
  hasil.scrollIntoView({ behavior: "smooth", block: "start" });
}

function tanganiPendaftaran(event) {
  event.preventDefault();

  const formulir = event.currentTarget;
  const data = {
    idTurnamen: formulir.turnamen.value,
    namaTim: formulir.namaTim.value.trim(),
    asalKota: formulir.asalKota.value.trim(),
    namaKetua: formulir.namaKetua.value.trim(),
    email: formulir.email.value.trim(),
    telepon: formulir.telepon.value.trim(),
    anggota: ambilAnggota(),
    persetujuan: formulir.persetujuan.checked
  };
  const turnamen = cariTurnamen(data.idTurnamen);

  if (!validasiFormulir(data, turnamen)) {
    const pesanForm = document.getElementById("pesan-form");
    pesanForm.textContent =
      "Periksa kembali kolom yang ditandai sebelum mengirim pendaftaran.";
    pesanForm.classList.remove("hidden");
    return;
  }

  if (turnamen.status !== "Dibuka") {
    tampilkanKesalahan("turnamen", "Turnamen ini belum membuka pendaftaran.");
    return;
  }

  const daftarPendaftaran = ambilPendaftaran();
  const namaSudahAda = daftarPendaftaran.some((tim) => {
    return (
      tim.idTurnamen === data.idTurnamen &&
      tim.namaTim.toLowerCase() === data.namaTim.toLowerCase()
    );
  });

  if (namaSudahAda) {
    tampilkanKesalahan(
      "namaTim",
      "Nama tim sudah terdaftar pada turnamen ini."
    );
    return;
  }

  const dataBaru = {
    ...data,
    kode: `AE-${Date.now().toString().slice(-7)}`,
    tanggalDaftar: new Date().toLocaleDateString("id-ID"),
    waktuSimpan: new Date().toISOString()
  };

  daftarPendaftaran.push(dataBaru);

  if (!simpanPendaftaran(daftarPendaftaran)) {
    const pesanForm = document.getElementById("pesan-form");
    pesanForm.textContent =
      "Data tidak dapat disimpan. Periksa pengaturan browser.";
    pesanForm.classList.remove("hidden");
    return;
  }

  tampilkanKonfirmasi(dataBaru, turnamen);
}

function siapkanHalamanPendaftaran() {
  const formulir = document.getElementById("form-pendaftaran");
  const pilihan = document.getElementById("pilih-turnamen");

  if (!formulir || !pilihan) {
    return;
  }

  isiPilihanTurnamen();
  perbaruiRingkasan();

  pilihan.addEventListener("change", perbaruiRingkasan);
  formulir.addEventListener("submit", tanganiPendaftaran);

  formulir.querySelectorAll("input").forEach((input) => {
    input.addEventListener("input", () => {
      input.classList.remove("invalid");
    });
  });
}

/* 08. Inisialisasi halaman */
document.addEventListener("DOMContentLoaded", () => {
  siapkanNavigasi();

  const halaman = document.body.dataset.page;

  if (halaman === "turnamen") {
    siapkanHalamanTurnamen();
  }

  if (halaman === "pendaftaran") {
    siapkanHalamanPendaftaran();
  }
});
