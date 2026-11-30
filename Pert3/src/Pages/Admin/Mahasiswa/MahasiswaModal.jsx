import { useState, useEffect } from "react";
import Input from "@/Pages/Admin/Components/Input";
import Label from "@/Pages/Admin/Components/Label";
import Button from "@/Pages/Admin/Components/Button";

const emptyForm = { nim: "", nama: "", kelasId: "", max_sks: "" };

const MahasiswaModal = ({ isModalOpen, onClose, onSubmit, selectedMahasiswa, kelas = [] }) => {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const isEdit = Boolean(selectedMahasiswa);

  useEffect(() => {
    if (selectedMahasiswa) {
      setForm({
        nim: selectedMahasiswa.nim,
        nama: selectedMahasiswa.nama,
        kelasId: selectedMahasiswa.kelasId ? String(selectedMahasiswa.kelasId) : "",
        max_sks: String(selectedMahasiswa.max_sks ?? ""),
      });
    } else {
      setForm(emptyForm);
    }
    setErrors({});
  }, [selectedMahasiswa, isModalOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const e = {};
    const nim = form.nim.trim();
    const nama = form.nama.trim();
    const maxSks = Number(form.max_sks);
    if (!form.max_sks) e.max_sks = "Max SKS wajib diisi";
    else if (!Number.isInteger(maxSks) || maxSks < 1 || maxSks > 24) e.max_sks = "Max SKS harus angka 1 sampai 24";

    if (!nim) e.nim = "NIM wajib diisi";
    else if (nim.length < 5) e.nim = "NIM minimal 5 karakter";

    if (!nama) e.nama = "Nama wajib diisi";
    else if (nama.length < 3) e.nama = "Nama minimal 3 karakter";
    else if (!/^[a-zA-Z\s.'-]+$/.test(nama)) e.nama = "Nama hanya boleh berisi huruf";

    if (!form.kelasId) e.kelasId = "Kelas wajib dipilih";

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const success = await onSubmit({
      nim: form.nim.trim(),
      nama: form.nama.trim(),
      kelasId: Number(form.kelasId),
      max_sks: Number(form.max_sks),
    });
    if (success !== false) onClose();
  };

  if (!isModalOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-[rgba(0,0,0,0.3)] z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-md">
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-lg font-semibold">
            {isEdit ? "Edit Mahasiswa" : "Tambah Mahasiswa"}
          </h2>
          <button type="button" onClick={onClose}
            className="text-gray-600 hover:text-red-500 text-xl">
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="p-4 space-y-4">
          <div>
            <Label htmlFor="nim">NIM</Label>
            <Input type="text" name="nim" value={form.nim}
              onChange={handleChange} readOnly={isEdit} placeholder="Masukkan NIM" />
            {errors.nim && <p className="text-red-500 text-xs mt-1">{errors.nim}</p>}
          </div>
          <div>
            <Label htmlFor="nama">Nama</Label>
            <Input type="text" name="nama" value={form.nama}
              onChange={handleChange} placeholder="Masukkan Nama" />
            {errors.nama && <p className="text-red-500 text-xs mt-1">{errors.nama}</p>}
          </div>
          <div>
            <Label htmlFor="kelasId">Kelas</Label>
            <select
              name="kelasId"
              value={form.kelasId}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2 text-sm"
            >
              <option value="">Pilih kelas</option>
              {kelas.map((k) => (
                <option key={k.id} value={k.id}>{k.nama}</option>
              ))}
            </select>
            {errors.kelasId && <p className="text-red-500 text-xs mt-1">{errors.kelasId}</p>}
          </div>
          <div>
            <Label htmlFor="max_sks">Max SKS</Label>
            <Input type="number" name="max_sks" value={form.max_sks}
              onChange={handleChange} placeholder="Masukkan Max SKS" />
            {errors.max_sks && <p className="text-red-500 text-xs mt-1">{errors.max_sks}</p>}
          </div>
          <div className="flex justify-end space-x-2">
            <Button type="button" onClick={onClose}>Batal</Button>
            <Button type="submit">Simpan</Button>
          </div>
        </form>
      </div >
    </div >
  );
};

export default MahasiswaModal;