// Fungsi pengolah data untuk chart di Dashboard.
// Semuanya fungsi murni: menerima data dari React Query, mengembalikan array untuk Recharts.

const HARI = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

// Jumlah mahasiswa pada tiap kelompok (mis. A11.4701)
export const mahasiswaPerKelompok = (mahasiswa = []) => {
  const counts = {};

  mahasiswa.forEach((m) => {
    const kelompok = m.kelompok || "Tanpa kelompok";
    counts[kelompok] = (counts[kelompok] ?? 0) + 1;
  });

  return Object.entries(counts)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([kelompok, jumlah]) => ({ kelompok, jumlah }));
};

// Komposisi mata kuliah berdasarkan bobot SKS (mis. 2 SKS = 2 mata kuliah, 3 SKS = 4 mata kuliah)
export const komposisiSks = (mataKuliah = []) => {
  const counts = {};

  mataKuliah.forEach((mk) => {
    counts[mk.sks] = (counts[mk.sks] ?? 0) + 1;
  });

  return Object.entries(counts)
    .sort(([a], [b]) => Number(a) - Number(b))
    .map(([sks, value]) => ({ name: `${sks} SKS`, value }));
};

// Total SKS yang diajar tiap dosen = jumlah SKS mata kuliah dari semua kelas yang diampunya
export const bebanSksDosen = (kelas = [], mataKuliah = [], dosen = []) => {
  const mkMap = Object.fromEntries(mataKuliah.map((mk) => [mk.id, mk]));
  const total = {};

  kelas.forEach((k) => {
    total[k.dosenId] = (total[k.dosenId] ?? 0) + (mkMap[k.mataKuliahId]?.sks ?? 0);
  });

  return dosen
    .map((d) => ({
      dosen: d.nama.split(",")[0], // buang gelar supaya label tidak terlalu panjang
      sks: total[d.id] ?? 0,
    }))
    .sort((a, b) => b.sks - a.sks);
};

// Jumlah kelas pada tiap hari (hari tanpa kelas tetap tampil dengan nilai 0)
export const kelasPerHari = (kelas = []) =>
  HARI.map((hari) => ({ hari, jumlah: kelas.filter((k) => k.hari === hari).length }));
