import { Link, useParams } from "react-router-dom";

import Card from "@/Pages/Admin/Components/Card";
import Heading from "@/Pages/Admin/Components/Heading";
import DetailRow from "@/Pages/Admin/Components/DetailRow";

import { useMataKuliahDetail } from "@/Utils/Hooks/useMataKuliah";
import { useKelas } from "@/Utils/Hooks/useKelas";
import { useDosen } from "@/Utils/Hooks/useDosen";

const MataKuliahDetail = () => {
  const { id } = useParams();

  const { data: mataKuliah, isLoading } = useMataKuliahDetail(id);
  const { data: kelas = [] } = useKelas();
  const { data: dosen = [] } = useDosen();

  if (isLoading) return <p className="text-center">Memuat data...</p>;
  if (!mataKuliah) return <p className="text-center text-red-600">Data mata kuliah tidak ditemukan.</p>;

  // Kelas yang membuka mata kuliah ini, beserta dosennya
  const dosenMap = Object.fromEntries(dosen.map((d) => [d.id, d]));
  const kelasMk = kelas.filter((k) => k.mataKuliahId === mataKuliah.id);

  return (
    <Card>
      <Heading as="h2" className="mb-4 text-left">Detail Mata Kuliah</Heading>
      <table className="table-auto text-sm w-full">
        <tbody>
          <DetailRow label="Kode">{mataKuliah.kode}</DetailRow>
          <DetailRow label="Nama">{mataKuliah.nama}</DetailRow>
          <DetailRow label="SKS">{mataKuliah.sks}</DetailRow>
          <DetailRow label="Semester">{mataKuliah.semester}</DetailRow>
          <DetailRow label="Kelas yang Dibuka">
            {kelasMk.length > 0 ? (
              <ul className="list-disc pl-5">
                {kelasMk.map((k) => (
                  <li key={k.id}>
                    <Link to={`/admin/kelas/${k.id}`} className="text-blue-600 hover:underline">
                      {k.kode}
                    </Link>{" "}
                    - {dosenMap[k.dosenId]?.nama ?? "-"} ({k.hari}, {k.jam})
                  </li>
                ))}
              </ul>
            ) : (
              <span className="text-gray-500">Belum ada kelas.</span>
            )}
          </DetailRow>
        </tbody>
      </table>
      <Link to="/admin/matakuliah" className="inline-block mt-6 text-blue-600 hover:underline">
        &larr; Kembali ke daftar
      </Link>
    </Card>
  );
};

export default MataKuliahDetail;
