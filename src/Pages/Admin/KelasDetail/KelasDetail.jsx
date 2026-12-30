import { Link, useParams } from "react-router-dom";

import Card from "@/Pages/Admin/Components/Card";
import Heading from "@/Pages/Admin/Components/Heading";
import DetailRow from "@/Pages/Admin/Components/DetailRow";

import { useKelasDetail } from "@/Utils/Hooks/useKelas";
import { useMataKuliahDetail } from "@/Utils/Hooks/useMataKuliah";
import { useDosenDetail } from "@/Utils/Hooks/useDosen";

const KelasDetail = () => {
  const { id } = useParams();

  // Query bergantung: mata kuliah & dosen baru diambil setelah kelas tersedia
  const { data: kelas, isLoading } = useKelasDetail(id);
  const { data: mataKuliah } = useMataKuliahDetail(kelas?.mataKuliahId, {
    enabled: Boolean(kelas?.mataKuliahId),
  });
  const { data: dosen } = useDosenDetail(kelas?.dosenId, {
    enabled: Boolean(kelas?.dosenId),
  });

  if (isLoading) return <p className="text-center">Memuat data...</p>;
  if (!kelas) return <p className="text-center text-red-600">Data kelas tidak ditemukan.</p>;

  return (
    <Card>
      <Heading as="h2" className="mb-4 text-left">Detail Kelas</Heading>
      <table className="table-auto text-sm w-full">
        <tbody>
          <DetailRow label="Kelompok">{kelas.kode}</DetailRow>
          <DetailRow label="Mata Kuliah">
            {mataKuliah ? (
              <Link to={`/admin/matakuliah/${mataKuliah.id}`} className="text-blue-600 hover:underline">
                {mataKuliah.kode} - {mataKuliah.nama}
              </Link>
            ) : (
              <span className="text-gray-500">-</span>
            )}
          </DetailRow>
          <DetailRow label="SKS">{mataKuliah?.sks ?? "-"}</DetailRow>
          <DetailRow label="Dosen">
            {dosen ? (
              <Link to={`/admin/dosen/${dosen.id}`} className="text-blue-600 hover:underline">
                {dosen.nama}
              </Link>
            ) : (
              <span className="text-gray-500">-</span>
            )}
          </DetailRow>
          <DetailRow label="Jadwal">{kelas.hari}, {kelas.jam}</DetailRow>
          <DetailRow label="Ruang">{kelas.ruang}</DetailRow>
        </tbody>
      </table>
      <Link to="/admin/kelas" className="inline-block mt-6 text-blue-600 hover:underline">
        &larr; Kembali ke daftar
      </Link>
    </Card>
  );
};

export default KelasDetail;
