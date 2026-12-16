import { useState } from "react";

import Card from "@/Pages/Admin/Components/Card";
import Heading from "@/Pages/Admin/Components/Heading";
import TableControls from "@/Pages/Admin/Components/TableControls";
import Pagination from "@/Pages/Admin/Components/Pagination";
import Button from "@/Pages/Admin/Components/Button";

import DosenTable from "./DosenTable";
import DosenModal from "./DosenModal";

import {
  useDosenPaginated,
  useStoreDosen,
  useUpdateDosen,
  useDeleteDosen,
} from "@/Utils/Hooks/useDosen";
import { useAuthStateContext } from "@/Utils/Contexts/AuthContext";
import { useDebounce } from "@/Utils/Hooks/useDebounce";
import { usePageClamp } from "@/Utils/Hooks/usePageClamp";
import { confirmDelete, confirmUpdate } from "@/Utils/Helpers/SwalHelpers";
import { toastSuccess, toastError } from "@/Utils/Helpers/ToastHelpers";
import { getErrorMessage } from "@/Utils/Helpers/ErrorHelpers";

const SORT_OPTIONS = [
  { value: "nama", label: "Nama" },
  { value: "nidn", label: "NIDN" },
  { value: "prodi", label: "Prodi" },
];

const Dosen = () => {
  const { can } = useAuthStateContext();

  const [selectedDosen, setSelectedDosen] = useState(null);
  const [isModalOpen, setModalOpen] = useState(false);

  const canRead = can("dosen.read");
  // State pagination, search, dan sort (seperti contoh materi)
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("nama");
  const [sortOrder, setSortOrder] = useState("asc");
  const debouncedSearch = useDebounce(search, 400); // request dikirim setelah berhenti mengetik

  const result = useDosenPaginated(
    { page, limit, search: debouncedSearch.trim(), sortBy, sortOrder },
    { enabled: canRead }
  );
  const { data: dosen = [] } = result;
  const totalCount = result.total;
  const totalPages = Math.max(1, Math.ceil(totalCount / limit));
  const isLoadingDosen = result.isLoading;
  const { isFetching, refetch } = result;

  const handlePrev = () => setPage((prev) => Math.max(prev - 1, 1));
  const handleNext = () => setPage((prev) => Math.min(prev + 1, totalPages));
  usePageClamp(page, totalPages, setPage);
  const storeMutation = useStoreDosen();
  const updateMutation = useUpdateDosen();
  const deleteMutation = useDeleteDosen();

  // refetch: ambil ulang data dari server secara manual
  const handleRefresh = () => refetch();

  const openAddModal = () => {
    setSelectedDosen(null);
    setModalOpen(true);
  };

  const openEditModal = (dsn) => {
    setSelectedDosen(dsn);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedDosen(null);
  };

  // Mengembalikan pesan error (untuk field NIDN) atau null kalau sukses
  const handleSubmit = async (data) => {
    if (selectedDosen) {
      const saved = await confirmUpdate(async () => {
        await updateMutation.mutateAsync({ id: selectedDosen.id, data });
      });

      if (saved) {
        toastSuccess("Data berhasil diperbarui");
        closeModal();
      }
      return null;
    }

    try {
      await storeMutation.mutateAsync(data);
      toastSuccess("Data berhasil ditambahkan");
      closeModal();
    } catch (err) {
      if (err.isDuplicate) {
        toastError(`Gagal menambahkan data: ${err.message}`);
        return err.message;
      }
      toastError(getErrorMessage(err));
    }
    return null;
  };

  // Pengecekan "dosen masih mengampu mata kuliah" ada di hook useDeleteDosen.
  // Kalau gagal, SweetAlert menampilkan pesannya.
  const handleDelete = (dsn) => {
    confirmDelete(async () => {
      await deleteMutation.mutateAsync(dsn);
      toastSuccess(`Data ${dsn.nama} berhasil dihapus`);
    });
  };

  return (
    <>
      <Card>
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-6">
          <Heading as="h2" className="mb-1 text-left">Daftar Dosen</Heading>

          <div className="flex gap-2">

            {canRead && (

              <Button variant="secondary" onClick={handleRefresh} disabled={isFetching}>

                {isFetching ? "Memuat..." : "↻ Muat Ulang"}

              </Button>

            )}

            {can("dosen.create") && <Button onClick={openAddModal}>+ Tambah Dosen</Button>}

          </div>
        </div>

        {canRead ? (
          <>
            <TableControls
              search={search}
              setSearch={setSearch}
              searchPlaceholder="Cari nama/NIDN/email..."
              sortBy={sortBy}
              setSortBy={setSortBy}
              sortOptions={SORT_OPTIONS}
              sortOrder={sortOrder}
              setSortOrder={setSortOrder}
              limit={limit}
              setLimit={setLimit}
              setPage={setPage}
            />
            <DosenTable
              dosen={dosen}
              isLoading={isLoadingDosen}
              openEditModal={openEditModal}
              onDelete={handleDelete}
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
          <p className="text-gray-500">Anda tidak memiliki izin melihat data ini.</p>
        )}
      </Card>

      <DosenModal
        isModalOpen={isModalOpen}
        onClose={closeModal}
        onSubmit={handleSubmit}
        selectedDosen={selectedDosen}
      />
    </>
  );
};

export default Dosen;
