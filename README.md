# Pertemuan 12 - Chart di Dashboard (Recharts)

Lanjutan dari Pertemuan 11 (Pagination): halaman Dashboard menampilkan 4 chart dengan Recharts
(bar, donut/pie, bar horizontal, dan line). Data chart diolah di `src/Utils/Helpers/ChartHelpers.jsx`,
komponen chart ada di `src/Pages/Admin/Dashboard/Charts/`.

## Menjalankan

```bash
npm install
npm run serve   # terminal 1: API dummy (json-server) di http://localhost:3001
npm run dev     # terminal 2: aplikasi di http://localhost:5173
```

- Data awal ada di `db/*.json` (digabung ke `db.json` oleh `merge-json.cjs` setiap `npm run serve`,
  jadi perubahan lewat aplikasi ter-reset saat server dijalankan ulang).
- Akun: `admin@mail.com` / `admin123`, `dosen@mail.com` / `dosen123`, `mahasiswa@mail.com` / `mahasiswa123`.
- Chart ikut berubah saat data ditambah, diubah, atau dihapus (data dari cache React Query).
