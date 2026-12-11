import { useState } from "react";

import Card from "@/Pages/Admin/Components/Card";
import Heading from "@/Pages/Admin/Components/Heading";
import Button from "@/Pages/Admin/Components/Button";

import MahasiswaTable from "./MahasiswaTable";
import MahasiswaModal from "./MahasiswaModal";

import {
  useMahasiswa,
  useStoreMahasiswa,
  useUpdateMahasiswa,
  useDeleteMahasiswa,
} from "@/Utils/Hooks/useMahasiswa";
import { useKelas } from "@/Utils/Hooks/useKelas";
import { useMataKuliah } from "@/Utils/Hooks/useMataKuliah";
import { useAuthStateContext } from "@/Utils/Contexts/AuthContext";
import { confirmDelete, confirmUpdate } from "@/Utils/Helpers/SwalHelpers";
import { toastSuccess, toastError } from "@/Utils/Helpers/ToastHelpers";
import { getErrorMessage } from "@/Utils/Helpers/ErrorHelpers";

const Mahasiswa = () => {
  const { can } = useAuthStateContext();

  const [selectedMahasiswa, setSelectedMahasiswa] = useState(null);
  const [isModalOpen, setModalOpen] = useState(false);

  // Data diambil React Query (cache + loading otomatis), hanya kalau user boleh membaca
  const canRead = can("mahasiswa.read");
  const {
    data: mahasiswa = [],
    isLoading: loadingMhs,
    isFetching: fetchingMhs,
    refetch: refetchMhs,
  } = useMahasiswa({ enabled: canRead });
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
          <MahasiswaTable
            mahasiswa={mahasiswa}
            kelas={kelas}
            mataKuliah={mataKuliah}
            loading={loadingMhs || loadingKelas || loadingMk}
            openEditModal={openEditModal}
            onDelete={handleDelete}
          />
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
