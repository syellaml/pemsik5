import { useState } from "react";
import Card from "@/Pages/Admin/Components/Card";
import Heading from "@/Pages/Admin/Components/Heading";
import Button from "@/Pages/Admin/Components/Button";
import TableToolbar from "@/Pages/Admin/Components/TableToolbar";
import Pagination from "@/Pages/Admin/Components/Pagination";
import MatakuliahTable from "@/Pages/Admin/Matakuliah/MatakuliahTable";
import MatakuliahModal from "@/Pages/Admin/Matakuliah/MatakuliahModal";
import {
    useMatakuliah,
    useStoreMatakuliah,
    useUpdateMatakuliah,
    useDeleteMatakuliah,
} from "@/Utils/Hooks/useMataKuliah";
import { useTableQuery } from "@/Utils/Hooks/useTableQuery";
import { getAllMatakuliah } from "@/Utils/Apis/MatakuliahApi";
import { toastError } from "@/Utils/Helpers/ToastHelpers";
import { confirmUpdate, confirmDelete } from "@/Utils/Helpers/SwalHelpers";

const sortOptions = [
    { value: "nama", label: "Nama" },
    { value: "kode", label: "Kode" },
    { value: "sks", label: "SKS" },
];

const Matakuliah = () => {
    const [selected, setSelected] = useState(null);
    const [isModalOpen, setModalOpen] = useState(false);

    const table = useTableQuery({ defaultSortBy: "nama" });

    const {
        data: result = { data: [], total: 0 },
        isLoading,
        isError,
        isPlaceholderData,
    } = useMatakuliah(table.query);

    const { mutate: store } = useStoreMatakuliah();
    const { mutate: update } = useUpdateMatakuliah();
    const { mutate: remove } = useDeleteMatakuliah();

    const matakuliah = Array.isArray(result)
        ? result
        : result?.data ?? [];

    const totalCount = Array.isArray(result)
        ? result.length
        : result?.total ?? 0;

    const totalPages = Math.ceil(totalCount / table.limit);

    const openAddModal = () => {
        setSelected(null);
        setModalOpen(true);
    };

    const openEditModal = (item) => {
        setSelected(item);
        setModalOpen(true);
    };

    const closeModal = () => {
        setModalOpen(false);
        setSelected(null);
    };

    const handleSubmit = async (formData) => {
        if (selected) {
            confirmUpdate(() => {
                update({ id: selected.id, data: formData }, { onSuccess: closeModal });
            });
            return false;
        }

        try {
            const res = await getAllMatakuliah({ kode: formData.kode });
            if (res.data.length > 0) {
                toastError("Kode mata kuliah sudah terdaftar!");
                return false;
            }
        } catch (err) {
            toastError("Gagal memeriksa kode mata kuliah");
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
                    <Heading as="h2" className="mb-0 text-left">Daftar Mata Kuliah</Heading>
                    <Button onClick={openAddModal}>+ Tambah Mata Kuliah</Button>
                </div>

                <TableToolbar
                    {...table.toolbarProps}
                    sortOptions={sortOptions}
                    searchPlaceholder="Cari kode/nama mata kuliah..."
                />

                {isError ? (
                    <p className="text-center text-red-500">Gagal memuat data mata kuliah</p>
                ) : (
                    <div className={isPlaceholderData ? "opacity-50 transition-opacity" : ""}>
                        <MatakuliahTable
                            matakuliah={matakuliah}
                            isLoading={isLoading}
                            openEditModal={openEditModal}
                            onDelete={handleDelete}
                        />
                    </div>
                )}

                <Pagination
                    page={table.page}
                    totalPages={totalPages}
                    totalCount={totalCount}
                    onPageChange={table.setPage}
                />
            </Card>

            <MatakuliahModal
                isModalOpen={isModalOpen}
                onClose={closeModal}
                onSubmit={handleSubmit}
                selectedMatakuliah={selected}
            />
        </>
    );
};

export default Matakuliah;