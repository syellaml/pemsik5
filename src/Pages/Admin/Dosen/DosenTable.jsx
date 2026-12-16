import { Link } from "react-router-dom";

import Button from "@/Pages/Admin/Components/Button";
import StatusBadge from "@/Pages/Admin/Components/StatusBadge";
import { useAuthStateContext } from "@/Utils/Contexts/AuthContext";

const DosenTable = ({ dosen = [], isLoading = false, offset = 0, openEditModal, onDelete }) => {
  const { can } = useAuthStateContext();

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-gray-700">
        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="py-3 px-4 text-left">No.</th>
            <th className="py-3 px-4 text-left">NIDN</th>
            <th className="py-3 px-4 text-left">Nama</th>
            <th className="py-3 px-4 text-left">Prodi</th>
            <th className="py-3 px-4 text-center">Status</th>
            <th className="py-3 px-4 text-center">Aksi</th>
          </tr>
        </thead>

        <tbody>
          {isLoading ? (
            <tr>
              <td colSpan="6" className="py-8 text-center text-gray-500">Memuat data...</td>
            </tr>
          ) : dosen.length > 0 ? (
            dosen.map((dsn, index) => (
              <tr key={dsn.id} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                <td className="py-3 px-4">{offset + index + 1}</td>
                <td className="py-3 px-4">{dsn.nidn}</td>
                <td className="py-3 px-4">{dsn.nama}</td>
                <td className="py-3 px-4">{dsn.prodi}</td>
                <td className="py-3 px-4 text-center"><StatusBadge active={dsn.status} /></td>
                <td className="py-3 px-4 text-center whitespace-nowrap space-x-1">
                  {can("dosen.read") && (
                    <Link
                      to={`/admin/dosen/${dsn.id}`}
                      className="inline-block bg-blue-600 hover:bg-blue-700 text-white text-sm px-3 py-1 rounded-lg"
                    >
                      Detail
                    </Link>
                  )}
                  {can("dosen.update") && (
                    <Button size="sm" variant="warning" onClick={() => openEditModal(dsn)}>Edit</Button>
                  )}
                  {can("dosen.delete") && (
                    <Button size="sm" variant="danger" onClick={() => onDelete(dsn)}>Hapus</Button>
                  )}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" className="py-8 text-center text-gray-500">Data tidak ditemukan.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default DosenTable;