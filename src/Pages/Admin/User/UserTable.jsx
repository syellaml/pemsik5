import Button from "@/Pages/Admin/Components/Button";
import { useAuthStateContext } from "@/Utils/Contexts/AuthContext";

const roleColors = {
  admin: "bg-purple-100 text-purple-700",
  dosen: "bg-blue-100 text-blue-700",
  mahasiswa: "bg-green-100 text-green-700",
};

const UserTable = ({ users = [], isLoading = false, offset = 0, currentUserId, openEditModal }) => {
  const { can } = useAuthStateContext();

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-gray-700">
        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="py-3 px-4 text-left">No.</th>
            <th className="py-3 px-4 text-left">Nama</th>
            <th className="py-3 px-4 text-left">Email</th>
            <th className="py-3 px-4 text-center">Role</th>
            <th className="py-3 px-4 text-center">Jumlah Permission</th>
            <th className="py-3 px-4 text-center">Aksi</th>
          </tr>
        </thead>

        <tbody>
          {isLoading ? (
            <tr>
              <td colSpan="6" className="py-8 text-center text-gray-500">Memuat data...</td>
            </tr>
          ) : users.length > 0 ? (
            users.map((u, index) => (
              <tr key={u.id} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                <td className="py-3 px-4">{offset + index + 1}</td>
                <td className="py-3 px-4">
                  {u.name}
                  {u.id === currentUserId && <span className="ml-2 text-xs text-gray-500">(Anda)</span>}
                </td>
                <td className="py-3 px-4">{u.email}</td>
                <td className="py-3 px-4 text-center">
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                      roleColors[u.role] ?? "bg-gray-200 text-gray-600"
                    }`}
                  >
                    {u.role}
                  </span>
                </td>
                <td className="py-3 px-4 text-center">{u.permission?.length ?? 0}</td>
                <td className="py-3 px-4 text-center">
                  {can("user.update") && (
                    <Button size="sm" variant="warning" onClick={() => openEditModal(u)}>
                      Atur Akses
                    </Button>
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

export default UserTable;