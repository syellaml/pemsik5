import { useState, useEffect } from "react";
import Label from "@/Pages/Admin/Components/Label";
import Button from "@/Pages/Admin/Components/Button";
import Select from "@/Pages/Admin/Components/Select";

const emptyForm = { mata_kuliah_id: "", dosen_id: "" };

const ModalRencanaStudi = ({
  isOpen,
  onClose,
  onSubmit,
  dosen = [],
  mataKuliah = [],
  getTotalSksDosen = () => 0,
}) => {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setForm(emptyForm);
    setErrors({});
  }, [isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const err = {};
    if (!form.mata_kuliah_id) err.mata_kuliah_id = "Mata kuliah wajib dipilih";
    if (!form.dosen_id) err.dosen_id = "Dosen wajib dipilih";
    setErrors(err);
    if (Object.keys(err).length > 0) return;

    onSubmit(form);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-[rgba(0,0,0,0.3)] z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-md">
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-lg font-semibold">Tambah Kelas Baru</h2>
          <button type="button" onClick={onClose} className="text-gray-600 hover:text-red-500 text-xl">
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="p-4 space-y-4">
          <div>
            <Label htmlFor="mata_kuliah_id">Mata Kuliah</Label>
            <Select name="mata_kuliah_id" value={form.mata_kuliah_id} onChange={handleChange}>
              <option value="">-- Pilih --</option>
              {mataKuliah.map((m) => (
                <option key={m.id} value={m.id}>{m.nama} ({m.sks} SKS)</option>
              ))}
            </Select>
            {mataKuliah.length === 0 && (
              <p className="text-xs text-gray-500 mt-1">Semua mata kuliah sudah memiliki kelas</p>
            )}
            {errors.mata_kuliah_id && <p className="text-red-500 text-xs mt-1">{errors.mata_kuliah_id}</p>}
          </div>

          <div>
            <Label htmlFor="dosen_id">Dosen Pengampu</Label>
            <Select name="dosen_id" value={form.dosen_id} onChange={handleChange}>
              <option value="">-- Pilih --</option>
              {dosen.map((d) => {
                const beban = getTotalSksDosen(d.id);
                const penuh = beban >= (d.max_sks || 0);
                return (
                  <option key={d.id} value={d.id}>
                    {d.nama} (beban {beban}/{d.max_sks} SKS{penuh ? " - penuh" : ""})
                  </option>
                );
              })}
            </Select>
            {errors.dosen_id && <p className="text-red-500 text-xs mt-1">{errors.dosen_id}</p>}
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

export default ModalRencanaStudi;