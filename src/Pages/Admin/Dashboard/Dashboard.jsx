import { Link } from "react-router-dom";

import MahasiswaKelompokChart from "./Charts/MahasiswaKelompokChart";
import KomposisiSksChart from "./Charts/KomposisiSksChart";
import BebanDosenChart from "./Charts/BebanDosenChart";
import KelasHariChart from "./Charts/KelasHariChart";

import { useMahasiswa } from "@/Utils/Hooks/useMahasiswa";
import { useDosen } from "@/Utils/Hooks/useDosen";
import { useMataKuliah } from "@/Utils/Hooks/useMataKuliah";
import { useKelas } from "@/Utils/Hooks/useKelas";
import { useAuthStateContext } from "@/Utils/Contexts/AuthContext";
import {
  mahasiswaPerKelompok,
  komposisiSks,
  bebanSksDosen,
  kelasPerHari,
} from "@/Utils/Helpers/ChartHelpers";

const Dashboard = () => {
  const { user, can } = useAuthStateContext();

  // Data diambil dari cache React Query (query yang sama dengan halaman CRUD)
  const { data: mahasiswa = [], isLoading: loadingMhs } = useMahasiswa({ enabled: can("mahasiswa.page") });
  const { data: dosen = [], isLoading: loadingDosen } = useDosen({ enabled: can("dosen.page") });
  const { data: mataKuliah = [], isLoading: loadingMk } = useMataKuliah({ enabled: can("matakuliah.page") });
  const { data: kelas = [], isLoading: loadingKelas } = useKelas({ enabled: can("kelas.page") });

  // Kartu hanya tampil kalau user boleh membuka menunya
  const cards = [
    { label: "Mahasiswa", icon: "🎓", to: "/admin/mahasiswa", permission: "mahasiswa.page", value: can("mahasiswa.page") ? mahasiswa.length : undefined },
    { label: "Dosen", icon: "👨‍🏫", to: "/admin/dosen", permission: "dosen.page", value: can("dosen.page") ? dosen.length : undefined },
    { label: "Mata Kuliah", icon: "📚", to: "/admin/matakuliah", permission: "matakuliah.page", value: can("matakuliah.page") ? mataKuliah.length : undefined },
    { label: "Kelas", icon: "🏫", to: "/admin/kelas", permission: "kelas.page", value: can("kelas.page") ? kelas.length : undefined },
  ].filter((card) => can(card.permission));

  // Chart hanya tampil kalau user boleh membuka semua menu yang datanya dipakai chart itu
  const showMahasiswaChart = can("mahasiswa.page");
  const showSksChart = can("matakuliah.page");
  const showDosenChart = can("dosen.page") && can("kelas.page") && can("matakuliah.page");
  const showKelasChart = can("kelas.page");
  const hasCharts = showMahasiswaChart || showSksChart || showDosenChart || showKelasChart;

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

      {hasCharts && (
        <>
          <h2 className="text-xl font-semibold mt-8 mb-4">Statistik</h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {showMahasiswaChart && (
              <MahasiswaKelompokChart data={mahasiswaPerKelompok(mahasiswa)} isLoading={loadingMhs} />
            )}
            {showSksChart && (
              <KomposisiSksChart data={komposisiSks(mataKuliah)} isLoading={loadingMk} />
            )}
            {showDosenChart && (
              <BebanDosenChart
                data={bebanSksDosen(kelas, mataKuliah, dosen)}
                isLoading={loadingKelas || loadingMk || loadingDosen}
              />
            )}
            {showKelasChart && (
              <KelasHariChart data={kelasPerHari(kelas)} isLoading={loadingKelas} />
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;
