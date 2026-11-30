import Button from "@/Pages/Admin/Components/Button";

const DosenTable = ({ dosen = [], isLoading = false, openEditModal, onDelete }) => {
    return (
        <table className="w-full text-sm text-gray-700">
            <thead className="bg-blue-600 text-white">
                <tr>
                    <th className="py-2 px-4 text-left">NIDN</th>
                    <th className="py-2 px-4 text-left">Nama</th>
                    <th className="py-2 px-4 text-left">Email</th>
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
                ) : dosen.length === 0 ? (
                    <tr>
                        <td colSpan={4} className="py-4 text-center text-gray-500">
                            Belum ada data dosen
                        </td>
                    </tr>
                ) : (
                    dosen.map((d, index) => (
                        <tr key={d.id} className={index % 2 === 0 ? "bg-white" : "bg-gray-100"}>
                            <td className="py-2 px-4">{d.nidn}</td>
                            <td className="py-2 px-4">{d.nama}</td>
                            <td className="py-2 px-4">{d.email}</td>
                            <td className="py-2 px-4 text-center space-x-2">
                                <Button size="sm" variant="warning" onClick={() => openEditModal(d)}>
                                    Edit
                                </Button>
                                <Button size="sm" variant="danger" onClick={() => onDelete(d.id)}>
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

export default DosenTable;