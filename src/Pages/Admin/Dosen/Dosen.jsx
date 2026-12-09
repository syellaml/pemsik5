import { useState, useEffect } from "react";

import Card from "@/Pages/Admin/Components/Card";
import Heading from "@/Pages/Admin/Components/Heading";
import Button from "@/Pages/Admin/Components/Button";

import DosenTable from "./DosenTable";
import DosenModal from "./DosenModal";

import {
  getAllDosen,
  findDosenByNidn,
  storeDosen,
  updateDosen,
  deleteDosen,
} from "@/Utils/Apis/DosenApi";
import { getMataKuliahByDosen } from "@/Utils/Apis/MataKuliahApi";
import { useAuthStateContext } from "@/Utils/Contexts/AuthContext";
import { confirmDelete, confirmUpdate } from "@/Utils/Helpers/SwalHelpers";
import { toastSuccess, toastError } from "@/Utils/Helpers/ToastHelpers";
import { getErrorMessage } from "@/Utils/Helpers/ErrorHelpers";

const Dosen = () => {
  const { can } = useAuthStateContext();

  const [dosen, setDosen] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDosen, setSelectedDosen] = useState(null);
  const [isModalOpen, setModalOpen] = useState(false);

  const fetchDosen = async () => {
    setLoading(true);
    try {
      const res = await getAllDosen();
      setDosen(res.data);
    } catch (err) {
      toastError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  // Ambil data hanya kalau user punya izin membaca
  useEffect(() => {
    if (can("dosen.read")) fetchDosen();
    else setLoading(false);
  }, []);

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
        await updateDosen(selectedDosen.id, data);
      });

      if (saved) {
        toastSuccess("Data berhasil diperbarui");
        closeModal();
        await fetchDosen();
      }
      return null;
    }

    try {
      const duplicate = await findDosenByNidn(data.nidn);
      if (duplicate.data.length > 0) {
        toastError("Gagal menambahkan data: NIDN sudah terdaftar!");
        return "NIDN sudah terdaftar!";
      }

      await storeDosen(data);
      toastSuccess("Data berhasil ditambahkan");
      closeModal();
      await fetchDosen();
    } catch (err) {
      toastError(getErrorMessage(err));
    }
    return null;
  };

  const handleDelete = async (dsn) => {
    // Dosen yang masih mengampu mata kuliah tidak boleh dihapus
    try {
      const res = await getMataKuliahByDosen(dsn.id);
      if (res.data.length > 0) {
        toastError(`${dsn.nama} masih mengampu ${res.data.length} mata kuliah. Ganti pengampunya dulu.`);
        return;
      }
    } catch (err) {
      toastError(getErrorMessage(err));
      return;
    }

    confirmDelete(async () => {
      await deleteDosen(dsn.id);
      toastSuccess(`Data ${dsn.nama} berhasil dihapus`);
      await fetchDosen();
    });
  };

  return (
    <>
      <Card>
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-6">
          <Heading as="h2" className="mb-1 text-left">Daftar Dosen</Heading>

          {can("dosen.create") && (
            <Button onClick={openAddModal}>+ Tambah Dosen</Button>
          )}
        </div>

        {can("dosen.read") ? (
          <DosenTable
            dosen={dosen}
            loading={loading}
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