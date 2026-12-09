# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

## Menjalankan (Axios + JSON Server)

```bash
npm install
npm run serve   # terminal 1: API dummy di http://localhost:3001
npm run dev     # terminal 2: frontend
```

- Data awal ada di `db/*.json` (mahasiswa, dosen, matakuliah, user), digabung ke `db.json` oleh `merge-json.cjs` setiap `npm run serve` (perubahan lewat aplikasi ter-reset saat server dijalankan ulang).
- Akun login: `admin@mail.com` / `admin123`, atau daftar akun baru di `/register`.
