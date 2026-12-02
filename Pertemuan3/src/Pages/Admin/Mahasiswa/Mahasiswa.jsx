
import { useState } from "react";
import { Link } from "react-router-dom";

import Card from "@/Pages/Admin/Components/Card";
import Heading from "@/Pages/Admin/Components/Heading";
import Button from "@/Pages/Admin/Components/Button";
import Label from "@/Pages/Admin/Components/Label";

import { mahasiswaList } from "@/Data/Dummy";

const Mahasiswa = () => {
  // State data mahasiswa
  const [mahasiswa, setMahasiswa] = useState(mahasiswaList);

  // State modal
  const [isModalOpen, setModalOpen] = useState(false);

  // State form
  const [form, setForm] = useState({
    nim: "",
    nama: "",
    status: true,
  });

  // State edit
  const [isEdit, setIsEdit] = useState(false);
  const [selectedNim, setSelectedNim] = useState(null);

  // State validasi
  const [error, setError] = useState("");

  // Membuka modal tambah mahasiswa
  const openAddModal = () => {
    setForm({
      nim: "",
      nama: "",
      status: true,
    });

    setIsEdit(false);
    setSelectedNim(null);
    setError("");
    setModalOpen(true);
  };

  // Menangani perubahan input
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));

    setError("");
  };

  // Menambahkan mahasiswa
  const addMahasiswa = (newData) => {
    setMahasiswa((current) => [
      ...current,
      newData,
    ]);
  };

  // Memperbarui mahasiswa
  const updateMahasiswa = (nim, newData) => {
    const updated = mahasiswa.map((mhs) =>
      mhs.nim === nim
        ? { ...mhs, ...newData }
        : mhs
    );

    setMahasiswa(updated);
  };

  // Menghapus mahasiswa
  const deleteMahasiswa = (nim) => {
    const filtered = mahasiswa.filter(
      (mhs) => mhs.nim !== nim
    );

    setMahasiswa(filtered);
  };

  // Menangani submit form
  const handleSubmit = (e) => {
    e.preventDefault();

    const nim = form.nim.trim();
    const nama = form.nama.trim();

    // Validasi data kosong
    if (!nim || !nama) {
      setError("NIM dan Nama wajib diisi!");
      return;
    }

    if (isEdit) {
      // Konfirmasi update
      const konfirmasi = window.confirm(
        "Apakah Anda yakin ingin mengubah data mahasiswa?"
      );

      if (!konfirmasi) {
        return;
      }

      updateMahasiswa(selectedNim, {
        nama: nama,
        status: form.status,
      });

    } else {
      // Validasi NIM unik
      const exists = mahasiswa.find(
        (mhs) => mhs.nim === nim
      );

      if (exists) {
        setError("NIM sudah terdaftar!");
        return;
      }

      // Menambahkan data baru
      addMahasiswa({
        nim: nim,
        nama: nama,
        status: form.status,
      });
    }

    // Menutup modal dan reset form
    setForm({
      nim: "",
      nama: "",
      status: true,
    });

    setIsEdit(false);
    setSelectedNim(null);
    setError("");
    setModalOpen(false);
  };

  // Menangani edit mahasiswa
  const handleEdit = (mhs) => {
    setForm({
      nim: mhs.nim,
      nama: mhs.nama,
      status: mhs.status,
    });

    setIsEdit(true);
    setSelectedNim(mhs.nim);
    setError("");
    setModalOpen(true);
  };

  // Menangani hapus mahasiswa
  const handleDelete = (nim, nama) => {
    const konfirmasi = window.confirm(
      `Yakin ingin menghapus data mahasiswa ${nama}?`
    );

    if (konfirmasi) {
      deleteMahasiswa(nim);
    }
  };

  // Menutup modal
  const closeModal = () => {
    setModalOpen(false);
    setForm({
      nim: "",
      nama: "",
      status: true,
    });
    setIsEdit(false);
    setSelectedNim(null);
    setError("");
  };

  return (
    <>
      <Card>
        {/* Judul dan tombol tambah */}
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mb-6">
          <Heading as="h2" className="mb-1 text-left">
            Daftar Mahasiswa
          </Heading>

          <Button onClick={openAddModal}>
            + Tambah Mahasiswa
          </Button>
        </div>

        {/* Tabel Data Mahasiswa */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-gray-700">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="py-3 px-4 text-left">NIM</th>
                <th className="py-3 px-4 text-left">Nama</th>
                <th className="py-3 px-4 text-center">Status</th>
                <th className="py-3 px-4 text-center">Aksi</th>
              </tr>
            </thead>

            <tbody>
              {mahasiswa.length > 0 ? (
                mahasiswa.map((mhs, index) => (
                  <tr
                    key={mhs.nim}
                    className={
                      index % 2 === 0
                        ? "bg-white"
                        : "bg-gray-50"
                    }
                  >
                    <td className="py-3 px-4">
                      {mhs.nim}
                    </td>

                    <td className="py-3 px-4">
                      {mhs.nama}
                    </td>

                    <td className="py-3 px-4 text-center">
                      <span
                        className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                          mhs.status
                            ? "bg-green-100 text-green-700"
                            : "bg-gray-200 text-gray-600"
                        }`}
                      >
                        {mhs.status
                          ? "Aktif"
                          : "Tidak Aktif"}
                      </span>
                    </td>

                    <td className="py-3 px-4 text-center whitespace-nowrap space-x-1">
                      {/* Tombol Detail */}
                      <Link
                        to={`/admin/mahasiswa/${mhs.nim}`}
                        className="inline-block bg-blue-600 hover:bg-blue-700 text-white text-xs px-3 py-2 rounded-lg"
                      >
                        Detail
                      </Link>

                      {/* Tombol Edit */}
                      <Button
                        size="sm"
                        variant="warning"
                        onClick={() => handleEdit(mhs)}
                      >
                        Edit
                      </Button>

                      {/* Tombol Hapus */}
                      <Button
                        size="sm"
                        variant="danger"
                        onClick={() =>
                          handleDelete(mhs.nim, mhs.nama)
                        }
                      >
                        Hapus
                      </Button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="4"
                    className="py-8 text-center text-gray-500"
                  >
                    Belum ada data mahasiswa.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Modal Tambah dan Edit Mahasiswa */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">

          <div className="w-full max-w-md rounded-xl bg-white shadow-2xl">

            {/* Header Modal */}
            <div className="flex items-center justify-between border-b px-6 py-4">
              <h2 className="text-lg font-semibold text-gray-800">
                {isEdit
                  ? "Edit Mahasiswa"
                  : "Tambah Mahasiswa"}
              </h2>

              <button
                type="button"
                onClick={closeModal}
                className="text-2xl text-gray-500 hover:text-red-600"
              >
                &times;
              </button>
            </div>

            {/* Form Mahasiswa */}
            <form
              onSubmit={handleSubmit}
              className="space-y-4 p-6"
            >
              {/* Input NIM */}
              <div>
                <Label htmlFor="nim">NIM</Label>

                <input
                  id="nim"
                  type="text"
                  name="nim"
                  value={form.nim}
                  onChange={handleChange}
                  readOnly={isEdit}
                  required
                  placeholder="Masukkan NIM"
                  className="w-full px-4 py-2 mt-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
                />
              </div>

              {/* Input Nama */}
              <div>
                <Label htmlFor="nama">Nama</Label>

                <input
                  id="nama"
                  type="text"
                  name="nama"
                  value={form.nama}
                  onChange={handleChange}
                  required
                  placeholder="Masukkan Nama"
                  className="w-full px-4 py-2 mt-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-300"
                />
              </div>

              {/* Input Status */}
              <div>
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
              </div>

              {/* Pesan Validasi */}
              {error && (
                <p className="text-sm text-red-600">
                  {error}
                </p>
              )}

              {/* Tombol Form */}
              <div className="flex justify-end gap-2 pt-2">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={closeModal}
                >
                  Batal
                </Button>

                <Button type="submit">
                  Simpan
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default Mahasiswa;
