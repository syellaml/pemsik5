import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getAllMahasiswa } from "@/Utils/Apis/MahasiswaApi";
import { getAllDosen } from "@/Utils/Apis/DosenApi";
import { getAllMataKuliah } from "@/Utils/Apis/MataKuliahApi";
import { useAuthStateContext } from "@/Utils/Contexts/AuthContext";
import { toastError } from "@/Utils/Helpers/ToastHelpers";
import { getErrorMessage } from "@/Utils/Helpers/ErrorHelpers";

const Dashboard = () => {
  const { user, can } = useAuthStateContext();
  const [counts, setCounts] = useState(null);

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const [mhs, dsn, mk] = await Promise.all([
          getAllMahasiswa(),
          getAllDosen(),
          getAllMataKuliah(),
        ]);
        setCounts({
          mahasiswa: mhs.data.length,
          dosen: dsn.data.length,
          matakuliah: mk.data.length,
        });
      } catch (err) {
        toastError(getErrorMessage(err));
      }
    };

    fetchCounts();
  }, []);

  const cards = [
    { label: "Mahasiswa", icon: "🎓", to: "/admin/mahasiswa", permission: "mahasiswa.page", value: counts?.mahasiswa },
    { label: "Dosen", icon: "👨‍🏫", to: "/admin/dosen", permission: "dosen.page", value: counts?.dosen },
    { label: "Mata Kuliah", icon: "📚", to: "/admin/matakuliah", permission: "matakuliah.page", value: counts?.matakuliah },
  ].filter((card) => can(card.permission)); // kartu hanya tampil kalau user boleh membuka menunya

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">
        Selamat Datang di Dashboard{user?.name ? `, ${user.name}` : ""}
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {cards.map((card) => (
          <Link
            key={card.label}
            to={card.to}
            className="bg-white rounded-2xl shadow p-6 hover:shadow-lg transition"
          >
            <div className="text-3xl">{card.icon}</div>
            <p className="mt-2 text-sm text-gray-500">Total {card.label}</p>
            <p className="text-3xl font-bold text-blue-600">{card.value ?? "..."}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
