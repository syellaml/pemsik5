import { useState, useEffect } from "react";

import Modal from "@/Pages/Admin/Components/Modal";
import Field from "@/Pages/Admin/Components/Field";
import Button from "@/Pages/Admin/Components/Button";
import { toastError } from "@/Utils/Helpers/ToastHelpers";
import { inputClass } from "@/Utils/Helpers/FormHelpers";
import {
  ROLES,
  ACTION_LABELS,
  PERMISSION_GROUPS,
  DEFAULT_PERMISSIONS,
  togglePermission,
} from "@/Utils/Constants/Permissions";

// Permission yang tidak boleh dicabut dari akun sendiri, supaya admin tidak mengunci dirinya
const SELF_LOCKED = ["user.page", "user.read", "user.update"];

const UserModal = ({ isModalOpen, onClose, onSubmit, selectedUser, currentUserId }) => {
  const [role, setRole] = useState("");
  const [permission, setPermission] = useState([]);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const isSelf = selectedUser?.id === currentUserId;
  const locked = isSelf ? SELF_LOCKED : [];

  useEffect(() => {
    if (selectedUser) {
      setRole(selectedUser.role);
      setPermission(selectedUser.permission ?? []);
    }
    setError("");
  }, [selectedUser, isModalOpen]);

  // Ganti role -> permission otomatis diisi sesuai bawaan role tersebut (masih bisa diubah manual)
  const handleRoleChange = (e) => {
    const nextRole = e.target.value;
    setRole(nextRole);
    setPermission([...DEFAULT_PERMISSIONS[nextRole]]);
    setError("");
  };

  const handleToggle = (key, action, checked) => {
    setPermission((current) => togglePermission(current, key, action, checked, locked));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!permission.some((p) => p.endsWith(".page"))) {
      setError("Pilih minimal satu menu (kolom Menu), kalau tidak user tidak bisa membuka halaman apa pun.");
      toastError("Periksa kembali hak akses");
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit({ role, permission });
    } finally {
      setSubmitting(false);
    }
  };

  if (!selectedUser) return null;

  return (
    <Modal
      isOpen={isModalOpen}
      title={`Atur Akses: ${selectedUser.name}`}
      onClose={onClose}
      maxWidth="max-w-2xl"
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4 p-6">
        <p className="text-sm text-gray-500">{selectedUser.email}</p>

        <Field label="Role" htmlFor="role">
          <select
            id="role"
            value={role}
            onChange={handleRoleChange}
            disabled={isSelf}
            className={inputClass(false, isSelf ? "bg-gray-100 text-gray-500" : "")}
          >
            {ROLES.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
          {isSelf && (
            <p className="mt-1 text-xs text-gray-500">
              Role akun sendiri tidak bisa diubah, dan akses kelola pengguna dikunci.
            </p>
          )}
        </Field>

        <div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-700">Permission</span>
            {!isSelf && (
              <button
                type="button"
                onClick={() => setPermission([...DEFAULT_PERMISSIONS[role]])}
                className="text-xs text-blue-600 hover:underline cursor-pointer"
              >
                Reset ke bawaan role
              </button>
            )}
          </div>

          <div className="mt-2 overflow-x-auto rounded-lg border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-gray-100 text-gray-700">
                <tr>
                  <th className="py-2 px-3 text-left">Fitur</th>
                  {Object.entries(ACTION_LABELS).map(([action, label]) => (
                    <th key={action} className="py-2 px-3 text-center">{label}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {PERMISSION_GROUPS.map((group) => (
                  <tr key={group.key} className="border-t border-gray-100">
                    <td className="py-2 px-3 font-medium">{group.label}</td>
                    {Object.keys(ACTION_LABELS).map((action) => {
                      const name = `${group.key}.${action}`;
                      return (
                        <td key={action} className="py-2 px-3 text-center">
                          {group.actions.includes(action) ? (
                            <input
                              type="checkbox"
                              checked={permission.includes(name)}
                              disabled={locked.includes(name)}
                              onChange={(e) => handleToggle(group.key, action, e.target.checked)}
                              className="h-4 w-4"
                              aria-label={name}
                            />
                          ) : (
                            <span className="text-gray-300">-</span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="secondary" onClick={onClose}>Batal</Button>
          <Button type="submit" disabled={submitting}>{submitting ? "Menyimpan..." : "Simpan"}</Button>
        </div>
      </form>
    </Modal>
  );
};

export default UserModal;