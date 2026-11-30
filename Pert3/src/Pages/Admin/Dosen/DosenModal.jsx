import { useState, useEffect } from "react";
import Input from "@/Pages/Admin/Components/Input";
import Label from "@/Pages/Admin/Components/Label";
import Button from "@/Pages/Admin/Components/Button";

const emptyForm = { nidn: "", nama: "", email: "", max_sks: "" };

const DosenModal = ({ isModalOpen, onClose, onSubmit, selectedDosen }) => {
    const [form, setForm] = useState(emptyForm);
    const [errors, setErrors] = useState({});
    const isEdit = Boolean(selectedDosen);

    useEffect(() => {
        if (selectedDosen) {
            setForm({
                nidn: selectedDosen.nidn,
                nama: selectedDosen.nama,
                email: selectedDosen.email,
                max_sks: String(selectedDosen.max_sks ?? ""),
            });
        } else {
            setForm(emptyForm);
        }
        setErrors({});
    }, [selectedDosen, isModalOpen]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
        setErrors((prev) => ({ ...prev, [name]: "" }));
    };

    const validate = () => {
        const e = {};
        const nidn = form.nidn.trim();
        const nama = form.nama.trim();
        const email = form.email.trim();
        const maxSks = Number(form.max_sks);

        if (!form.max_sks) newErrors.max_sks = "Max SKS wajib diisi";
        else if (!Number.isInteger(maxSks) || maxSks < 1 || maxSks > 24)
            newErrors.max_sks = "Max SKS harus angka 1 sampai 24";


        if (!nidn) e.nidn = "NIDN wajib diisi";
        else if (!/^\d{10}$/.test(nidn)) e.nidn = "NIDN harus 10 digit angka";

        if (!nama) e.nama = "Nama wajib diisi";
        else if (nama.length < 3) e.nama = "Nama minimal 3 karakter";

        if (!email) e.email = "Email wajib diisi";
        else if (!/^\S+@\S+\.\S+$/.test(email)) e.email = "Format email tidak valid";

        setErrors(e);
        return Object.keys(e).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        const success = await onSubmit({
            nidn: form.nidn.trim(),
            nama: form.nama.trim(),
            email: form.email.trim(),
            max_sks: Number(form.max_sks)
        });
        if (success !== false) onClose();
    };

    if (!isModalOpen) return null;

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-[rgba(0,0,0,0.3)] z-50">
            <div className="bg-white rounded-lg shadow-lg w-full max-w-md">
                <div className="flex justify-between items-center p-4 border-b">
                    <h2 className="text-lg font-semibold">
                        {isEdit ? "Edit Dosen" : "Tambah Dosen"}
                    </h2>
                    <button type="button" onClick={onClose}
                        className="text-gray-600 hover:text-red-500 text-xl">
                        &times;
                    </button>
                </div>

                <form onSubmit={handleSubmit} noValidate className="p-4 space-y-4">
                    <div>
                        <Label htmlFor="nidn">NIDN</Label>
                        <Input type="text" name="nidn" value={form.nidn}
                            onChange={handleChange} readOnly={isEdit} placeholder="Masukkan NIDN" />
                        {errors.nidn && <p className="text-red-500 text-xs mt-1">{errors.nidn}</p>}
                    </div>
                    <div>
                        <Label htmlFor="nama">Nama</Label>
                        <Input type="text" name="nama" value={form.nama}
                            onChange={handleChange} placeholder="Masukkan Nama" />
                        {errors.nama && <p className="text-red-500 text-xs mt-1">{errors.nama}</p>}
                    </div>
                    <div>
                        <Label htmlFor="email">Email</Label>
                        <Input type="email" name="email" value={form.email}
                            onChange={handleChange} placeholder="Masukkan Email" />
                        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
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

            </div>
        </div>
    );
};

export default DosenModal;