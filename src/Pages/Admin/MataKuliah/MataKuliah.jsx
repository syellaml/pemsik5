import { useState, useEffect } from "react";

import Card from "@/Pages/Admin/Components/Card";
import Heading from "@/Pages/Admin/Components/Heading";
import Button from "@/Pages/Admin/Components/Button";

import MataKuliahTable from "./MataKuliahTable";
import MataKuliahModal from "./MataKuliahModal";

import {
  getAllMataKuliah,
  findMataKuliahByKode,
  storeMataKuliah,
  updateMataKuliah,
  deleteMataKuliah,
} from "@/Utils/Apis/MataKuliahApi";
import { getAllDosen } from "@/Utils/Apis/DosenApi";
import { useAuthStateContext } from "@/Utils/Contexts/AuthContext";
import { confirmDelete, confirmUpdate } from "@/Utils/Helpers/SwalHelpers";
import { toastSuccess, toastError } from "@/Utils/Helpers/ToastHelpers";
import { getErrorMessage } from "@/Utils/Helpers/ErrorHelpers";

const MataKuliah = () => {
  const { can } = useAuthStateContext();

  const [mataKuliah, setMataKuliah] = useState([]);
  const [dosen, setDosen] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMk, setSelectedMk] = useState(null);
  const [isModalOpen, setModalOpen] = useState(false);

  // Ambil mata kuliah + dosen sekaligus (paralel)
  const fetchData = async () => {
    setLoading(true);
    try {
      const [resMk, resDosen] = await Promise.all([getAllMataKuliah(), getAllDosen()]);
      setMataKuliah(resMk.data);
      setDosen(resDosen.data);
    } catch (err) {
      toastError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  // Ambil data hanya kalau user punya izin membaca
  useEffect(() => {
    if (can("matakuliah.read")) fetchData();
    else setLoading(false);
  }, []);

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
        await updateMataKuliah(selectedMk.id, data);
      });

      if (saved) {
        toastSuccess("Data berhasil diperbarui");
        closeModal();
        await fetchData();
      }
      return null;
    }

    try {
      const duplicate = await findMataKuliahByKode(data.kode);
      if (duplicate.data.length > 0) {
        toastError("Gagal menambahkan data: Kode sudah terdaftar!");
        return "Kode mata kuliah sudah terdaftar!";
      }

      await storeMataKuliah(data);
      toastSuccess("Data berhasil ditambahkan");
      closeModal();
      await fetchData();
    } catch (err) {
      toastError(getErrorMessage(err));
    }
    return null;
  };

  const handleDelete = (mk) => {
    confirmDelete(async () => {
      await deleteMataKuliah(mk.id);
      toastSuccess(`Mata kuliah ${mk.nama} berhasil dihapus`);
      await fetchData();
    });
  };

  return (
    <>
      <Card>
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-6">
          <Heading as="h2" className="mb-1 text-left">Daftar Mata Kuliah</Heading>

          {can("matakuliah.create") && (
            <Button onClick={openAddModal}>+ Tambah Mata Kuliah</Button>
          )}
        </div>

        {can("matakuliah.read") ? (
          <MataKuliahTable
            mataKuliah={mataKuliah}
            dosen={dosen}
            loading={loading}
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
        dosen={dosen}
      />
    </>
  );
};

export default MataKuliah;