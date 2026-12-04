import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import Card from "@/Pages/Admin/Components/Card";
import Heading from "@/Pages/Admin/Components/Heading";
import DetailRow from "@/Pages/Admin/Components/DetailRow";
import StatusBadge from "@/Pages/Admin/Components/StatusBadge";

import { getMahasiswa } from "@/Utils/Apis/MahasiswaApi";
import { toastError } from "@/Utils/Helpers/ToastHelpers";
import { getErrorMessage } from "@/Utils/Helpers/ErrorHelpers";

const MahasiswaDetail = () => {
  const { id } = useParams();
  const [mahasiswa, setMahasiswa] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMahasiswa = async () => {
      try {
        const res = await getMahasiswa(id);
        setMahasiswa(res.data);
      } catch (err) {
        // 404 dari json-server = data tidak ada -> cukup tampilkan "tidak ditemukan"
        if (err.response?.status !== 404) toastError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };

    fetchMahasiswa();
  }, [id]);

  if (loading) return <p className="text-center">Memuat data...</p>;

  if (!mahasiswa) {
    return <p className="text-center text-red-600">Data mahasiswa tidak ditemukan.</p>;
  }

  return (
    <Card>
      <Heading as="h2" className="mb-4 text-left">Detail Mahasiswa</Heading>
      <table className="table-auto text-sm w-full">
        <tbody>
          <DetailRow label="NIM">{mahasiswa.nim}</DetailRow>
          <DetailRow label="Nama">{mahasiswa.nama}</DetailRow>
          <DetailRow label="Status">
            <StatusBadge active={mahasiswa.status} />
          </DetailRow>
        </tbody>
      </table>
      <Link to="/admin/mahasiswa" className="inline-block mt-6 text-blue-600 hover:underline">
        &larr; Kembali ke daftar
      </Link>
    </Card>
  );
};

export default MahasiswaDetail;
