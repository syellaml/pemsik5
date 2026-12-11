import { useState, useEffect } from "react";

import Modal from "@/Pages/Admin/Components/Modal";
import Field from "@/Pages/Admin/Components/Field";
import Button from "@/Pages/Admin/Components/Button";
import { toastError } from "@/Utils/Helpers/ToastHelpers";
import { inputClass } from "@/Utils/Helpers/FormHelpers";

const emptyForm = { nim: "", nama: "", kelompok: "", status: true };

const MahasiswaModal = ({
  isModalOpen,
  onClose,
  onSubmit,
  selectedMahasiswa,
  kelas = [],
}) => {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const isEdit = Boolean(selectedMahasiswa);

  useEffect(() => {
    if (selectedMahasiswa) {
      setForm({
        nim: selectedMahasiswa.nim,
        nama: selectedMahasiswa.nama,
        kelompok: selectedMahasiswa.kelompok ?? "",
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
      [name]: type === "checkbox" ? checked : name === "nim" ? value.toUpperCase() : value,
    }));
    setErrors((current) => ({ ...current, [name]: "" }));
  };

  const validate = () => {
    const result = {};
    const nim = form.nim.trim();
    const nama = form.nama.trim();

    // Format NIM UDINUS: A11.2024.16043
    if (!nim) result.nim = "NIM wajib diisi.";
    else if (!/^[A-Z]\d{2}\.\d{4}\.\d{5}$/.test(nim)) result.nim = "Format NIM: A11.2024.16043";

    if (!nama) result.nama = "Nama wajib diisi.";
    else if (nama.length < 3) result.nama = "Nama minimal 3 karakter.";
    else if (!/^[A-Za-z.' -]+$/.test(nama)) result.nama = "Nama hanya boleh berisi huruf.";

    if (!form.kelompok) result.kelompok = "Kelompok wajib dipilih.";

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
      const submitError = await onSubmit({
        nim: form.nim.trim(),
        nama: form.nama.trim(),
        kelompok: form.kelompok,
        status: form.status,
      });
      if (submitError) setErrors({ nim: submitError });
    } finally {
      setSubmitting(false);
    }
  };

  // Pilihan kelompok = kode kelompok yang sudah ada di data kelas (tanpa duplikat)
  const kelompokOptions = [...new Set(kelas.map((k) => k.kode))].sort();

  return (
    <Modal isOpen={isModalOpen} title={isEdit ? "Edit Mahasiswa" : "Tambah Mahasiswa"} onClose={onClose}>
      <form onSubmit={handleSubmit} noValidate className="space-y-4 p-6">
        <Field label="NIM" htmlFor="nim" error={errors.nim}>
          <input
            id="nim" type="text" name="nim" maxLength={14}
            value={form.nim} onChange={handleChange} readOnly={isEdit}
            placeholder="Contoh: A11.2024.16043"
            className={inputClass(errors.nim, isEdit ? "bg-gray-100 text-gray-500" : "")}
          />
        </Field>

        <Field label="Nama" htmlFor="nama" error={errors.nama}>
          <input
            id="nama" type="text" name="nama" value={form.nama} onChange={handleChange}
            placeholder="Masukkan Nama" className={inputClass(errors.nama)}
          />
        </Field>

        <Field label="Kelompok" htmlFor="kelompok" error={errors.kelompok}>
          <select
            id="kelompok" name="kelompok" value={form.kelompok} onChange={handleChange}
            className={inputClass(errors.kelompok)}
          >
            <option value="">-- Pilih kelompok --</option>
            {kelompokOptions.map((kode) => (
              <option key={kode} value={kode}>{kode}</option>
            ))}
          </select>
        </Field>

        <label className="flex items-center gap-2 text-sm text-gray-700">
          <input type="checkbox" name="status" checked={form.status} onChange={handleChange} className="h-4 w-4" />
          Mahasiswa Aktif
        </label>

        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="secondary" onClick={onClose}>Batal</Button>
          <Button type="submit" disabled={submitting}>{submitting ? "Menyimpan..." : "Simpan"}</Button>
        </div>
      </form>
    </Modal>
  );
};

export default MahasiswaModal;
