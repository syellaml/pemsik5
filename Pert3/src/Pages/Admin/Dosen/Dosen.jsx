import { useState } from "react";
import Card from "@/Pages/Admin/Components/Card";
import Heading from "@/Pages/Admin/Components/Heading";
import Button from "@/Pages/Admin/Components/Button";
import TableToolbar from "@/Pages/Admin/Components/TableToolbar";
import Pagination from "@/Pages/Admin/Components/Pagination";
import DosenTable from "@/Pages/Admin/Dosen/DosenTable";
import DosenModal from "@/Pages/Admin/Dosen/DosenModal";
import {
  useDosen,
  useStoreDosen,
  useUpdateDosen,
  useDeleteDosen,
} from "@/Utils/Hooks/useDosen";
import { useTableQuery } from "@/Utils/Hooks/useTableQuery";
import { getAllDosen } from "@/Utils/Apis/DosenApi";
import { toastError } from "@/Utils/Helpers/ToastHelpers";
import { confirmUpdate, confirmDelete } from "@/Utils/Helpers/SwalHelpers";

const sortOptions = [
  { value: "nama", label: "Nama" },
  { value: "nidn", label: "NIDN" },
  { value: "email", label: "Email" },
];

const Dosen = () => {
  const [selectedDosen, setSelectedDosen] = useState(null);
  const [isModalOpen, setModalOpen] = useState(false);

  const table = useTableQuery({ defaultSortBy: "nama" });

  const {
    data: result = { data: [], total: 0 },
    isLoading,
    isError,
    isPlaceholderData,
  } = useDosen(table.query);

  const { mutate: store } = useStoreDosen();
  const { mutate: update } = useUpdateDosen();
  const { mutate: remove } = useDeleteDosen();

  const dosen = result.data;
  const totalPages = Math.ceil(result.total / table.limit);

  const openAddModal = () => {
    setSelectedDosen(null);
    setModalOpen(true);
  };

  const openEditModal = (item) => {
    setSelectedDosen(item);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedDosen(null);
  };

  const handleSubmit = async (formData) => {
    if (selectedDosen) {
      confirmUpdate(() => {
        update({ id: selectedDosen.id, data: formData }, { onSuccess: closeModal });
      });
      return false;
    }

    try {
      const res = await getAllDosen({ nidn: formData.nidn });
      if (res.data.length > 0) {
        toastError("NIDN sudah terdaftar!");
        return false;
      }
    } catch (err) {
      toastError("Gagal memeriksa NIDN");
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
          <Heading as="h2" className="mb-0 text-left">Daftar Dosen</Heading>
          <Button onClick={openAddModal}>+ Tambah Dosen</Button>
        </div>

        <TableToolbar
          {...table.toolbarProps}
          sortOptions={sortOptions}
          searchPlaceholder="Cari nama/NIDN/email..."
        />

        {isError ? (
          <p className="text-center text-red-500">Gagal memuat data dosen</p>
        ) : (
          <div className={isPlaceholderData ? "opacity-50 transition-opacity" : ""}>
            <DosenTable
              dosen={dosen}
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