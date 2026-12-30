import { useState } from "react";

import Card from "@/Pages/Admin/Components/Card";
import Heading from "@/Pages/Admin/Components/Heading";
import TableControls from "@/Pages/Admin/Components/TableControls";
import Pagination from "@/Pages/Admin/Components/Pagination";
import Button from "@/Pages/Admin/Components/Button";

import MahasiswaTable from "./MahasiswaTable";
import MahasiswaModal from "./MahasiswaModal";

import {
  useMahasiswaPaginated,
  useStoreMahasiswa,
  useUpdateMahasiswa,
  useDeleteMahasiswa,
} from "@/Utils/Hooks/useMahasiswa";
import { useKelas } from "@/Utils/Hooks/useKelas";
import { useMataKuliah } from "@/Utils/Hooks/useMataKuliah";
import { useAuthStateContext } from "@/Utils/Contexts/AuthContext";
import { useDebounce } from "@/Utils/Hooks/useDebounce";
import { usePageClamp } from "@/Utils/Hooks/usePageClamp";
import { confirmDelete, confirmUpdate } from "@/Utils/Helpers/SwalHelpers";
import { toastSuccess, toastError } from "@/Utils/Helpers/ToastHelpers";
import { getErrorMessage } from "@/Utils/Helpers/ErrorHelpers";

const SORT_OPTIONS = [
  { value: "nama", label: "Nama" },
  { value: "nim", label: "NIM" },
  { value: "kelompok", label: "Kelompok" },
];

const Mahasiswa = () => {
  const { can } = useAuthStateContext();

  const [selectedMahasiswa, setSelectedMahasiswa] = useState(null);
  const [isModalOpen, setModalOpen] = useState(false);

  // Data diambil React Query (cache + loading otomatis), hanya kalau user boleh membaca
  const canRead = can("mahasiswa.read");
  // State pagination, search, dan sort (seperti contoh materi)
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("nama");
  const [sortOrder, setSortOrder] = useState("asc");
  const debouncedSearch = useDebounce(search, 400); // request dikirim setelah berhenti mengetik

  const result = useMahasiswaPaginated(
    { page, limit, search: debouncedSearch.trim(), sortBy, sortOrder },
    { enabled: canRead }
  );
  const { data: mahasiswa = [] } = result;
  const totalCount = result.total;
  const totalPages = Math.max(1, Math.ceil(totalCount / limit));
  const isLoadingMahasiswa = result.isLoading;
  const { isFetching: fetchingMhs, refetch: refetchMhs } = result;

  const handlePrev = () => setPage((prev) => Math.max(prev - 1, 1));
  const handleNext = () => setPage((prev) => Math.min(prev + 1, totalPages));
  usePageClamp(page, totalPages, setPage);
  // Kelas & mata kuliah hanya dibaca di halaman ini (untuk dropdown kelompok dan kolom tabel)
  const { data: kelas = [], isLoading: loadingKelas, refetch: refetchKelas } = useKelas({
    enabled: canRead,
  });
  const { data: mataKuliah = [], isLoading: loadingMk, refetch: refetchMk } = useMataKuliah({
    enabled: canRead,
  });
  const storeMutation = useStoreMahasiswa();
  const updateMutation = useUpdateMahasiswa();
  const deleteMutation = useDeleteMahasiswa();

  // refetch: ambil ulang data dari server secara manual
  const handleRefresh = () => Promise.all([refetchMhs(), refetchKelas(), refetchMk()]);

  const openAddModal = () => {
    setSelectedMahasiswa(null);
    setModalOpen(true);
  };

  const openEditModal = (mhs) => {
    setSelectedMahasiswa(mhs);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedMahasiswa(null);
  };

  // Mengembalikan pesan error (untuk field NIM) atau null kalau sukses.
  // Daftar otomatis diperbarui karena hook sudah meng-invalidate cache.
  const handleSubmit = async (data) => {
    if (selectedMahasiswa) {
      const saved = await confirmUpdate(async () => {
        await updateMutation.mutateAsync({ id: selectedMahasiswa.id, data });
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

  const handleDelete = (mhs) => {
    confirmDelete(async () => {
      await deleteMutation.mutateAsync(mhs.id);
      toastSuccess(`Data ${mhs.nama} berhasil dihapus`);
    });
  };

  return (
    <>
      <Card>
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-6">
          <Heading as="h2" className="mb-1 text-left">Daftar Mahasiswa</Heading>

          <div className="flex gap-2">

            {canRead && (

              <Button variant="secondary" onClick={handleRefresh} disabled={fetchingMhs}>

                {fetchingMhs ? "Memuat..." : "↻ Muat Ulang"}

              </Button>

            )}

            {can("mahasiswa.create") && <Button onClick={openAddModal}>+ Tambah Mahasiswa</Button>}

          </div>
        </div>

        {canRead ? (
          <>
            <TableControls
              search={search}
              setSearch={setSearch}
              searchPlaceholder="Cari nama/NIM/kelompok..."
              sortBy={sortBy}
              setSortBy={setSortBy}
              sortOptions={SORT_OPTIONS}
              sortOrder={sortOrder}
              setSortOrder={setSortOrder}
              limit={limit}
              setLimit={setLimit}
              setPage={setPage}
            />
            <MahasiswaTable
              mahasiswa={mahasiswa}
              kelas={kelas}
              mataKuliah={mataKuliah}
              isLoading={isLoadingMahasiswa || loadingKelas || loadingMk}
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

      <MahasiswaModal
        isModalOpen={isModalOpen}
        onClose={closeModal}
        onSubmit={handleSubmit}
        selectedMahasiswa={selectedMahasiswa}
        kelas={kelas}
      />
    </>
  );
};

export default Mahasiswa;
