import { Link, useParams } from "react-router-dom";

import Card from "@/Pages/Admin/Components/Card";
import Heading from "@/Pages/Admin/Components/Heading";
import DetailRow from "@/Pages/Admin/Components/DetailRow";
import StatusBadge from "@/Pages/Admin/Components/StatusBadge";

import { useMahasiswaDetail } from "@/Utils/Hooks/useMahasiswa";
import { useKelas } from "@/Utils/Hooks/useKelas";
import { useMataKuliah } from "@/Utils/Hooks/useMataKuliah";

const MahasiswaDetail = () => {
  const { id } = useParams();
  const { data: mahasiswa, isLoading } = useMahasiswaDetail(id);
  const { data: kelas = [] } = useKelas();
  const { data: mataKuliah = [] } = useMataKuliah();

  if (isLoading) return <p className="text-center">Memuat data...</p>;
  if (!mahasiswa) return <p className="text-center text-red-600">Data mahasiswa tidak ditemukan.</p>;

  // Mata kuliah = semua kelas dengan kode kelompok yang sama
  const mkMap = Object.fromEntries(mataKuliah.map((m) => [m.id, m]));
  const kelasMhs = kelas.filter((k) => k.kode === mahasiswa.kelompok);

  return (
    <Card>
      <Heading as="h2" className="mb-4 text-left">Detail Mahasiswa</Heading>
      <table className="table-auto text-sm w-full">
        <tbody>
          <DetailRow label="NIM">{mahasiswa.nim}</DetailRow>
          <DetailRow label="Nama">{mahasiswa.nama}</DetailRow>
          <DetailRow label="Kelompok">{mahasiswa.kelompok ?? "-"}</DetailRow>
          <DetailRow label="Mata Kuliah">
            {kelasMhs.length > 0 ? (
              <ul className="list-disc pl-5">
                {kelasMhs.map((k) => (
                  <li key={k.id}>
                    <Link to={`/admin/kelas/${k.id}`} className="text-blue-600 hover:underline">
                      {mkMap[k.mataKuliahId]?.kode} - {mkMap[k.mataKuliahId]?.nama}
                    </Link>{" "}
                    ({k.hari}, {k.jam})
                  </li>
                ))}
              </ul>
            ) : (
              <span className="text-gray-500">-</span>
            )}
          </DetailRow>
          <DetailRow label="Status"><StatusBadge active={mahasiswa.status} /></DetailRow>
        </tbody>
      </table>
      <Link to="/admin/mahasiswa" className="inline-block mt-6 text-blue-600 hover:underline">
        &larr; Kembali ke daftar
      </Link>
    </Card>
  );
};

export default MahasiswaDetail;
