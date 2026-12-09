import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import Card from "@/Pages/Admin/Components/Card";
import Heading from "@/Pages/Admin/Components/Heading";
import DetailRow from "@/Pages/Admin/Components/DetailRow";
import StatusBadge from "@/Pages/Admin/Components/StatusBadge";

import { getDosen } from "@/Utils/Apis/DosenApi";
import { getMataKuliahByDosen } from "@/Utils/Apis/MataKuliahApi";
import { toastError } from "@/Utils/Helpers/ToastHelpers";
import { getErrorMessage } from "@/Utils/Helpers/ErrorHelpers";

const DosenDetail = () => {
  const { id } = useParams();
  const [dosen, setDosen] = useState(null);
  const [mataKuliah, setMataKuliah] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [resDosen, resMk] = await Promise.all([getDosen(id), getMataKuliahByDosen(id)]);
        setDosen(resDosen.data);
        setMataKuliah(resMk.data);
      } catch (err) {
        if (err.response?.status !== 404) toastError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  if (loading) return <p className="text-center">Memuat data...</p>;
  if (!dosen) return <p className="text-center text-red-600">Data dosen tidak ditemukan.</p>;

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
          <DetailRow label="Mata Kuliah Diampu">
            {mataKuliah.length > 0 ? (
              <ul className="list-disc pl-5">
                {mataKuliah.map((mk) => (
                  <li key={mk.id}>
                    <Link to={`/admin/matakuliah/${mk.id}`} className="text-blue-600 hover:underline">
                      {mk.kode} - {mk.nama}
                    </Link>{" "}
                    ({mk.sks} SKS)
                  </li>
                ))}
              </ul>
            ) : (
              <span className="text-gray-500">Belum mengampu mata kuliah.</span>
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