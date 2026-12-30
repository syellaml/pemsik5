import { useState } from "react";

import Card from "@/Pages/Admin/Components/Card";
import Heading from "@/Pages/Admin/Components/Heading";
import TableControls from "@/Pages/Admin/Components/TableControls";
import Pagination from "@/Pages/Admin/Components/Pagination";

import UserTable from "./UserTable";
import UserModal from "./UserModal";

import { useUsersPaginated, usePatchUser } from "@/Utils/Hooks/useUser";
import { useAuthStateContext } from "@/Utils/Contexts/AuthContext";
import { useDebounce } from "@/Utils/Hooks/useDebounce";
import { usePageClamp } from "@/Utils/Hooks/usePageClamp";
import { confirmUpdate } from "@/Utils/Helpers/SwalHelpers";
import { toastSuccess } from "@/Utils/Helpers/ToastHelpers";

const SORT_OPTIONS = [
  { value: "name", label: "Nama" },
  { value: "email", label: "Email" },
  { value: "role", label: "Role" },
];

const User = () => {
  const { user: currentUser, setUser, can } = useAuthStateContext();

  const [selectedUser, setSelectedUser] = useState(null);
  const [isModalOpen, setModalOpen] = useState(false);

  // select di hook sudah membuang password dari data
  // State pagination, search, dan sort (seperti contoh materi)
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [sortOrder, setSortOrder] = useState("asc");
  const debouncedSearch = useDebounce(search, 400); // request dikirim setelah berhenti mengetik

  const result = useUsersPaginated(
    { page, limit, search: debouncedSearch.trim(), sortBy, sortOrder },
    { enabled: can("user.read") }
  );
  const { data: users = [] } = result;
  const totalCount = result.total;
  const totalPages = Math.max(1, Math.ceil(totalCount / limit));
  const isLoadingUser = result.isLoading;

  const handlePrev = () => setPage((prev) => Math.max(prev - 1, 1));
  const handleNext = () => setPage((prev) => Math.min(prev + 1, totalPages));
  usePageClamp(page, totalPages, setPage);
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
          <>
            <TableControls
              search={search}
              setSearch={setSearch}
              searchPlaceholder="Cari nama/email/role..."
              sortBy={sortBy}
              setSortBy={setSortBy}
              sortOptions={SORT_OPTIONS}
              sortOrder={sortOrder}
              setSortOrder={setSortOrder}
              limit={limit}
              setLimit={setLimit}
              setPage={setPage}
            />
            <UserTable
              users={users}
              isLoading={isLoadingUser}
              currentUserId={currentUser.id}
              openEditModal={openEditModal}
              offset={(page - 1) * limit}
            />
            <Pagination
              page={page}
              totalPages={totalPages}
              totalCount={totalCount}
              handlePrev={handlePrev}
              handleNext={handleNext}
            />
          </>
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