import { useState, useEffect } from "react";
import Input from "@/Pages/Admin/Components/Input";
import Label from "@/Pages/Admin/Components/Label";
import Button from "@/Pages/Admin/Components/Button";

const emptyForm = { kode: "", nama: "", sks: "" };

const MatakuliahModal = ({ isModalOpen, onClose, onSubmit, selectedMatakuliah }) => {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const isEdit = Boolean(selectedMatakuliah);

  useEffect(() => {
    if (selectedMatakuliah) {
      setForm({
        kode: selectedMatakuliah.kode,
        nama: selectedMatakuliah.nama,
        sks: String(selectedMatakuliah.sks),
      });
    } else {
      setForm(emptyForm);
    }
    setErrors({});
  }, [selectedMatakuliah, isModalOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const e = {};
    const kode = form.kode.trim();
    const nama = form.nama.trim();
    const sks = Number(form.sks);

    if (!kode) e.kode = "Kode wajib diisi";
    else if (kode.length < 3) e.kode = "Kode minimal 3 karakter";

    if (!nama) e.nama = "Nama wajib diisi";
    else if (nama.length < 3) e.nama = "Nama minimal 3 karakter";

    if (!form.sks) e.sks = "SKS wajib diisi";
    else if (!Number.isInteger(sks) || sks < 1 || sks > 6)
      e.sks = "SKS harus angka 1 sampai 6";

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const success = await onSubmit({
      kode: form.kode.trim().toUpperCase(),
      nama: form.nama.trim(),
      sks: Number(form.sks), // simpan sebagai angka
    });
    if (success !== false) onClose();
  };

  if (!isModalOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-[rgba(0,0,0,0.3)] z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-md">
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-lg font-semibold">
            {isEdit ? "Edit Mata Kuliah" : "Tambah Mata Kuliah"}
          </h2>
          <button type="button" onClick={onClose}
            className="text-gray-600 hover:text-red-500 text-xl">
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="p-4 space-y-4">
          <div>
            <Label htmlFor="kode">Kode</Label>
            <Input type="text" name="kode" value={form.kode}
              onChange={handleChange} readOnly={isEdit} placeholder="Contoh: TIF101" />
            {errors.kode && <p className="text-red-500 text-xs mt-1">{errors.kode}</p>}
          </div>
          <div>
            <Label htmlFor="nama">Nama Mata Kuliah</Label>
            <Input type="text" name="nama" value={form.nama}
              onChange={handleChange} placeholder="Masukkan Nama" />
            {errors.nama && <p className="text-red-500 text-xs mt-1">{errors.nama}</p>}
          </div>
          <div>
            <Label htmlFor="sks">SKS</Label>
            <Input type="number" name="sks" value={form.sks}
              onChange={handleChange} placeholder="1 - 6" />
            {errors.sks && <p className="text-red-500 text-xs mt-1">{errors.sks}</p>}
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

export default MatakuliahModal;