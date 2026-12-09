import { Link } from "react-router-dom";

import Button from "@/Pages/Admin/Components/Button";
import { useAuthStateContext } from "@/Utils/Contexts/AuthContext";

const MataKuliahTable = ({ mataKuliah = [], dosen = [], loading = false, openEditModal, onDelete }) => {
  const { can } = useAuthStateContext();

  // { 1: {...dosen 1}, 2: {...dosen 2} } supaya cari nama pengampu cukup 1 langkah
  const dosenMap = Object.fromEntries(dosen.map((d) => [d.id, d]));

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-gray-700">
        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="py-3 px-4 text-left">No.</th>
            <th className="py-3 px-4 text-left">Kode</th>
            <th className="py-3 px-4 text-left">Nama</th>
            <th className="py-3 px-4 text-center">SKS</th>
            <th className="py-3 px-4 text-center">Semester</th>
            <th className="py-3 px-4 text-left">Dosen Pengampu</th>
            <th className="py-3 px-4 text-center">Aksi</th>
          </tr>
        </thead>

        <tbody>
          {loading ? (
            <tr>
              <td colSpan="7" className="py-8 text-center text-gray-500">Memuat data...</td>
            </tr>
          ) : mataKuliah.length > 0 ? (
            mataKuliah.map((mk, index) => (
              <tr key={mk.id} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                <td className="py-3 px-4">{index + 1}</td>
                <td className="py-3 px-4">{mk.kode}</td>
                <td className="py-3 px-4">{mk.nama}</td>
                <td className="py-3 px-4 text-center">{mk.sks}</td>
                <td className="py-3 px-4 text-center">{mk.semester}</td>
                <td className="py-3 px-4">{dosenMap[mk.dosenId]?.nama ?? "-"}</td>
                <td className="py-3 px-4 text-center whitespace-nowrap space-x-1">
                  {can("matakuliah.read") && (
                    <Link
                      to={`/admin/matakuliah/${mk.id}`}
                      className="inline-block bg-blue-600 hover:bg-blue-700 text-white text-sm px-3 py-1 rounded-lg"
                    >
                      Detail
                    </Link>
                  )}
                  {can("matakuliah.update") && (
                    <Button size="sm" variant="warning" onClick={() => openEditModal(mk)}>Edit</Button>
                  )}
                  {can("matakuliah.delete") && (
                    <Button size="sm" variant="danger" onClick={() => onDelete(mk)}>Hapus</Button>
                  )}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" className="py-8 text-center text-gray-500">Belum ada data mata kuliah.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default MataKuliahTable;