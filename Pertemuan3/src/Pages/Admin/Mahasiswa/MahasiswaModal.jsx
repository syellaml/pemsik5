import { useState, useEffect } from "react";

import Label from "@/Pages/Admin/Components/Label";
import Button from "@/Pages/Admin/Components/Button";
import { toastError } from "@/Utils/Helpers/ToastHelpers";

const emptyForm = { nim: "", nama: "", status: true };

const inputClass = (hasError) =>
  `w-full px-4 py-2 mt-1 border rounded-lg focus:outline-none focus:ring-2 ${
    hasError
      ? "border-red-400 focus:ring-red-200"
      : "border-gray-300 focus:ring-blue-300"
  }`;

const MahasiswaModal = ({
  isModalOpen,
  onClose,
  onSubmit,
  selectedMahasiswa,
}) => {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  const isEdit = Boolean(selectedMahasiswa);

  // Sinkronkan form setiap modal dibuka / mahasiswa terpilih berubah:
  // ada selectedMahasiswa -> isi dengan detailnya, tidak ada -> kosongkan
  useEffect(() => {
    if (selectedMahasiswa) {
      setForm({
        nim: selectedMahasiswa.nim,
        nama: selectedMahasiswa.nama,
        status: selectedMahasiswa.status,
      });
    } else {
      setForm(emptyForm);
    }
    setErrors({});
  }, [selectedMahasiswa, isModalOpen]);

  if (!isModalOpen) return null;

  // Perubahan input form
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));

    // Hapus pesan error field yang sedang diedit
    setErrors((current) => ({ ...current, [name]: "", submit: "" }));
  };

  // Validasi form, mengembalikan objek error (kosong = valid)
  const validate = () => {
    const result = {};
    const nim = form.nim.trim();
    const nama = form.nama.trim();

    if (!nim) {
      result.nim = "NIM wajib diisi.";
    } else if (!/^\d+$/.test(nim)) {
      result.nim = "NIM hanya boleh berisi angka.";
    } else if (nim.length !== 8) {
      result.nim = "NIM harus 8 digit.";
    }

    if (!nama) {
      result.nama = "Nama wajib diisi.";
    } else if (nama.length < 3) {
      result.nama = "Nama minimal 3 karakter.";
    } else if (!/^[A-Za-z.' -]+$/.test(nama)) {
      result.nama = "Nama hanya boleh berisi huruf.";
    }

    return result;
  };

  const handleSubmit = (e) => {
    e.preventDefault(); // tetap men-trigger form tanpa reload halaman

    const result = validate();
    if (Object.keys(result).length > 0) {
      setErrors(result);
      toastError("Periksa kembali data yang diisi");
      return;
    }

    const data = {
      nim: form.nim.trim(),
      nama: form.nama.trim(),
      status: form.status,
    };

    // Parent mengembalikan pesan error (mis. NIM duplikat) atau null.
    // Modal ditutup oleh parent kalau berhasil.
    const submitError = onSubmit(data);
    if (submitError) {
      setErrors({ nim: submitError });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
      <div className="w-full max-w-md rounded-xl bg-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b px-6 py-4">
          <h2 className="text-lg font-semibold text-gray-800">
            {isEdit ? "Edit Mahasiswa" : "Tambah Mahasiswa"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="text-2xl text-gray-500 hover:text-red-600 cursor-pointer"
            aria-label="Tutup"
          >
            &times;
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate className="space-y-4 p-6">
          <div>
            <Label htmlFor="nim">NIM</Label>
            <input
              id="nim"
              type="text"
              name="nim"
              inputMode="numeric"
              maxLength={8}
              value={form.nim}
              onChange={handleChange}
              readOnly={isEdit}
              placeholder="Contoh: 20211004"
              className={`${inputClass(errors.nim)} ${
                isEdit ? "bg-gray-100 text-gray-500" : ""
              }`}
            />
            {errors.nim && (
              <p className="mt-1 text-sm text-red-600">{errors.nim}</p>
            )}
          </div>

          <div>
            <Label htmlFor="nama">Nama</Label>
            <input
              id="nama"
              type="text"
              name="nama"
              value={form.nama}
              onChange={handleChange}
              placeholder="Masukkan Nama"
              className={inputClass(errors.nama)}
            />
            {errors.nama && (
              <p className="mt-1 text-sm text-red-600">{errors.nama}</p>
            )}
          </div>

          <label className="flex items-center gap-2 text-sm text-gray-700">
            <input
              type="checkbox"
              name="status"
              checked={form.status}
              onChange={handleChange}
              className="h-4 w-4"
            />
            Mahasiswa Aktif
          </label>

          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="secondary" onClick={onClose}>
              Batal
            </Button>
            <Button type="submit">Simpan</Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MahasiswaModal;