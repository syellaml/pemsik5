import { Link, useParams } from "react-router-dom";

import Card from "@/Pages/Admin/Components/Card";
import Heading from "@/Pages/Admin/Components/Heading";
import DetailRow from "@/Pages/Admin/Components/DetailRow";
import StatusBadge from "@/Pages/Admin/Components/StatusBadge";

import { useDosenDetail } from "@/Utils/Hooks/useDosen";
import { useKelasByDosen } from "@/Utils/Hooks/useKelas";
import { useMataKuliah } from "@/Utils/Hooks/useMataKuliah";

const DosenDetail = () => {
  const { id } = useParams();

  // Query berjalan paralel otomatis
  const { data: dosen, isLoading } = useDosenDetail(id);
  const { data: kelas = [] } = useKelasByDosen(id);
  const { data: mataKuliah = [] } = useMataKuliah();

  if (isLoading) return <p className="text-center">Memuat data...</p>;
  if (!dosen) return <p className="text-center text-red-600">Data dosen tidak ditemukan.</p>;

  const mkMap = Object.fromEntries(mataKuliah.map((m) => [m.id, m]));

  return (
    <Card>
      <Heading as="h2" className="mb-4 text-left">Detail Dosen</Heading>
      <table className="table-auto text-sm w-full">
        <tbody>
          <DetailRow label="NIDN">{dosen.nidn}</DetailRow>
          <DetailRow label="Nama">{dosen.nama}</DetailRow>
          <DetailRow label="Email">{dosen.email}</DetailRow>
          <DetailRow label="Program Studi">{dosen.prodi}</DetailRow>
          <DetailRow label="Status"><StatusBadge active={dosen.status} /></DetailRow>
          <DetailRow label="Jadwal Mengajar">
            {kelas.length > 0 ? (
              <ul className="list-disc pl-5">
                {kelas.map((k) => (
                  <li key={k.id}>
                    <Link to={`/admin/kelas/${k.id}`} className="text-blue-600 hover:underline">
                      {mkMap[k.mataKuliahId]?.nama ?? "-"} ({k.kode})
                    </Link>{" "}
                    - {k.hari}, {k.jam}, {k.ruang}
                  </li>
                ))}
              </ul>
            ) : (
              <span className="text-gray-500">Belum mengajar kelas.</span>
            )}
          </DetailRow>
        </tbody>
      </table>
      <Link to="/admin/dosen" className="inline-block mt-6 text-blue-600 hover:underline">
        &larr; Kembali ke daftar
      </Link>
    </Card>
  );
};

export default DosenDetail;
