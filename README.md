# Pertemuan 10 - React Query (TanStack Query)

Lanjutan dari Pertemuan 9 (Context, Role & Permission): CRUD Mahasiswa, Dosen, Mata Kuliah, dan Kelas
dengan Axios + React Query. Hooks ada di `src/Utils/Hooks/`, API di `src/Utils/Apis/`.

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
