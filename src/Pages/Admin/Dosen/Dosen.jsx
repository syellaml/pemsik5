import { useState } from "react";

import Card from "@/Pages/Admin/Components/Card";
import Heading from "@/Pages/Admin/Components/Heading";
import Button from "@/Pages/Admin/Components/Button";

import DosenTable from "./DosenTable";
import DosenModal from "./DosenModal";

import {
  useDosen,
  useStoreDosen,
  useUpdateDosen,
  useDeleteDosen,
} from "@/Utils/Hooks/useDosen";
import { useAuthStateContext } from "@/Utils/Contexts/AuthContext";
import { confirmDelete, confirmUpdate } from "@/Utils/Helpers/SwalHelpers";
import { toastSuccess, toastError } from "@/Utils/Helpers/ToastHelpers";
import { getErrorMessage } from "@/Utils/Helpers/ErrorHelpers";

const Dosen = () => {
  const { can } = useAuthStateContext();

  const [selectedDosen, setSelectedDosen] = useState(null);
  const [isModalOpen, setModalOpen] = useState(false);

  const canRead = can("dosen.read");
  const { data: dosen = [], isLoading, isFetching, refetch } = useDosen({ enabled: canRead });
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
          <DosenTable
            dosen={dosen}
            loading={isLoading}
            openEditModal={openEditModal}
            onDelete={handleDelete}
          />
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
