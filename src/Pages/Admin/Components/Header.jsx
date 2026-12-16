import { useLocation, useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";

import Button from "@/Pages/Admin/Components/Button";
import { confirmLogout } from "@/Utils/Helpers/SwalHelpers";
import { toastSuccess } from "@/Utils/Helpers/ToastHelpers";
import { useAuthStateContext } from "@/Utils/Contexts/AuthContext";

const titles = {
  dashboard: "Dashboard",
  mahasiswa: "Mahasiswa",
  dosen: "Dosen",
  matakuliah: "Mata Kuliah",
  kelas: "Kelas",
  krs: "KRS",
  users: "Pengguna",
};

const Header = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { pathname } = useLocation();
  const { user, setUser } = useAuthStateContext();
  const title = titles[pathname.split("/")[2]] ?? "Admin";

  const handleLogout = () => {
    confirmLogout(() => {
      setUser(null); // hapus dari context + localStorage
      queryClient.clear(); // buang cache data supaya tidak terbawa ke user berikutnya
      toastSuccess("Logout berhasil");
      navigate("/");
    });
  };

  const toggleProfileMenu = () => {
    const menu = document.getElementById("profileMenu");
    if (menu) menu.classList.toggle("hidden");
  };

  return (
    <header className="bg-white shadow-md">
      <div className="flex justify-between items-center px-6 py-4">
        <h1 className="text-2xl font-semibold text-gray-800">{title}</h1>
        <div className="relative flex items-center gap-3">
          {user && (
            <span className="text-sm text-gray-600 hidden sm:inline">
              {user.name} · Login sebagai: <strong>{user.role}</strong>
            </span>
          )}
          <Button
            onClick={toggleProfileMenu}
            className="w-8 h-8 rounded-full bg-gray-300 focus:outline-none"
          />
          <div
            id="profileMenu"
            className="absolute right-0 top-full mt-2 w-40 bg-white rounded-md shadow-lg py-2 hidden"
          >
            <a href="#" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Profile</a>
            <button
              onClick={handleLogout}
              className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
