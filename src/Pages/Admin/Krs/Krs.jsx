import Card from "@/Pages/Admin/Components/Card";
import Heading from "@/Pages/Admin/Components/Heading";

import { useKelas } from "@/Utils/Hooks/useKelas";
import { useMataKuliah } from "@/Utils/Hooks/useMataKuliah";
import { useDosen } from "@/Utils/Hooks/useDosen";
import { useAuthStateContext } from "@/Utils/Contexts/AuthContext";

// Halaman khusus role mahasiswa (permission krs.page / krs.read): daftar kelas yang dibuka, hanya baca
const Krs = () => {
  const { can } = useAuthStateContext();

  const canRead = can("krs.read");
  const { data: kelas = [], isLoading: loadingKelas } = useKelas({ enabled: canRead });
  const { data: mataKuliah = [], isLoading: loadingMk } = useMataKuliah({ enabled: canRead });
  const { data: dosen = [], isLoading: loadingDosen } = useDosen({ enabled: canRead });
  const loading = loadingKelas || loadingMk || loadingDosen;

  const mkMap = Object.fromEntries(mataKuliah.map((m) => [m.id, m]));
  const dosenMap = Object.fromEntries(dosen.map((d) => [d.id, d]));

  return (
    <Card>
      <Heading as="h2" className="mb-6 text-left">Kartu Rencana Studi (KRS)</Heading>

      {!canRead ? (
        <p className="text-gray-500">Anda tidak memiliki izin melihat data KRS.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-gray-700">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="py-3 px-4 text-left">Kode MK</th>
                <th className="py-3 px-4 text-left">Mata Kuliah</th>
                <th className="py-3 px-4 text-center">SKS</th>
                <th className="py-3 px-4 text-left">Kelompok</th>
                <th className="py-3 px-4 text-left">Dosen</th>
                <th className="py-3 px-4 text-left">Jadwal</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="6" className="py-8 text-center text-gray-500">Memuat data...</td>
                </tr>
              ) : (
                kelas.map((k, index) => {
                  const mk = mkMap[k.mataKuliahId];

                  return (
                    <tr key={k.id} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                      <td className="py-3 px-4">{mk?.kode ?? "-"}</td>
                      <td className="py-3 px-4">{mk?.nama ?? "-"}</td>
                      <td className="py-3 px-4 text-center">{mk?.sks ?? "-"}</td>
                      <td className="py-3 px-4">{k.kode}</td>
                      <td className="py-3 px-4">{dosenMap[k.dosenId]?.nama ?? "-"}</td>
                      <td className="py-3 px-4">{k.hari}, {k.jam}, {k.ruang}</td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
};

export default Krs;
