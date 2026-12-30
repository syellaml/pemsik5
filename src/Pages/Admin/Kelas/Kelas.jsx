import { useState } from "react";

import Card from "@/Pages/Admin/Components/Card";
import Heading from "@/Pages/Admin/Components/Heading";
import TableControls from "@/Pages/Admin/Components/TableControls";
import Pagination from "@/Pages/Admin/Components/Pagination";
import Button from "@/Pages/Admin/Components/Button";

import KelasTable from "./KelasTable";
import KelasModal from "./KelasModal";

import {
  useKelasPaginated,
  useStoreKelas,
  useUpdateKelas,
  useDeleteKelas,
} from "@/Utils/Hooks/useKelas";
import { useMataKuliah } from "@/Utils/Hooks/useMataKuliah";
import { useDosen } from "@/Utils/Hooks/useDosen";
import { useAuthStateContext } from "@/Utils/Contexts/AuthContext";
import { useDebounce } from "@/Utils/Hooks/useDebounce";
import { usePageClamp } from "@/Utils/Hooks/usePageClamp";
import { confirmDelete, confirmUpdate } from "@/Utils/Helpers/SwalHelpers";
import { toastSuccess, toastError } from "@/Utils/Helpers/ToastHelpers";
import { getErrorMessage } from "@/Utils/Helpers/ErrorHelpers";

const SORT_OPTIONS = [
  { value: "kode", label: "Kelompok" },
  { value: "hari", label: "Hari" },
  { value: "jam", label: "Jam" },
  { value: "ruang", label: "Ruang" },
];

const Kelas = () => {
  const { can } = useAuthStateContext();

  const [selectedKelas, setSelectedKelas] = useState(null);
  const [isModalOpen, setModalOpen] = useState(false);

  // Kelas menampilkan mata kuliah & dosen -> ikut memakai cache hook lain
  const canRead = can("kelas.read");
  // State pagination, search, dan sort (seperti contoh materi)
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("kode");
  const [sortOrder, setSortOrder] = useState("asc");
  const debouncedSearch = useDebounce(search, 400); // request dikirim setelah berhenti mengetik

  const result = useKelasPaginated(
    { page, limit, search: debouncedSearch.trim(), sortBy, sortOrder },
    { enabled: canRead }
  );
  const { data: kelas = [] } = result;
  const totalCount = result.total;
  const totalPages = Math.max(1, Math.ceil(totalCount / limit));
  const isLoadingKelas = result.isLoading;
  const { isFetching: fetchingKelas, refetch: refetchKelas } = result;

  const handlePrev = () => setPage((prev) => Math.max(prev - 1, 1));
  const handleNext = () => setPage((prev) => Math.min(prev + 1, totalPages));
  usePageClamp(page, totalPages, setPage);
  const { data: mataKuliah = [], isLoading: loadingMk, refetch: refetchMk } = useMataKuliah({
    enabled: canRead,
  });
  const { data: dosen = [], isLoading: loadingDosen, refetch: refetchDosen } = useDosen({
    enabled: canRead,
  });
  const storeMutation = useStoreKelas();
  const updateMutation = useUpdateKelas();
  const deleteMutation = useDeleteKelas();

  // refetch: ambil ulang data dari server secara manual
  const handleRefresh = () => Promise.all([refetchKelas(), refetchMk(), refetchDosen()]);

  const openAddModal = () => {
    setSelectedKelas(null);
    setModalOpen(true);
  };

  const openEditModal = (kls) => {
    setSelectedKelas(kls);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedKelas(null);
  };

  // Mengembalikan pesan error (untuk field Kode) atau null kalau sukses
  const handleSubmit = async (data) => {
    if (selectedKelas) {
      const saved = await confirmUpdate(async () => {
        await updateMutation.mutateAsync({ id: selectedKelas.id, data });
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

  const handleDelete = (kls) => {
    confirmDelete(async () => {
      await deleteMutation.mutateAsync(kls.id);
      toastSuccess(`Kelas ${kls.kode} berhasil dihapus`);
    });
  };

  return (
    <>
      <Card>
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-6">
          <Heading as="h2" className="mb-1 text-left">Daftar Kelas</Heading>

          <div className="flex gap-2">

            {canRead && (

              <Button variant="secondary" onClick={handleRefresh} disabled={fetchingKelas}>

                {fetchingKelas ? "Memuat..." : "↻ Muat Ulang"}

              </Button>

            )}

            {can("kelas.create") && <Button onClick={openAddModal}>+ Tambah Kelas</Button>}

          </div>
        </div>

        {canRead ? (
          <>
            <TableControls
              search={search}
              setSearch={setSearch}
              searchPlaceholder="Cari kelompok/hari/ruang..."
              sortBy={sortBy}
              setSortBy={setSortBy}
              sortOptions={SORT_OPTIONS}
              sortOrder={sortOrder}
              setSortOrder={setSortOrder}
              limit={limit}
              setLimit={setLimit}
              setPage={setPage}
            />
            <KelasTable
              kelas={kelas}
              mataKuliah={mataKuliah}
              dosen={dosen}
              isLoading={isLoadingKelas || loadingMk || loadingDosen}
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

      <KelasModal
        isModalOpen={isModalOpen}
        onClose={closeModal}
        onSubmit={handleSubmit}
        selectedKelas={selectedKelas}
        mataKuliah={mataKuliah}
        dosen={dosen}
      />
    </>
  );
};

export default Kelas;
