import { useState, useEffect } from "react";

import Modal from "@/Pages/Admin/Components/Modal";
import Field from "@/Pages/Admin/Components/Field";
import Button from "@/Pages/Admin/Components/Button";
import { toastError } from "@/Utils/Helpers/ToastHelpers";
import { inputClass } from "@/Utils/Helpers/FormHelpers";

const SKS_OPTIONS = [1, 2, 3, 4, 5, 6];
const SEMESTER_OPTIONS = [1, 2, 3, 4, 5, 6, 7, 8];

const emptyForm = { kode: "", nama: "", sks: "3", semester: "1", dosenId: "" };

const MataKuliahModal = ({ isModalOpen, onClose, onSubmit, selectedMataKuliah, dosen = [] }) => {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const isEdit = Boolean(selectedMataKuliah);

  useEffect(() => {
    if (selectedMataKuliah) {
      setForm({
        kode: selectedMataKuliah.kode,
        nama: selectedMataKuliah.nama,
        sks: String(selectedMataKuliah.sks),
        semester: String(selectedMataKuliah.semester),
        dosenId: String(selectedMataKuliah.dosenId ?? ""),
      });
    } else {
      setForm(emptyForm);
    }
    setErrors({});
  }, [selectedMataKuliah, isModalOpen]);

  // Dropdown hanya menampilkan dosen aktif (+ dosen yang sedang mengampu saat edit)
  const dosenOptions = dosen.filter(
    (d) => d.status || String(d.id) === form.dosenId
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((current) => ({
      ...current,
      [name]: name === "kode" ? value.toUpperCase() : value,
    }));
    setErrors((current) => ({ ...current, [name]: "" }));
  };

  const validate = () => {
    const result = {};
    const kode = form.kode.trim();
    const nama = form.nama.trim();

    if (!kode) result.kode = "Kode wajib diisi.";
    else if (!/^[A-Z]{2,4}\d{3}$/.test(kode))
      result.kode = "Format kode: 2-4 huruf + 3 angka (contoh: TI101).";

    if (!nama) result.nama = "Nama mata kuliah wajib diisi.";
    else if (nama.length < 3) result.nama = "Nama minimal 3 karakter.";

    if (!form.dosenId) result.dosenId = "Dosen pengampu wajib dipilih.";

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
        kode: form.kode.trim(),
        nama: form.nama.trim(),
        sks: Number(form.sks),
        semester: Number(form.semester),
        dosenId: Number(form.dosenId),
      });
      if (submitError) setErrors({ kode: submitError });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isModalOpen}
      title={isEdit ? "Edit Mata Kuliah" : "Tambah Mata Kuliah"}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4 p-6">
        <Field label="Kode" htmlFor="kode" error={errors.kode}>
          <input
            id="kode"
            type="text"
            name="kode"
            maxLength={7}
            value={form.kode}
            onChange={handleChange}
            readOnly={isEdit}
            placeholder="Contoh: TI104"
            className={inputClass(errors.kode, isEdit ? "bg-gray-100 text-gray-500" : "")}
          />
        </Field>

        <Field label="Nama Mata Kuliah" htmlFor="nama" error={errors.nama}>
          <input
            id="nama"
            type="text"
            name="nama"
            value={form.nama}
            onChange={handleChange}
            placeholder="Masukkan nama mata kuliah"
            className={inputClass(errors.nama)}
          />
        </Field>

        <div className="grid grid-cols-2 gap-4">
          <Field label="SKS" htmlFor="sks">
            <select id="sks" name="sks" value={form.sks} onChange={handleChange} className={inputClass(false)}>
              {SKS_OPTIONS.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Semester" htmlFor="semester">
            <select
              id="semester"
              name="semester"
              value={form.semester}
              onChange={handleChange}
              className={inputClass(false)}
            >
              {SEMESTER_OPTIONS.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <Field label="Dosen Pengampu" htmlFor="dosenId" error={errors.dosenId}>
          <select
            id="dosenId"
            name="dosenId"
            value={form.dosenId}
            onChange={handleChange}
            className={inputClass(errors.dosenId)}
          >
            <option value="">-- Pilih dosen --</option>
            {dosenOptions.map((d) => (
              <option key={d.id} value={d.id}>
                {d.nama}
                {d.status ? "" : " (Tidak Aktif)"}
              </option>
            ))}
          </select>
        </Field>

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

export default MataKuliahModal;
