import Button from "@/Pages/Admin/Components/Button";

const MahasiswaTable = ({ mahasiswa = [], kelas = [], isLoading = false, getTotalSks = () => 0, openEditModal, onDelete, onDetail }) => {
  const getNamaKelas = (kelasId) =>
    kelas.find((k) => String(k.id) === String(kelasId))?.nama ?? "-";

  return (
    <table className="w-full text-sm text-gray-700">
      <thead className="bg-blue-600 text-white">
        <tr>
          <th className="py-2 px-4 text-left">NIM</th>
          <th className="py-2 px-4 text-left">Nama</th>
          <th className="py-2 px-4 text-left">Kelas</th>
          <th className="py-2 px-4 text-center">Max SKS</th>
          <th className="py-2 px-4 text-center">SKS Terpakai</th>
          <th className="py-2 px-4 text-center">Aksi</th>
        </tr>
      </thead>
      <tbody>
        {isLoading ? (
          <tr>
            <td colSpan={6} className="py-4 text-center text-gray-500">
              Memuat data...
            </td>
          </tr>
        ) : mahasiswa.length === 0 ? (
          <tr>
            <td colSpan={6} className="py-4 text-center text-gray-500">
              Belum ada data mahasiswa
            </td>
          </tr>
        ) : (
          mahasiswa.map((mhs, index) => (
            <tr key={mhs.id} className={index % 2 === 0 ? "bg-white" : "bg-gray-100"}>
              <td className="py-2 px-4">{mhs.nim}</td>
              <td className="py-2 px-4">{mhs.nama}</td>
              <td className="py-2 px-4">{getNamaKelas(mhs.kelasId)}</td>
              <td className="py-2 px-4 text-center">{mhs.max_sks || "-"}</td>
              <td className="py-2 px-4 text-center">{getTotalSks(mhs.id)}</td>
              <td className="py-2 px-4 text-center space-x-2">
                <Button onClick={() => onDetail(mhs.id)}>Detail</Button>
                <Button size="sm" variant="warning" onClick={() => openEditModal(mhs)}>
                  Edit
                </Button>
                <Button size="sm" variant="danger" onClick={() => onDelete(mhs.id)}>
                  Hapus
                </Button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
};

export default MahasiswaTable;