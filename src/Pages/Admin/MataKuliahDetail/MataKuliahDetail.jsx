import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import Card from "@/Pages/Admin/Components/Card";
import Heading from "@/Pages/Admin/Components/Heading";
import DetailRow from "@/Pages/Admin/Components/DetailRow";

import { getMataKuliah } from "@/Utils/Apis/MataKuliahApi";
import { getDosen } from "@/Utils/Apis/DosenApi";
import { toastError } from "@/Utils/Helpers/ToastHelpers";
import { getErrorMessage } from "@/Utils/Helpers/ErrorHelpers";

const MataKuliahDetail = () => {
  const { id } = useParams();
  const [mataKuliah, setMataKuliah] = useState(null);
  const [dosen, setDosen] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const resMk = await getMataKuliah(id);
        setMataKuliah(resMk.data);

        // Request kedua bergantung pada hasil pertama (dosenId). Kalau dosen sudah tidak ada, abaikan.
        try {
          const resDosen = await getDosen(resMk.data.dosenId);
          setDosen(resDosen.data);
        } catch {
          setDosen(null);
        }
      } catch (err) {
        if (err.response?.status !== 404) toastError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  if (loading) return <p className="text-center">Memuat data...</p>;

  if (!mataKuliah) {
    return <p className="text-center text-red-600">Data mata kuliah tidak ditemukan.</p>;
  }

  return (
    <Card>
      <Heading as="h2" className="mb-4 text-left">Detail Mata Kuliah</Heading>
      <table className="table-auto text-sm w-full">
        <tbody>
          <DetailRow label="Kode">{mataKuliah.kode}</DetailRow>
          <DetailRow label="Nama">{mataKuliah.nama}</DetailRow>
          <DetailRow label="SKS">{mataKuliah.sks}</DetailRow>
          <DetailRow label="Semester">{mataKuliah.semester}</DetailRow>
          <DetailRow label="Dosen Pengampu">
            {dosen ? (
              <Link to={`/admin/dosen/${dosen.id}`} className="text-blue-600 hover:underline">
                {dosen.nama}
              </Link>
            ) : (
              <span className="text-gray-500">-</span>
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
