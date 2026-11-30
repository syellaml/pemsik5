import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Card from "@/Pages/Admin/Components/Card";
import Heading from "@/Pages/Admin/Components/Heading";
import Button from "@/Pages/Admin/Components/Button";
import TableToolbar from "@/Pages/Admin/Components/TableToolbar";
import Pagination from "@/Pages/Admin/Components/Pagination";
import MahasiswaTable from "@/Pages/Admin/Mahasiswa/MahasiswaTable";
import MahasiswaModal from "@/Pages/Admin/Mahasiswa/MahasiswaModal";
import {
  useMahasiswa,
  useStoreMahasiswa,
  useUpdateMahasiswa,
  useDeleteMahasiswa,
} from "@/Utils/Hooks/useMahasiswa";
import { useRencanaStudi } from "@/Utils/Hooks/useRencanaStudi";
import { useMatakuliah } from "@/Utils/Hooks/useMataKuliah";
import { useKelas } from "@/Utils/Hooks/useKelas";
import { useTableQuery } from "@/Utils/Hooks/useTableQuery";
import { getAllMahasiswa } from "@/Utils/Apis/MahasiswaApi";
import { toastError } from "@/Utils/Helpers/ToastHelpers";
import { confirmUpdate, confirmDelete } from "@/Utils/Helpers/SwalHelpers";

const sortOptions = [
  { value: "nama", label: "Nama" },
  { value: "nim", label: "NIM" },
];

const Mahasiswa = () => {
  const navigate = useNavigate();
  const [selectedMahasiswa, setSelectedMahasiswa] = useState(null);
  const [isModalOpen, setModalOpen] = useState(false);

  const table = useTableQuery({ defaultSortBy: "nama" });

  const {
    data: result = { data: [], total: 0 },
    isLoading,
    isError,
    isPlaceholderData,
  } = useMahasiswa(table.query);
  const { data: kelas = [] } = useKelas();
  const { data: rencana = [] } = useRencanaStudi();
  const { data: mkRes } = useMatakuliah();
  const matakuliah = mkRes?.data ?? [];

  const { mutate: store } = useStoreMahasiswa();
  const { mutate: update } = useUpdateMahasiswa();
  const { mutate: remove } = useDeleteMahasiswa();

  const mahasiswa = result.data;
  const totalPages = Math.ceil(result.total / table.limit);

  const getTotalSks = (mhsId) =>
    rencana
      .filter((k) => k.mahasiswa_ids.some((id) => String(id) === String(mhsId)))
      .reduce(
        (sum, k) => sum + (matakuliah.find((m) => String(m.id) === String(k.mata_kuliah_id))?.sks || 0),
        0
      );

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

  const handleSubmit = async (formData) => {
    if (selectedMahasiswa) {
      confirmUpdate(() => {
        update(
          { id: selectedMahasiswa.id, data: formData },
          { onSuccess: closeModal }
        );
      });
      return false;
    }

    // cek duplikat ke server, bukan ke data halaman aktif
    try {
      const res = await getAllMahasiswa({ nim: formData.nim });
      if (res.data.length > 0) {
        toastError("NIM sudah terdaftar!");
        return false;
      }
    } catch (err) {
      toastError("Gagal memeriksa NIM");
      return false;
    }

    store(formData, { onSuccess: closeModal });
    return false;
  };

  const handleDelete = (id) => {
    confirmDelete(() => remove(id));
  };

  return (
    <>
      <Card>
        <div className="flex justify-between items-center mb-4">
          <Heading as="h2" className="mb-0 text-left">Daftar Mahasiswa</Heading>
          <Button onClick={openAddModal}>+ Tambah Mahasiswa</Button>
        </div>

        <TableToolbar
          {...table.toolbarProps}
          sortOptions={sortOptions}
          searchPlaceholder="Cari nama/NIM..."
        />

        {isError ? (
          <p className="text-center text-red-500">Gagal memuat data mahasiswa</p>
        ) : (
          <div className={isPlaceholderData ? "opacity-50 transition-opacity" : ""}>
            <MahasiswaTable
              mahasiswa={mahasiswa}
              kelas={kelas}
              isLoading={isLoading}
              getTotalSks={getTotalSks}
              openEditModal={openEditModal}
              onDelete={handleDelete}
              onDetail={(id) => navigate(`/admin/mahasiswa/${id}`)}
            />
          </div>
        )}

        <Pagination
          page={table.page}
          totalPages={totalPages}
          totalCount={result.total}
          onPageChange={table.setPage}
        />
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