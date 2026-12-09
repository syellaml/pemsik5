import { useState, useEffect } from "react";

import Card from "@/Pages/Admin/Components/Card";
import Heading from "@/Pages/Admin/Components/Heading";
import Button from "@/Pages/Admin/Components/Button";

import MahasiswaTable from "./MahasiswaTable";
import MahasiswaModal from "./MahasiswaModal";

import {
  getAllMahasiswa,
  findMahasiswaByNim,
  storeMahasiswa,
  updateMahasiswa,
  deleteMahasiswa,
} from "@/Utils/Apis/MahasiswaApi";
import { useAuthStateContext } from "@/Utils/Contexts/AuthContext";
import { confirmDelete, confirmUpdate } from "@/Utils/Helpers/SwalHelpers";
import { toastSuccess, toastError } from "@/Utils/Helpers/ToastHelpers";
import { getErrorMessage } from "@/Utils/Helpers/ErrorHelpers";

const Mahasiswa = () => {
  const { can } = useAuthStateContext();

  const [mahasiswa, setMahasiswa] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMahasiswa, setSelectedMahasiswa] = useState(null);
  const [isModalOpen, setModalOpen] = useState(false);

  const fetchMahasiswa = async () => {
    setLoading(true);
    try {
      const res = await getAllMahasiswa();
      setMahasiswa(res.data);
    } catch (err) {
      toastError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  // Ambil data hanya kalau user punya izin membaca
  useEffect(() => {
    if (can("mahasiswa.read")) fetchMahasiswa();
    else setLoading(false);
  }, []);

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

  // Mengembalikan pesan error (untuk field NIM) atau null kalau sukses
  const handleSubmit = async (data) => {
    if (selectedMahasiswa) {
      const saved = await confirmUpdate(async () => {
        await updateMahasiswa(selectedMahasiswa.id, data);
      });

      if (saved) {
        toastSuccess("Data berhasil diperbarui");
        closeModal();
        await fetchMahasiswa();
      }
      return null;
    }

    try {
      const duplicate = await findMahasiswaByNim(data.nim);
      if (duplicate.data.length > 0) {
        toastError("Gagal menambahkan data: NIM sudah terdaftar!");
        return "NIM sudah terdaftar!";
      }

      await storeMahasiswa(data);
      toastSuccess("Data berhasil ditambahkan");
      closeModal();
      await fetchMahasiswa();
    } catch (err) {
      toastError(getErrorMessage(err));
    }
    return null;
  };

  const handleDelete = (mhs) => {
    confirmDelete(async () => {
      await deleteMahasiswa(mhs.id);
      toastSuccess(`Data ${mhs.nama} berhasil dihapus`);
      await fetchMahasiswa();
    });
  };

  return (
    <>
      <Card>
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-6">
          <Heading as="h2" className="mb-1 text-left">Daftar Mahasiswa</Heading>

          {can("mahasiswa.create") && (
            <Button onClick={openAddModal}>+ Tambah Mahasiswa</Button>
          )}
        </div>

        {can("mahasiswa.read") ? (
          <MahasiswaTable
            mahasiswa={mahasiswa}
            loading={loading}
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
      />
    </>
  );
};

export default Mahasiswa;