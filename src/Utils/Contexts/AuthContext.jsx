import { createContext, useContext, useEffect, useState } from "react";
import { getUser } from "@/Utils/Apis/AuthApi";

const AuthStateContext = createContext({
  user: null,
  setUser: () => {},
  can: () => false,
});

const readStoredUser = () => {
  try {
    return JSON.parse(localStorage.getItem("user"));
  } catch {
    return null;
  }
};

// Password tidak boleh ikut tersimpan di state / localStorage
const withoutPassword = (user) => {
  if (!user) return null;
  const { password: _password, ...safeUser } = user;
  return safeUser;
};

export const AuthProvider = ({ children }) => {
  const [user, _setUser] = useState(readStoredUser);

  const setUser = (nextUser) => {
    const safeUser = withoutPassword(nextUser);
    _setUser(safeUser);

    if (safeUser) {
      localStorage.setItem("user", JSON.stringify(safeUser));
    } else {
      localStorage.removeItem("user");
    }
  };

  // Cek izin: can("dosen.create")
  const can = (permission) => Boolean(user?.permission?.includes(permission));

  // Saat aplikasi dibuka, ambil data terbaru user dari server supaya perubahan
  // role/permission oleh admin ikut berlaku tanpa harus login ulang.
  useEffect(() => {
    const storedId = readStoredUser()?.id;
    if (!storedId) return;

    getUser(storedId)
      .then((res) => setUser(res.data))
      .catch((err) => {
        // user sudah dihapus di server -> paksa logout. Error jaringan: pakai data lokal.
        if (err.response?.status === 404) setUser(null);
      });
  }, []);

  return (
    <AuthStateContext.Provider value={{ user, setUser, can }}>
      {children}
    </AuthStateContext.Provider>
  );
};

export const useAuthStateContext = () => useContext(AuthStateContext);