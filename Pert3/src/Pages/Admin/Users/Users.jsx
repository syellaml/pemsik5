import { useState } from "react";
import TableToolbar from "@/Pages/Admin/Components/TableToolbar";
import Pagination from "@/Pages/Admin/Components/Pagination";
import { useUsers, useUpdateUserRolePermission } from "@/Utils/Hooks/useUsers";
import { useTableQuery } from "@/Utils/Hooks/useTableQuery";
import { useAuthStateContext } from "@/Utils/Contexts/AuthContext";

// Daftar seluruh permission yang tersedia di sistem
const ALL_PERMISSIONS = [
    "dashboard.page",
    "mahasiswa.page", "mahasiswa.read", "mahasiswa.create", "mahasiswa.update", "mahasiswa.delete",
    "dosen.page", "dosen.read", "dosen.create", "dosen.update", "dosen.delete",
    "matakuliah.page", "matakuliah.read", "matakuliah.create", "matakuliah.update", "matakuliah.delete",
    "users.page",
    "krs.page", "krs.read",
    "kelas.page", "kelas.read", "kelas.create", "kelas.update", "kelas.delete", "rencana-studi.page",
    "rencana-studi.read",
    "rencana-studi.create",
    "rencana-studi.update",
    "rencana-studi.delete"
];

const sortOptions = [
    { value: "name", label: "Nama" },
    { value: "email", label: "Email" },
    { value: "role", label: "Role" },
];

const Users = () => {
    const [selectedUser, setSelectedUser] = useState(null);
    const { user: currentUser, setUser: setCurrentUser } = useAuthStateContext();

    const table = useTableQuery({ defaultSortBy: "name" });

    const {
        data: result = { data: [], total: 0 },
        isLoading,
        isError,
        isPlaceholderData,
    } = useUsers(table.query);

    const { mutate: update, isPending } = useUpdateUserRolePermission();

    const users = result.data;
    const totalPages = Math.ceil(result.total / table.limit);

    // Toggle centang permission
    const handleTogglePermission = (perm) => {
        const exists = selectedUser.permission.includes(perm);
        const updatedPermissions = exists
            ? selectedUser.permission.filter((p) => p !== perm)
            : [...selectedUser.permission, perm];

        setSelectedUser({ ...selectedUser, permission: updatedPermissions });
    };

    // Simpan perubahan Role & Permission ke server
    const handleSave = (e) => {
        e.preventDefault();
        update(
            {
                id: selectedUser.id,
                payload: {
                    role: selectedUser.role,
                    permission: selectedUser.permission,
                },
            },
            {
                onSuccess: (updated) => {
                    // Jika user yang diubah adalah user yang sedang login, perbarui AuthContext langsung
                    if (currentUser?.id === updated.id) {
                        setCurrentUser(updated);
                    }
                    setSelectedUser(null);
                },
            }
        );
    };

    return (
        <div className="p-6 bg-white rounded-lg shadow">
            <h2 className="text-xl font-bold mb-4 text-gray-800">
                Manajemen Role & Permission User
            </h2>

            <TableToolbar
                {...table.toolbarProps}
                sortOptions={sortOptions}
                searchPlaceholder="Cari nama/email/role..."
            />

            {/* Tabel Daftar User */}
            {isError ? (
                <p className="text-center text-red-500">Gagal mengambil data user</p>
            ) : (
                <div
                    className={`overflow-x-auto ${isPlaceholderData ? "opacity-50 transition-opacity" : ""
                        }`}
                >
                    <table className="w-full border-collapse border border-gray-200 text-sm">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="border p-3 text-left">Nama</th>
                                <th className="border p-3 text-left">Email</th>
                                <th className="border p-3 text-left">Role</th>
                                <th className="border p-3 text-left">Jumlah Permission</th>
                                <th className="border p-3 text-center">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {isLoading ? (
                                <tr>
                                    <td colSpan={5} className="border p-4 text-center text-gray-500">
                                        Memuat data...
                                    </td>
                                </tr>
                            ) : users.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="border p-4 text-center text-gray-500">
                                        Belum ada data user
                                    </td>
                                </tr>
                            ) : (
                                users.map((u) => (
                                    <tr key={u.id} className="hover:bg-gray-50">
                                        <td className="border p-3">{u.name}</td>
                                        <td className="border p-3">{u.email}</td>
                                        <td className="border p-3">
                                            <span className="px-2 py-1 text-xs font-semibold rounded bg-blue-100 text-blue-800 uppercase">
                                                {u.role}
                                            </span>
                                        </td>
                                        <td className="border p-3">{u.permission?.length || 0} izin</td>
                                        <td className="border p-3 text-center">
                                            <button
                                                onClick={() =>
                                                    setSelectedUser({ ...u, permission: u.permission || [] })
                                                }
                                                className="px-3 py-1 bg-amber-500 text-white rounded hover:bg-amber-600"
                                            >
                                                Atur Role & Permission
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            )}

            <Pagination
                page={table.page}
                totalPages={totalPages}
                totalCount={result.total}
                onPageChange={table.setPage}
            />

            {/* Form / Panel Edit Role & Permission */}
            {selectedUser && (
                <form onSubmit={handleSave} className="mt-6 p-5 border rounded-lg bg-gray-50">
                    <h3 className="text-lg font-semibold mb-3">
                        Edit Akses: <span className="text-blue-600">{selectedUser.name}</span>
                    </h3>

                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
                        <select
                            value={selectedUser.role}
                            onChange={(e) => setSelectedUser({ ...selectedUser, role: e.target.value })}
                            className="border rounded px-3 py-2 w-full max-w-xs bg-white"
                        >
                            <option value="admin">Admin</option>
                            <option value="dosen">Dosen</option>
                            <option value="mahasiswa">Mahasiswa</option>
                        </select>
                    </div>

                    <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Permissions
                        </label>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 bg-white p-4 border rounded">
                            {ALL_PERMISSIONS.map((perm) => (
                                <label key={perm} className="flex items-center space-x-2 text-sm cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={selectedUser.permission.includes(perm)}
                                        onChange={() => handleTogglePermission(perm)}
                                    />
                                    <span>{perm}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    <div className="flex space-x-2">
                        <button
                            type="submit"
                            disabled={isPending}
                            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
                        >
                            {isPending ? "Menyimpan..." : "Simpan Perubahan"}
                        </button>
                        <button
                            type="button"
                            onClick={() => setSelectedUser(null)}
                            className="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400"
                        >
                            Batal
                        </button>
                    </div>
                </form>
            )}
        </div>
    );
};

export default Users;