import { useState } from "react";

import Card from "@/Pages/Admin/Components/Card";
import Heading from "@/Pages/Admin/Components/Heading";
import Button from "@/Pages/Admin/Components/Button";

import MahasiswaTable from "./MahasiswaTable";
import MahasiswaModal from "./MahasiswaModal";

import { mahasiswaList } from "@/Data/Dummy";
import { confirmDelete, confirmUpdate } from "@/Utils/Helpers/SwalHelpers";
import { toastSuccess, toastError } from "@/Utils/Helpers/ToastHelpers";

const Mahasiswa = () => {
  const [mahasiswa, setMahasiswa] = useState(mahasiswaList);
  const [selectedMahasiswa, setSelectedMahasiswa] = useState(null);
  const [isModalOpen, setModalOpen] = useState(false);

  const storeMahasiswa = (data) => {
    setMahasiswa((current) => [...current, data]);
  };

  const updateMahasiswa = (nim, data) => {
    setMahasiswa((current) =>
      current.map((mhs) => (mhs.nim === nim ? { ...mhs, ...data } : mhs))
    );
  };

  const deleteMahasiswa = (nim) => {
    setMahasiswa((current) => current.filter((mhs) => mhs.nim !== nim));
  };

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

  const handleSubmit = (data) => {
   
    if (selectedMahasiswa) {
      confirmUpdate(() => {
        const exists = mahasiswa.some((m) => m.nim === selectedMahasiswa.nim);
        if (!exists) {
          toastError("Gagal memperbarui data: mahasiswa tidak ditemukan");
          return;
        }

        updateMahasiswa(selectedMahasiswa.nim, data);
        toastSuccess("Data berhasil diperbarui");
        closeModal();
      });
      return null; 
    }

    if (mahasiswa.some((mhs) => mhs.nim === data.nim)) {
      toastError("Gagal menambahkan data: NIM sudah terdaftar!");
      return "NIM sudah terdaftar!";
    }

    storeMahasiswa(data);
    toastSuccess("Data berhasil ditambahkan");
    closeModal();
    return null;
  };

  const handleDelete = (mhs) => {
    confirmDelete(() => {
      const exists = mahasiswa.some((m) => m.nim === mhs.nim);
      if (!exists) {
        toastError("Gagal menghapus data: mahasiswa tidak ditemukan");
        return;
      }

      deleteMahasiswa(mhs.nim);
      toastSuccess(`Data ${mhs.nama} berhasil dihapus`);
    });
  };

  return (
    <>
      <Card>
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-6">
          <Heading as="h2" className="mb-1 text-left">
            Daftar Mahasiswa
          </Heading>

          <Button onClick={openAddModal}>+ Tambah Mahasiswa</Button>
        </div>

        <MahasiswaTable
          mahasiswa={mahasiswa}
          openEditModal={openEditModal}
          onDelete={handleDelete}
        />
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