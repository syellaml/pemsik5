import { useState } from "react";

import Card from "@/Pages/Admin/Components/Card";
import Heading from "@/Pages/Admin/Components/Heading";

import UserTable from "./UserTable";
import UserModal from "./UserModal";

import { useUsers, usePatchUser } from "@/Utils/Hooks/useUser";
import { useAuthStateContext } from "@/Utils/Contexts/AuthContext";
import { confirmUpdate } from "@/Utils/Helpers/SwalHelpers";
import { toastSuccess } from "@/Utils/Helpers/ToastHelpers";

const User = () => {
  const { user: currentUser, setUser, can } = useAuthStateContext();

  const [selectedUser, setSelectedUser] = useState(null);
  const [isModalOpen, setModalOpen] = useState(false);

  // select di hook sudah membuang password dari data
  const { data: users = [], isLoading } = useUsers({ enabled: can("user.read") });
  const patchMutation = usePatchUser();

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
      // PATCH: password tidak tersentuh. Tabel diperbarui otomatis (invalidate di hook).
      updatedUser = await patchMutation.mutateAsync({ id: selectedUser.id, data });
    });

    if (saved) {
      // Kalau yang diubah akun sendiri, sinkronkan context + localStorage
      if (updatedUser.id === currentUser.id) setUser(updatedUser);

      toastSuccess(`Hak akses ${selectedUser.name} berhasil diperbarui`);
      closeModal();
    }
  };

  return (
    <>
      <Card>
        <Heading as="h2" className="mb-6 text-left">Kelola Role & Permission</Heading>

        {can("user.read") ? (
          <UserTable
            users={users}
            loading={isLoading}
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