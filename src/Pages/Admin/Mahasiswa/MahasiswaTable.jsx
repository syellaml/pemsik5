import { Link } from "react-router-dom";

import Button from "@/Pages/Admin/Components/Button";
import StatusBadge from "@/Pages/Admin/Components/StatusBadge";
import { useAuthStateContext } from "@/Utils/Contexts/AuthContext";

const MahasiswaTable = ({ mahasiswa = [], loading = false, openEditModal, onDelete }) => {
  const { can } = useAuthStateContext();

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-gray-700">
        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="py-3 px-4 text-left">No.</th>
            <th className="py-3 px-4 text-left">NIM</th>
            <th className="py-3 px-4 text-left">Nama</th>
            <th className="py-3 px-4 text-center">Status</th>
            <th className="py-3 px-4 text-center">Aksi</th>
          </tr>
        </thead>

        <tbody>
          {loading ? (
            <tr>
              <td colSpan="5" className="py-8 text-center text-gray-500">Memuat data...</td>
            </tr>
          ) : mahasiswa.length > 0 ? (
            mahasiswa.map((mhs, index) => (
              <tr key={mhs.id} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                <td className="py-3 px-4">{index + 1}</td>
                <td className="py-3 px-4">{mhs.nim}</td>
                <td className="py-3 px-4">{mhs.nama}</td>
                <td className="py-3 px-4 text-center"><StatusBadge active={mhs.status} /></td>
                <td className="py-3 px-4 text-center whitespace-nowrap space-x-1">
                  {can("mahasiswa.read") && (
                    <Link
                      to={`/admin/mahasiswa/${mhs.id}`}
                      className="inline-block bg-blue-600 hover:bg-blue-700 text-white text-sm px-3 py-1 rounded-lg"
                    >
                      Detail
                    </Link>
                  )}
                  {can("mahasiswa.update") && (
                    <Button size="sm" variant="warning" onClick={() => openEditModal(mhs)}>Edit</Button>
                  )}
                  {can("mahasiswa.delete") && (
                    <Button size="sm" variant="danger" onClick={() => onDelete(mhs)}>Hapus</Button>
                  )}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="py-8 text-center text-gray-500">Belum ada data mahasiswa.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default MahasiswaTable;