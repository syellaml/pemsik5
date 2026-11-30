import Button from "@/Pages/Admin/Components/Button";

const MatakuliahTable = ({ matakuliah = [], isLoading = false, openEditModal, onDelete }) => {
    return (
        <table className="w-full text-sm text-gray-700">
            <thead className="bg-blue-600 text-white">
                <tr>
                    <th className="py-2 px-4 text-left">Kode</th>
                    <th className="py-2 px-4 text-left">Nama</th>
                    <th className="py-2 px-4 text-center">SKS</th>
                    <th className="py-2 px-4 text-center">Aksi</th>
                </tr>
            </thead>
            <tbody>
                {isLoading ? (
                    <tr>
                        <td colSpan={4} className="py-4 text-center text-gray-500">
                            Memuat data...
                        </td>
                    </tr>
                ) : matakuliah.length === 0 ? (
                    <tr>
                        <td colSpan={4} className="py-4 text-center text-gray-500">
                            Belum ada data mata kuliah
                        </td>
                    </tr>
                ) : (
                    matakuliah.map((m, index) => (
                        <tr key={m.id} className={index % 2 === 0 ? "bg-white" : "bg-gray-100"}>
                            <td className="py-2 px-4">{m.kode}</td>
                            <td className="py-2 px-4">{m.nama}</td>
                            <td className="py-2 px-4 text-center">{m.sks}</td>
                            <td className="py-2 px-4 text-center space-x-2">
                                <Button size="sm" variant="warning" onClick={() => openEditModal(m)}>
                                    Edit
                                </Button>
                                <Button size="sm" variant="danger" onClick={() => onDelete(m.id)}>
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

export default MatakuliahTable;