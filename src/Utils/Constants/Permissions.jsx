export const ROLES = ["admin", "dosen", "mahasiswa"];

export const ACTION_LABELS = {
  page: "Menu",
  read: "Lihat",
  create: "Tambah",
  update: "Ubah",
  delete: "Hapus",
};

const CRUD = ["page", "read", "create", "update", "delete"];

// Format permission: "<key>.<aksi>", contoh "dosen.create"
export const PERMISSION_GROUPS = [
  { key: "dashboard", label: "Dashboard", actions: ["page"] },
  { key: "mahasiswa", label: "Mahasiswa", actions: CRUD },
  { key: "dosen", label: "Dosen", actions: CRUD },
  { key: "matakuliah", label: "Mata Kuliah", actions: CRUD },
  { key: "kelas", label: "Kelas", actions: CRUD },
  { key: "krs", label: "KRS", actions: ["page", "read"] },
  { key: "user", label: "Pengguna", actions: ["page", "read", "update"] },
];

export const ALL_PERMISSIONS = PERMISSION_GROUPS.flatMap((g) =>
  g.actions.map((a) => `${g.key}.${a}`)
);

const withoutGroup = (key) => ALL_PERMISSIONS.filter((p) => !p.startsWith(`${key}.`));

// Permission bawaan tiap role (dipakai saat registrasi & saat role diganti)
export const DEFAULT_PERMISSIONS = {
  admin: withoutGroup("krs"),
  dosen: [
    "dashboard.page",
    "mahasiswa.page",
    "mahasiswa.read",
    "matakuliah.page",
    "matakuliah.read",
    "kelas.page",
    "kelas.read",
  ],
  mahasiswa: ["krs.page", "krs.read"],
};

// Urutan menu untuk menentukan halaman pertama setelah login
const HOME_ROUTES = [
  ["dashboard.page", "/admin/dashboard"],
  ["mahasiswa.page", "/admin/mahasiswa"],
  ["dosen.page", "/admin/dosen"],
  ["matakuliah.page", "/admin/matakuliah"],
  ["kelas.page", "/admin/kelas"],
  ["krs.page", "/admin/krs"],
  ["user.page", "/admin/users"],
];

// Halaman pertama yang boleh dibuka user (null kalau tidak punya akses ke menu apa pun)
export const getHomePath = (user) =>
  HOME_ROUTES.find(([permission]) => user?.permission?.includes(permission))?.[1] ?? null;

export const sortPermissions = (list) => ALL_PERMISSIONS.filter((p) => list.includes(p));

// Centang / hapus centang satu permission, dengan aturan ketergantungan:
// - create/update/delete butuh read, read butuh page
// - menghapus page menghapus semua permission group itu; menghapus read menghapus create/update/delete
// `locked` = permission yang tidak boleh hilang
export const togglePermission = (current, key, action, checked, locked = []) => {
  const group = PERMISSION_GROUPS.find((g) => g.key === key);
  const next = new Set(current);
  const name = `${key}.${action}`;

  if (checked) {
    next.add(name);
    if (action !== "page" && group.actions.includes("read")) next.add(`${key}.read`);
    if (action !== "page") next.add(`${key}.page`);
  } else {
    next.delete(name);
    if (action === "page") group.actions.forEach((a) => next.delete(`${key}.${a}`));
    if (action === "read") ["create", "update", "delete"].forEach((a) => next.delete(`${key}.${a}`));
  }

  locked.forEach((p) => next.add(p));
  return sortPermissions([...next]);
};