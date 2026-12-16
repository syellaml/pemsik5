import { Link } from "react-router-dom";

import { useMahasiswa } from "@/Utils/Hooks/useMahasiswa";
import { useDosen } from "@/Utils/Hooks/useDosen";
import { useMataKuliah } from "@/Utils/Hooks/useMataKuliah";
import { useKelas } from "@/Utils/Hooks/useKelas";
import { useAuthStateContext } from "@/Utils/Contexts/AuthContext";

const Dashboard = () => {
  const { user, can } = useAuthStateContext();

  // Jumlah data diambil dari cache React Query (query yang sama dengan halaman CRUD)
  const { data: mahasiswa } = useMahasiswa({ enabled: can("mahasiswa.page") });
  const { data: dosen } = useDosen({ enabled: can("dosen.page") });
  const { data: mataKuliah } = useMataKuliah({ enabled: can("matakuliah.page") });
  const { data: kelas } = useKelas({ enabled: can("kelas.page") });

  // Kartu hanya tampil kalau user boleh membuka menunya
  const cards = [
    { label: "Mahasiswa", icon: "🎓", to: "/admin/mahasiswa", permission: "mahasiswa.page", value: mahasiswa?.length },
    { label: "Dosen", icon: "👨‍🏫", to: "/admin/dosen", permission: "dosen.page", value: dosen?.length },
    { label: "Mata Kuliah", icon: "📚", to: "/admin/matakuliah", permission: "matakuliah.page", value: mataKuliah?.length },
    { label: "Kelas", icon: "🏫", to: "/admin/kelas", permission: "kelas.page", value: kelas?.length },
  ].filter((card) => can(card.permission));

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">
        Selamat Datang di Dashboard{user?.name ? `, ${user.name}` : ""}
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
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
