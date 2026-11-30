import { useMemo } from "react";
import Heading from "@/Pages/Admin/Components/Heading";
import StatCard from "@/Pages/Admin/Components/StatCard";
import ChartCard from "@/Pages/Admin/Components/ChartCard";
import KelasChart from "@/Pages/Admin/Dashboard/KelasChart";
import PenempatanChart from "@/Pages/Admin/Dashboard/PenempatanChart";
import SksChart from "@/Pages/Admin/Dashboard/SksChart";
import BebanSksDosenChart from "@/Pages/Admin/Dashboard/BebanSksDosenChart";
import SisaKapasitasChart from "@/Pages/Admin/Dashboard/SisaKapasitasChart";
import { useDashboardData } from "@/Utils/Hooks/useDashboard";
import { useAuthStateContext } from "@/Utils/Contexts/AuthContext";

const Dashboard = () => {
  const { user } = useAuthStateContext();
  const { mahasiswa, dosen, matakuliah, kelas, rencanaStudi, isLoading, isError } =
    useDashboardData();

  // Chart 1: jumlah mahasiswa vs kapasitas tiap kelas
  const kelasChartData = useMemo(
    () =>
      kelas.map((k) => ({
        kode: k.kode,
        nama: k.nama,
        kapasitas: k.kapasitas,
        mahasiswa: mahasiswa.filter((m) => String(m.kelasId) === String(k.id)).length,
      })),
    [kelas, mahasiswa]
  );

  // Chart 2: mahasiswa yang sudah / belum punya kelas
  const penempatanData = useMemo(() => {
    const kelasIds = new Set(kelas.map((k) => String(k.id)));
    const sudah = mahasiswa.filter(
      (m) => m.kelasId && kelasIds.has(String(m.kelasId))
    ).length;

    return [
      { name: "Sudah punya kelas", value: sudah, fill: "#2563eb" },
      { name: "Belum punya kelas", value: mahasiswa.length - sudah, fill: "#f59e0b" },
    ];
  }, [kelas, mahasiswa]);

  // Chart 3: 8 mata kuliah dengan SKS terbesar
  const sksData = useMemo(
    () =>
      [...matakuliah]
        .sort((a, b) => b.sks - a.sks)
        .slice(0, 8)
        .map((m) => ({ nama: m.nama, sks: m.sks })),
    [matakuliah]
  );

  // Chart 4: total SKS yang diampu tiap dosen dibanding batas maksimalnya
  const bebanSksDosenData = useMemo(() => {
    const sksByMatakuliah = new Map(matakuliah.map((m) => [String(m.id), m.sks]));

    return dosen
      .map((d) => ({
        nama: d.nama,
        sks: rencanaStudi
          .filter((r) => String(r.dosen_id) === String(d.id))
          .reduce(
            (sum, r) => sum + (sksByMatakuliah.get(String(r.mata_kuliah_id)) ?? 0),
            0
          ),
        max_sks: d.max_sks,
      }))
      .sort((a, b) => b.sks - a.sks);
  }, [dosen, matakuliah, rencanaStudi]);

  // Chart 5: sisa kapasitas tiap kelas
  const sisaKapasitasData = useMemo(
    () =>
      kelasChartData.map((k) => ({
        kode: k.kode,
        nama: k.nama,
        sisa: Math.max(k.kapasitas - k.mahasiswa, 0),
      })),
    [kelasChartData]
  );

  if (isLoading) return <p className="text-center">Memuat dashboard...</p>;
  if (isError)
    return <p className="text-center text-red-500">Gagal memuat data dashboard</p>;

  return (
    <div className="space-y-6">
      <div>
        <Heading as="h2" className="mb-0 text-left">Dashboard</Heading>
        <p className="text-sm text-gray-500">Selamat datang, {user?.name}</p>
      </div>

      {/* Kartu ringkasan */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Mahasiswa" value={mahasiswa.length} icon="🎓" color="bg-blue-100" />
        <StatCard label="Dosen" value={dosen.length} icon="👨‍🏫" color="bg-green-100" />
        <StatCard label="Mata Kuliah" value={matakuliah.length} icon="📚" color="bg-amber-100" />
        <StatCard label="Kelas" value={kelas.length} icon="🏫" color="bg-purple-100" />
      </div>

      {/* Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartCard
          title="Mahasiswa per Kelas"
          subtitle="Jumlah mahasiswa dibanding kapasitas kelas"
          isEmpty={kelasChartData.length === 0}
        >
          <KelasChart data={kelasChartData} />
        </ChartCard>

        <ChartCard
          title="Penempatan Mahasiswa"
          subtitle="Mahasiswa yang sudah dan belum memiliki kelas"
          isEmpty={mahasiswa.length === 0}
        >
          <PenempatanChart data={penempatanData} />
        </ChartCard>

        <ChartCard
          title="SKS per Mata Kuliah"
          subtitle="8 mata kuliah dengan SKS terbesar"
          isEmpty={sksData.length === 0}
          className="lg:col-span-2"
        >
          <SksChart data={sksData} />
        </ChartCard>

        <ChartCard
          title="Beban SKS Dosen"
          subtitle="Total SKS yang diampu dibanding batas maksimal"
          isEmpty={bebanSksDosenData.length === 0}
        >
          <BebanSksDosenChart data={bebanSksDosenData} />
        </ChartCard>

        <ChartCard
          title="Sisa Kapasitas Kelas"
          subtitle="Kursi yang masih tersedia di tiap kelas"
          isEmpty={sisaKapasitasData.length === 0}
        >
          <SisaKapasitasChart data={sisaKapasitasData} />
        </ChartCard>
      </div>
    </div>
  );
};

export default Dashboard;