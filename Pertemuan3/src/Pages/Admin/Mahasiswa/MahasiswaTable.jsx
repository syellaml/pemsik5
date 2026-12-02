
import { Link } from "react-router-dom";

const MahasiswaTable = ({ mahasiswa, onEdit, onDelete }) => {
  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">
      <table className="w-full text-left text-sm">
        <thead className="bg-gray-100 text-gray-700">
          <tr>
            <th className="px-4 py-3">No.</th>
            <th className="px-4 py-3">NIM</th>
            <th className="px-4 py-3">Nama</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3">Aksi</th>
          </tr>
        </thead>

        <tbody>
          {mahasiswa.length > 0 ? (
            mahasiswa.map((mhs, index) => (
              <tr key={mhs.nim} className="border-t border-gray-200">
                <td className="px-4 py-3">{index + 1}</td>
                <td className="px-4 py-3">{mhs.nim}</td>
                <td className="px-4 py-3">{mhs.nama}</td>
                <td className="px-4 py-3">
                  {mhs.status ? "Aktif" : "Tidak Aktif"}
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-2">
                    <Link
                      to={`/admin/mahasiswa/${mhs.nim}`}
                      className="rounded bg-blue-600 px-3 py-1 text-white"
                    >
                      Detail
                    </Link>

                    <button
                      type="button"
                      onClick={() => onEdit(mhs)}
                      className="rounded bg-yellow-500 px-3 py-1 text-white"
                    >
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => onDelete(mhs.nim)}
                      className="rounded bg-red-600 px-3 py-1 text-white"
                    >
                      Hapus
                    </button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="px-4 py-6 text-center text-gray-500">
                Belum ada data mahasiswa.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default MahasiswaTable;
