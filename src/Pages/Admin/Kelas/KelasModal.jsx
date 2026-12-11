import { useState, useEffect } from "react";

import Modal from "@/Pages/Admin/Components/Modal";
import Field from "@/Pages/Admin/Components/Field";
import Button from "@/Pages/Admin/Components/Button";
import { toastError } from "@/Utils/Helpers/ToastHelpers";
import { inputClass } from "@/Utils/Helpers/FormHelpers";

const HARI_OPTIONS = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

const emptyForm = {
  kode: "",
  mataKuliahId: "",
  dosenId: "",
  hari: HARI_OPTIONS[0],
  jam: "",
  ruang: "",
};

const KelasModal = ({
  isModalOpen,
  onClose,
  onSubmit,
  selectedKelas,
  mataKuliah = [],
  dosen = [],
}) => {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const isEdit = Boolean(selectedKelas);

  useEffect(() => {
    if (selectedKelas) {
      setForm({
        kode: selectedKelas.kode,
        mataKuliahId: String(selectedKelas.mataKuliahId ?? ""),
        dosenId: String(selectedKelas.dosenId ?? ""),
        hari: selectedKelas.hari,
        jam: selectedKelas.jam,
        ruang: selectedKelas.ruang,
      });
    } else {
      setForm(emptyForm);
    }
    setErrors({});
  }, [selectedKelas, isModalOpen]);

  // Dropdown hanya dosen aktif (+ dosen yang sedang mengajar kelas ini saat edit)
  const dosenOptions = dosen.filter((d) => d.status || String(d.id) === form.dosenId);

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
    const jam = form.jam.trim();

    // Kode kelompok UDINUS, contoh: A11.4701, A11.4617, A11.46RPL
    if (!kode) result.kode = "Kode kelompok wajib diisi.";
    else if (!/^[A-Z]\d{2}\.[A-Z0-9]{4,6}$/.test(kode)) result.kode = "Format kode: A11.4701";

    if (!form.mataKuliahId) result.mataKuliahId = "Mata kuliah wajib dipilih.";
    if (!form.dosenId) result.dosenId = "Dosen wajib dipilih.";

    if (!jam) result.jam = "Jam wajib diisi.";
    else if (!/^\d{2}\.\d{2}-\d{2}\.\d{2}$/.test(jam)) result.jam = "Format jam: 12.30-15.00";

    if (!form.ruang.trim()) result.ruang = "Ruang wajib diisi.";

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
        mataKuliahId: Number(form.mataKuliahId),
        dosenId: Number(form.dosenId),
        hari: form.hari,
        jam: form.jam.trim(),
        ruang: form.ruang.trim(),
      });
      if (submitError) setErrors({ kode: submitError });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal isOpen={isModalOpen} title={isEdit ? "Edit Kelas" : "Tambah Kelas"} onClose={onClose}>
      <form onSubmit={handleSubmit} noValidate className="space-y-4 p-6">
        <Field label="Kelompok" htmlFor="kode" error={errors.kode}>
          <input
            id="kode" type="text" name="kode" maxLength={10}
            value={form.kode} onChange={handleChange}
            placeholder="Contoh: A11.4701"
            className={inputClass(errors.kode)}
          />
        </Field>

        <Field label="Mata Kuliah" htmlFor="mataKuliahId" error={errors.mataKuliahId}>
          <select
            id="mataKuliahId" name="mataKuliahId" value={form.mataKuliahId} onChange={handleChange}
            className={inputClass(errors.mataKuliahId)}
          >
            <option value="">-- Pilih mata kuliah --</option>
            {mataKuliah.map((mk) => (
              <option key={mk.id} value={mk.id}>
                {mk.kode} - {mk.nama}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Dosen" htmlFor="dosenId" error={errors.dosenId}>
          <select
            id="dosenId" name="dosenId" value={form.dosenId} onChange={handleChange}
            className={inputClass(errors.dosenId)}
          >
            <option value="">-- Pilih dosen --</option>
            {dosenOptions.map((d) => (
              <option key={d.id} value={d.id}>
                {d.nama}{d.status ? "" : " (Tidak Aktif)"}
              </option>
            ))}
          </select>
        </Field>

        <div className="grid grid-cols-2 gap-4">
          <Field label="Hari" htmlFor="hari">
            <select id="hari" name="hari" value={form.hari} onChange={handleChange} className={inputClass(false)}>
              {HARI_OPTIONS.map((h) => (
                <option key={h} value={h}>{h}</option>
              ))}
            </select>
          </Field>

          <Field label="Jam" htmlFor="jam" error={errors.jam}>
            <input
              id="jam" type="text" name="jam" maxLength={11} value={form.jam} onChange={handleChange}
              placeholder="12.30-15.00" className={inputClass(errors.jam)}
            />
          </Field>
        </div>

        <Field label="Ruang" htmlFor="ruang" error={errors.ruang}>
          <input
            id="ruang" type="text" name="ruang" value={form.ruang} onChange={handleChange}
            placeholder="Contoh: D.2.A atau Kulino" className={inputClass(errors.ruang)}
          />
        </Field>

        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="secondary" onClick={onClose}>Batal</Button>
          <Button type="submit" disabled={submitting}>{submitting ? "Menyimpan..." : "Simpan"}</Button>
        </div>
      </form>
    </Modal>
  );
};

export default KelasModal;
