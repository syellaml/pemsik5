import { Link } from "react-router-dom";

import Button from "@/Pages/Admin/Components/Button";
import { useAuthStateContext } from "@/Utils/Contexts/AuthContext";

const KelasTable = ({
  kelas = [],
  mataKuliah = [],
  dosen = [],
  isLoading = false,
  offset = 0,
  openEditModal,
  onDelete,
}) => {
  const { can } = useAuthStateContext();

  const mkMap = Object.fromEntries(mataKuliah.map((m) => [m.id, m]));
  const dosenMap = Object.fromEntries(dosen.map((d) => [d.id, d]));

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-gray-700">
        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="py-3 px-4 text-left">No.</th>
            <th className="py-3 px-4 text-left">Kelompok</th>
            <th className="py-3 px-4 text-left">Mata Kuliah</th>
            <th className="py-3 px-4 text-center">SKS</th>
            <th className="py-3 px-4 text-left">Dosen</th>
            <th className="py-3 px-4 text-left">Hari</th>
            <th className="py-3 px-4 text-left">Jam</th>
            <th className="py-3 px-4 text-left">Ruang</th>
            <th className="py-3 px-4 text-center">Aksi</th>
          </tr>
        </thead>

        <tbody>
          {isLoading ? (
            <tr>
              <td colSpan="9" className="py-8 text-center text-gray-500">Memuat data...</td>
            </tr>
          ) : kelas.length > 0 ? (
            kelas.map((kls, index) => {
              const mk = mkMap[kls.mataKuliahId];

              return (
                <tr key={kls.id} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                  <td className="py-3 px-4">{offset + index + 1}</td>
                  <td className="py-3 px-4">{kls.kode}</td>
                  <td className="py-3 px-4">{mk ? `${mk.kode} - ${mk.nama}` : "-"}</td>
                  <td className="py-3 px-4 text-center">{mk?.sks ?? "-"}</td>
                  <td className="py-3 px-4">{dosenMap[kls.dosenId]?.nama ?? "-"}</td>
                  <td className="py-3 px-4">{kls.hari}</td>
                  <td className="py-3 px-4 whitespace-nowrap">{kls.jam}</td>
                  <td className="py-3 px-4">{kls.ruang}</td>
                  <td className="py-3 px-4 text-center whitespace-nowrap space-x-1">
                    {can("kelas.read") && (
                      <Link
                        to={`/admin/kelas/${kls.id}`}
                        className="inline-block bg-blue-600 hover:bg-blue-700 text-white text-sm px-3 py-1 rounded-lg"
                      >
                        Detail
                      </Link>
                    )}
                    {can("kelas.update") && (
                      <Button size="sm" variant="warning" onClick={() => openEditModal(kls)}>Edit</Button>
                    )}
                    {can("kelas.delete") && (
                      <Button size="sm" variant="danger" onClick={() => onDelete(kls)}>Hapus</Button>
                    )}
                  </td>
                </tr>
              );
            })
          ) : (
            <tr>
              <td colSpan="9" className="py-8 text-center text-gray-500">Data tidak ditemukan.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default KelasTable;
