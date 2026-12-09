// Ambil data user yang sedang login dari localStorage (null kalau belum login / rusak)
export const getCurrentUser = () => {
  try {
    return JSON.parse(localStorage.getItem("user"));
  } catch {
    return null;
  }
};
