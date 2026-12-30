import { useState } from "react";

import Card from "@/Pages/Admin/Components/Card";
import Heading from "@/Pages/Admin/Components/Heading";
import TableControls from "@/Pages/Admin/Components/TableControls";
import Pagination from "@/Pages/Admin/Components/Pagination";
import Button from "@/Pages/Admin/Components/Button";

import MataKuliahTable from "./MataKuliahTable";
import MataKuliahModal from "./MataKuliahModal";

import {
  useMataKuliahPaginated,
  useStoreMataKuliah,
  useUpdateMataKuliah,
  useDeleteMataKuliah,
} from "@/Utils/Hooks/useMataKuliah";
import { useAuthStateContext } from "@/Utils/Contexts/AuthContext";
import { useDebounce } from "@/Utils/Hooks/useDebounce";
import { usePageClamp } from "@/Utils/Hooks/usePageClamp";
import { confirmDelete, confirmUpdate } from "@/Utils/Helpers/SwalHelpers";
import { toastSuccess, toastError } from "@/Utils/Helpers/ToastHelpers";
import { getErrorMessage } from "@/Utils/Helpers/ErrorHelpers";

const SORT_OPTIONS = [
  { value: "kode", label: "Kode" },
  { value: "nama", label: "Nama" },
  { value: "sks", label: "SKS" },
  { value: "semester", label: "Semester" },
];

const MataKuliah = () => {
  const { can } = useAuthStateContext();

  const [selectedMk, setSelectedMk] = useState(null);
  const [isModalOpen, setModalOpen] = useState(false);

  const canRead = can("matakuliah.read");
  // State pagination, search, dan sort (seperti contoh materi)
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("kode");
  const [sortOrder, setSortOrder] = useState("asc");
  const debouncedSearch = useDebounce(search, 400); // request dikirim setelah berhenti mengetik

  const result = useMataKuliahPaginated(
    { page, limit, search: debouncedSearch.trim(), sortBy, sortOrder },
    { enabled: canRead }
  );
  const { data: mataKuliah = [] } = result;
  const totalCount = result.total;
  const totalPages = Math.max(1, Math.ceil(totalCount / limit));
  const isLoadingMataKuliah = result.isLoading;
  const { isFetching, refetch } = result;

  const handlePrev = () => setPage((prev) => Math.max(prev - 1, 1));
  const handleNext = () => setPage((prev) => Math.min(prev + 1, totalPages));
  usePageClamp(page, totalPages, setPage);
  const storeMutation = useStoreMataKuliah();
  const updateMutation = useUpdateMataKuliah();
  const deleteMutation = useDeleteMataKuliah();

  // refetch: ambil ulang data dari server secara manual
  const handleRefresh = () => refetch();

  const openAddModal = () => {
    setSelectedMk(null);
    setModalOpen(true);
  };

  const openEditModal = (mk) => {
    setSelectedMk(mk);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedMk(null);
  };

  // Mengembalikan pesan error (untuk field Kode) atau null kalau sukses
  const handleSubmit = async (data) => {
    if (selectedMk) {
      const saved = await confirmUpdate(async () => {
        await updateMutation.mutateAsync({ id: selectedMk.id, data });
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

  // Pengecekan "masih dipakai kelas" ada di hook useDeleteMataKuliah
  const handleDelete = (mk) => {
    confirmDelete(async () => {
      await deleteMutation.mutateAsync(mk);
      toastSuccess(`Mata kuliah ${mk.nama} berhasil dihapus`);
    });
  };

  return (
    <>
      <Card>
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-6">
          <Heading as="h2" className="mb-1 text-left">Daftar Mata Kuliah</Heading>

          <div className="flex gap-2">

            {canRead && (

              <Button variant="secondary" onClick={handleRefresh} disabled={isFetching}>

                {isFetching ? "Memuat..." : "↻ Muat Ulang"}

              </Button>

            )}

            {can("matakuliah.create") && <Button onClick={openAddModal}>+ Tambah Mata Kuliah</Button>}

          </div>
        </div>

        {canRead ? (
          <>
            <TableControls
              search={search}
              setSearch={setSearch}
              searchPlaceholder="Cari kode/nama mata kuliah..."
              sortBy={sortBy}
              setSortBy={setSortBy}
              sortOptions={SORT_OPTIONS}
              sortOrder={sortOrder}
              setSortOrder={setSortOrder}
              limit={limit}
              setLimit={setLimit}
              setPage={setPage}
            />
            <MataKuliahTable
              mataKuliah={mataKuliah}
              isLoading={isLoadingMataKuliah}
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

      <MataKuliahModal
        isModalOpen={isModalOpen}
        onClose={closeModal}
        onSubmit={handleSubmit}
        selectedMataKuliah={selectedMk}
      />
    </>
  );
};

export default MataKuliah;
