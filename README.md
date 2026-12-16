# Pertemuan 11 - Pagination dengan React Query

Lanjutan dari Pertemuan 10 (React Query): setiap halaman bertabel (Mahasiswa, Dosen, Mata Kuliah, Kelas,
Pengguna, KRS) memakai pagination, search, sort, dan jumlah data per halaman dari json-server.
Hooks ada di `src/Utils/Hooks/` (`use...Paginated`, `usePageClamp`), API di `src/Utils/Apis/`.

## Menjalankan

```bash
npm install
npm run serve   # terminal 1: API dummy (json-server) di http://localhost:3001
npm run dev     # terminal 2: aplikasi di http://localhost:5173
```

- Data awal ada di `db/*.json` (digabung ke `db.json` oleh `merge-json.cjs` setiap `npm run serve`,
  jadi perubahan lewat aplikasi ter-reset saat server dijalankan ulang).
- Akun: `admin@mail.com` / `admin123`, `dosen@mail.com` / `dosen123`, `mahasiswa@mail.com` / `mahasiswa123`.
- Role & permission user bisa diubah admin di menu **Pengguna**.
