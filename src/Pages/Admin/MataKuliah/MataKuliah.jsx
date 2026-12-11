import { useState } from "react";

import Card from "@/Pages/Admin/Components/Card";
import Heading from "@/Pages/Admin/Components/Heading";
import Button from "@/Pages/Admin/Components/Button";

import MataKuliahTable from "./MataKuliahTable";
import MataKuliahModal from "./MataKuliahModal";

import {
  useMataKuliah,
  useStoreMataKuliah,
  useUpdateMataKuliah,
  useDeleteMataKuliah,
} from "@/Utils/Hooks/useMataKuliah";
import { useAuthStateContext } from "@/Utils/Contexts/AuthContext";
import { confirmDelete, confirmUpdate } from "@/Utils/Helpers/SwalHelpers";
import { toastSuccess, toastError } from "@/Utils/Helpers/ToastHelpers";
import { getErrorMessage } from "@/Utils/Helpers/ErrorHelpers";

const MataKuliah = () => {
  const { can } = useAuthStateContext();

  const [selectedMk, setSelectedMk] = useState(null);
  const [isModalOpen, setModalOpen] = useState(false);

  const canRead = can("matakuliah.read");
  const { data: mataKuliah = [], isLoading, isFetching, refetch } = useMataKuliah({
    enabled: canRead,
  });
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
          <MataKuliahTable
            mataKuliah={mataKuliah}
            loading={isLoading}
            openEditModal={openEditModal}
            onDelete={handleDelete}
          />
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
