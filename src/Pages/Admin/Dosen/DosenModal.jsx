import { useState, useEffect } from "react";

import Modal from "@/Pages/Admin/Components/Modal";
import Field from "@/Pages/Admin/Components/Field";
import Button from "@/Pages/Admin/Components/Button";
import { toastError } from "@/Utils/Helpers/ToastHelpers";
import { inputClass } from "@/Utils/Helpers/FormHelpers";

const PRODI_OPTIONS = [
  "Teknik Informatika - S1",
  "Sistem Informasi - S1",
  "Desain Komunikasi Visual - S1",
  "Manajemen - S1",
  "Akuntansi - S1",
];

const emptyForm = { nidn: "", nama: "", email: "", prodi: PRODI_OPTIONS[0], status: true };

const DosenModal = ({ isModalOpen, onClose, onSubmit, selectedDosen }) => {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const isEdit = Boolean(selectedDosen);

  useEffect(() => {
    if (selectedDosen) {
      setForm({
        nidn: selectedDosen.nidn,
        nama: selectedDosen.nama,
        email: selectedDosen.email,
        prodi: selectedDosen.prodi,
        status: selectedDosen.status,
      });
    } else {
      setForm(emptyForm);
    }
    setErrors({});
  }, [selectedDosen, isModalOpen]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((current) => ({ ...current, [name]: type === "checkbox" ? checked : value }));
    setErrors((current) => ({ ...current, [name]: "" }));
  };

  const validate = () => {
    const result = {};
    const nidn = form.nidn.trim();
    const nama = form.nama.trim();
    const email = form.email.trim();

    if (!nidn) result.nidn = "NIDN wajib diisi.";
    else if (!/^\d+$/.test(nidn)) result.nidn = "NIDN hanya boleh berisi angka.";
    else if (nidn.length !== 10) result.nidn = "NIDN harus 10 digit.";

    if (!nama) result.nama = "Nama wajib diisi.";
    else if (nama.length < 3) result.nama = "Nama minimal 3 karakter.";
    else if (!/^[A-Za-z.,' -]+$/.test(nama))
      result.nama = "Nama hanya boleh berisi huruf (boleh dengan gelar).";

    if (!email) result.email = "Email wajib diisi.";
    else if (!/^\S+@\S+\.\S+$/.test(email)) result.email = "Format email tidak valid.";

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
        nidn: form.nidn.trim(),
        nama: form.nama.trim(),
        email: form.email.trim().toLowerCase(),
        prodi: form.prodi,
        status: form.status,
      });
      if (submitError) setErrors({ nidn: submitError });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal isOpen={isModalOpen} title={isEdit ? "Edit Dosen" : "Tambah Dosen"} onClose={onClose}>
      <form onSubmit={handleSubmit} noValidate className="space-y-4 p-6">
        <Field label="NIDN" htmlFor="nidn" error={errors.nidn}>
          <input
            id="nidn" type="text" name="nidn" inputMode="numeric" maxLength={10}
            value={form.nidn} onChange={handleChange} readOnly={isEdit}
            placeholder="Contoh: 0615127404"
            className={inputClass(errors.nidn, isEdit ? "bg-gray-100 text-gray-500" : "")}
          />
        </Field>

        <Field label="Nama (beserta gelar)" htmlFor="nama" error={errors.nama}>
          <input
            id="nama" type="text" name="nama" value={form.nama} onChange={handleChange}
            placeholder="Contoh: Ajib Susanto, M.Kom" className={inputClass(errors.nama)}
          />
        </Field>

        <Field label="Email" htmlFor="email" error={errors.email}>
          <input
            id="email" type="email" name="email" value={form.email} onChange={handleChange}
            placeholder="nama@dsn.dinus.ac.id" className={inputClass(errors.email)}
          />
        </Field>

        <Field label="Program Studi" htmlFor="prodi">
          <select id="prodi" name="prodi" value={form.prodi} onChange={handleChange} className={inputClass(false)}>
            {PRODI_OPTIONS.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </Field>

        <label className="flex items-center gap-2 text-sm text-gray-700">
          <input type="checkbox" name="status" checked={form.status} onChange={handleChange} className="h-4 w-4" />
          Dosen Aktif
        </label>

        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="secondary" onClick={onClose}>Batal</Button>
          <Button type="submit" disabled={submitting}>{submitting ? "Menyimpan..." : "Simpan"}</Button>
        </div>
      </form>
    </Modal>
  );
};

export default DosenModal;