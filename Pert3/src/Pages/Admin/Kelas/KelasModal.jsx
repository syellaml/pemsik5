import { useState, useEffect } from "react";
import Input from "@/Pages/Admin/Components/Input";
import Label from "@/Pages/Admin/Components/Label";
import Button from "@/Pages/Admin/Components/Button";

const emptyForm = { kode: "", nama: "", kapasitas: "" };

const KelasModal = ({ isModalOpen, onClose, onSubmit, selectedKelas }) => {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const isEdit = Boolean(selectedKelas);

  useEffect(() => {
    if (selectedKelas) {
      setForm({
        kode: selectedKelas.kode,
        nama: selectedKelas.nama,
        kapasitas: String(selectedKelas.kapasitas),
      });
    } else {
      setForm(emptyForm);
    }
    setErrors({});
  }, [selectedKelas, isModalOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const e = {};
    const kapasitas = Number(form.kapasitas);

    if (!form.kode.trim()) e.kode = "Kode wajib diisi";
    if (!form.nama.trim()) e.nama = "Nama wajib diisi";
    else if (form.nama.trim().length < 3) e.nama = "Nama minimal 3 karakter";

    if (!form.kapasitas) e.kapasitas = "Kapasitas wajib diisi";
    else if (!Number.isInteger(kapasitas) || kapasitas < 1 || kapasitas > 200)
      e.kapasitas = "Kapasitas harus angka 1 sampai 200";

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const success = await onSubmit({
      kode: form.kode.trim(),
      nama: form.nama.trim(),
      kapasitas: Number(form.kapasitas),
    });
    if (success !== false) onClose();
  };

  if (!isModalOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-[rgba(0,0,0,0.3)] z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-md">
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-lg font-semibold">
            {isEdit ? "Edit Kelas" : "Tambah Kelas"}
          </h2>
          <button type="button" onClick={onClose}
            className="text-gray-600 hover:text-red-500 text-xl">
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="p-4 space-y-4">
          <div>
            <Label htmlFor="kode">Kode Kelas</Label>
            <Input type="text" name="kode" value={form.kode}
              onChange={handleChange} readOnly={isEdit} placeholder="Contoh: A11.4301" />
            {errors.kode && <p className="text-red-500 text-xs mt-1">{errors.kode}</p>}
          </div>
          <div>
            <Label htmlFor="nama">Nama Kelas</Label>
            <Input type="text" name="nama" value={form.nama}
              onChange={handleChange} placeholder="Masukkan Nama Kelas" />
            {errors.nama && <p className="text-red-500 text-xs mt-1">{errors.nama}</p>}
          </div>
          <div>
            <Label htmlFor="kapasitas">Kapasitas</Label>
            <Input type="number" name="kapasitas" value={form.kapasitas}
              onChange={handleChange} placeholder="Jumlah mahasiswa" />
            {errors.kapasitas && <p className="text-red-500 text-xs mt-1">{errors.kapasitas}</p>}
          </div>
          <div className="flex justify-end space-x-2">
            <Button type="button" onClick={onClose}>Batal</Button>
            <Button type="submit">Simpan</Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default KelasModal;