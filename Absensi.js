const mahasiswa = [
  { nim: "261M10083", nama: "Dymas Pratama Soeprapto" },
  { nim: "261M10084", nama: "Fatimah Dian Safira" },
  { nim: "261M10080", nama: "Fera Adelia" },
  { nim: "261M10075", nama: "Firdausiah" },
  { nim: "261M10072", nama: "Fitri Nur Faisyah" },
  { nim: "261M10081", nama: "Juwita Khumairoh" },
  { nim: "261M10107", nama: "Muhammad Jumali" },
  { nim: "261M10079", nama: "Muhammad Reval" },
  { nim: "261M10108", nama: "Muhammad Rofiki" },
  { nim: "261M10077", nama: "Noerista Permatasari" },
  { nim: "261M10106", nama: "Pandu Sulistiawan" },
  { nim: "261M10073", nama: "Ria Rahmadhani Agustin" },
  { nim: "261M10078", nama: "Susi Agustin Wulansari" },
  { nim: "261M10104", nama: "Trio Darmawan" }
];

const tanggal = [
  "30 Sep 2026", "7 Okt 2026", "14 Okt 2026", "21 Okt 2026",
  "28 Okt 2026", "4 Nov 2026", "11 Nov 2026", "18 Nov 2026",
  "25 Nov 2026", "2 Des 2026", "9 Des 2026"
];

const JUMLAH = 16;
const pilihanStatus = ["H", "I", "S", "A"];

let data = {};
try {
  data = JSON.parse(localStorage.getItem("absensi")) || {};
} catch (e) {
  data = {};
}

const selectPertemuan = document.getElementById("pertemuan");
const infoTanggal = document.getElementById("tanggal");
const daftar = document.getElementById("daftar");
const rekap = document.getElementById("rekap");

function simpan() {
  try {
    localStorage.setItem("absensi", JSON.stringify(data));
  } catch (e) {}
}

for (let i = 1; i <= JUMLAH; i++) {
  const opsi = document.createElement("option");
  opsi.value = i;
  opsi.textContent = "Pertemuan " + i;
  selectPertemuan.appendChild(opsi);
}

function tampilDaftar() {
  const p = selectPertemuan.value;
  infoTanggal.textContent = tanggal[p - 1]
    ? "Tanggal: " + tanggal[p - 1]
    : "Tanggal: belum diatur";
  daftar.innerHTML = "";

  mahasiswa.forEach(function (m, i) {
    const kunci = m.nim + "_" + p;
    const baris = document.createElement("div");
    baris.className = "baris";
    baris.innerHTML =
      '<div class="nama">' + (i + 1) + ". " + m.nama + "</div>" +
      '<div class="nim">' + m.nim + "</div>";

    const wadah = document.createElement("div");
    wadah.className = "pilihan";

    pilihanStatus.forEach(function (s) {
      const tombol = document.createElement("button");
      tombol.textContent = s;
      if (data[kunci] === s) tombol.classList.add("aktif", s);

      tombol.addEventListener("click", function () {
        if (data[kunci] === s) {
          delete data[kunci];
        } else {
          data[kunci] = s;
        }
        simpan();
        tampilDaftar();
        tampilRekap();
      });

      wadah.appendChild(tombol);
    });

    baris.appendChild(wadah);
    daftar.appendChild(baris);
  });
}

function tampilRekap() {
  let html = "<tr><th>No</th><th>Nama</th>";
  for (let i = 1; i <= JUMLAH; i++) html += "<th>" + i + "</th>";
  html += "<th>Hadir</th></tr>";

  mahasiswa.forEach(function (m, idx) {
    let hadir = 0;
    html += "<tr><td>" + (idx + 1) + '</td><td class="kiri">' + m.nama + "</td>";
    for (let p = 1; p <= JUMLAH; p++) {
      const s = data[m.nim + "_" + p] || "";
      if (s === "H") hadir++;
      html += '<td class="' + s + '">' + s + "</td>";
    }
    html += "<td><b>" + hadir + "</b></td></tr>";
  });

  rekap.innerHTML = html;
}

selectPertemuan.addEventListener("change", tampilDaftar);

document.getElementById("reset").addEventListener("click", function () {
  if (confirm("Yakin hapus semua data absensi?")) {
    data = {};
    simpan();
    tampilDaftar();
    tampilRekap();
  }
});

tampilDaftar();
tampilRekap();