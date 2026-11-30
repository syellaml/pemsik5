import { useState } from "react";
import Card from "@/Pages/Admin/Components/Card";
import Heading from "@/Pages/Admin/Components/Heading";
import Button from "@/Pages/Admin/Components/Button";
import TableToolbar from "@/Pages/Admin/Components/TableToolbar";
import Pagination from "@/Pages/Admin/Components/Pagination";
import KelasTable from "@/Pages/Admin/Kelas/KelasTable";
import KelasModal from "@/Pages/Admin/Kelas/KelasModal";
import {
  useKelasList,
  useStoreKelas,
  useUpdateKelas,
  useDeleteKelas,
} from "@/Utils/Hooks/useKelas";
import { useTableQuery } from "@/Utils/Hooks/useTableQuery";
import { getAllKelas } from "@/Utils/Apis/KelasApi";
import { toastError } from "@/Utils/Helpers/ToastHelpers";
import { confirmUpdate, confirmDelete } from "@/Utils/Helpers/SwalHelpers";

const sortOptions = [
  { value: "nama", label: "Nama" },
  { value: "kode", label: "Kode" },
  { value: "kapasitas", label: "Kapasitas" },
];

const Kelas = () => {
  const [selectedKelas, setSelectedKelas] = useState(null);
  const [isModalOpen, setModalOpen] = useState(false);

  const table = useTableQuery({ defaultSortBy: "nama" });

  const {
    data: result = { data: [], total: 0 },
    isLoading,
    isError,
    isPlaceholderData,
  } = useKelasList(table.query);

  const { mutate: store } = useStoreKelas();
  const { mutate: update } = useUpdateKelas();
  const { mutate: remove } = useDeleteKelas();

  const kelas = result.data;
  const totalPages = Math.ceil(result.total / table.limit);

  const openAddModal = () => {
    setSelectedKelas(null);
    setModalOpen(true);
  };

  const openEditModal = (item) => {
    setSelectedKelas(item);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedKelas(null);
  };

  const handleSubmit = async (formData) => {
    if (selectedKelas) {
      confirmUpdate(() => {
        update({ id: selectedKelas.id, data: formData }, { onSuccess: closeModal });
      });
      return false;
    }

    try {
      const res = await getAllKelas({ kode: formData.kode });
      if (res.data.length > 0) {
        toastError("Kode kelas sudah terdaftar!");
        return false;
      }
    } catch (err) {
      toastError("Gagal memeriksa kode kelas");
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
          <Heading as="h2" className="mb-0 text-left">Daftar Kelas</Heading>
          <Button onClick={openAddModal}>+ Tambah Kelas</Button>
        </div>

        <TableToolbar
          {...table.toolbarProps}
          sortOptions={sortOptions}
          searchPlaceholder="Cari kode/nama kelas..."
        />

        {isError ? (
          <p className="text-center text-red-500">Gagal memuat data kelas</p>
        ) : (
          <div className={isPlaceholderData ? "opacity-50 transition-opacity" : ""}>
            <KelasTable
              kelas={kelas}
              isLoading={isLoading}
              openEditModal={openEditModal}
              onDelete={handleDelete}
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

      <KelasModal
        isModalOpen={isModalOpen}
        onClose={closeModal}
        onSubmit={handleSubmit}
        selectedKelas={selectedKelas}
      />
    </>
  );
};

export default Kelas;