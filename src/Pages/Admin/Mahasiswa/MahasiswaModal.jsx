import { useState, useEffect } from "react";

import Modal from "@/Pages/Admin/Components/Modal";
import Field from "@/Pages/Admin/Components/Field";
import Button from "@/Pages/Admin/Components/Button";
import { toastError } from "@/Utils/Helpers/ToastHelpers";
import { inputClass } from "@/Utils/Helpers/FormHelpers";

const emptyForm = { nim: "", nama: "", status: true };

const MahasiswaModal = ({ isModalOpen, onClose, onSubmit, selectedMahasiswa }) => {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const isEdit = Boolean(selectedMahasiswa);

  // Sinkronkan form setiap modal dibuka / mahasiswa terpilih berubah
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

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
    setErrors((current) => ({ ...current, [name]: "" }));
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

  const handleSubmit = async (e) => {
    e.preventDefault();

    const result = validate();
    if (Object.keys(result).length > 0) {
      setErrors(result);
      toastError("Periksa kembali data yang diisi");
      return;
    }

    setSubmitting(true);
    try {
      // Parent mengembalikan pesan error (mis. NIM duplikat) atau null.
      // Modal ditutup oleh parent kalau berhasil.
      const submitError = await onSubmit({
        nim: form.nim.trim(),
        nama: form.nama.trim(),
        status: form.status,
      });
      if (submitError) setErrors({ nim: submitError });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isModalOpen}
      title={isEdit ? "Edit Mahasiswa" : "Tambah Mahasiswa"}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4 p-6">
        <Field label="NIM" htmlFor="nim" error={errors.nim}>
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
            className={inputClass(errors.nim, isEdit ? "bg-gray-100 text-gray-500" : "")}
          />
        </Field>

        <Field label="Nama" htmlFor="nama" error={errors.nama}>
          <input
            id="nama"
            type="text"
            name="nama"
            value={form.nama}
            onChange={handleChange}
            placeholder="Masukkan Nama"
            className={inputClass(errors.nama)}
          />
        </Field>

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
          <Button type="submit" disabled={submitting}>
            {submitting ? "Menyimpan..." : "Simpan"}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default MahasiswaModal;
