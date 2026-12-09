import { useState, useEffect } from "react";

import Card from "@/Pages/Admin/Components/Card";
import Heading from "@/Pages/Admin/Components/Heading";

import UserTable from "./UserTable";
import UserModal from "./UserModal";

import { getAllUser, patchUser } from "@/Utils/Apis/UserApi";
import { useAuthStateContext } from "@/Utils/Contexts/AuthContext";
import { confirmUpdate } from "@/Utils/Helpers/SwalHelpers";
import { toastSuccess, toastError } from "@/Utils/Helpers/ToastHelpers";
import { getErrorMessage } from "@/Utils/Helpers/ErrorHelpers";

const User = () => {
  const { user: currentUser, setUser, can } = useAuthStateContext();

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null);
  const [isModalOpen, setModalOpen] = useState(false);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await getAllUser();
      // Buang password dari data yang disimpan di state
      setUsers(res.data.map(({ password: _password, ...rest }) => rest));
    } catch (err) {
      toastError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (can("user.read")) fetchUsers();
    else setLoading(false);
  }, []);

  const openEditModal = (target) => {
    setSelectedUser(target);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedUser(null);
  };

  // data = { role, permission }
  const handleSubmit = async (data) => {
    let updatedUser = null;

    const saved = await confirmUpdate(async () => {
      const res = await patchUser(selectedUser.id, data); // PATCH: password tidak tersentuh
      updatedUser = res.data;
    });

    if (saved) {
      // Kalau yang diubah akun sendiri, sinkronkan context + localStorage
      if (updatedUser.id === currentUser.id) setUser(updatedUser);

      toastSuccess(`Hak akses ${selectedUser.name} berhasil diperbarui`);
      closeModal();
      await fetchUsers();
    }
  };

  return (
    <>
      <Card>
        <Heading as="h2" className="mb-6 text-left">Kelola Role & Permission</Heading>

        {can("user.read") ? (
          <UserTable
            users={users}
            loading={loading}
            currentUserId={currentUser.id}
            openEditModal={openEditModal}
          />
        ) : (
          <p className="text-gray-500">Anda tidak memiliki izin melihat data pengguna.</p>
        )}
      </Card>

      <UserModal
        isModalOpen={isModalOpen}
        onClose={closeModal}
        onSubmit={handleSubmit}
        selectedUser={selectedUser}
        currentUserId={currentUser.id}
      />
    </>
  );
};

export default User;