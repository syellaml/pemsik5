import Button from "@/Pages/Admin/Components/Button";
import Select from "@/Pages/Admin/Components/Select";

const same = (a, b) => String(a) === String(b);

export default function TableRencanaStudi({
  kelas, mahasiswa, dosen, mataKuliah,
  selectedMhs, setSelectedMhs, selectedDsn, setSelectedDsn,
  getTotalSksMahasiswa, getTotalSksDosen,
  handleAddMahasiswa, handleDeleteMahasiswa, handleChangeDosen, handleDeleteKelas,
  can,
}) {
  if (kelas.length === 0) {
    return <p className="text-center text-gray-500 py-6">Belum ada kelas</p>;
  }

  return (
    <div className="space-y-6">
      {kelas.map((kls) => {
        const matkul = mataKuliah.find((m) => same(m.id, kls.mata_kuliah_id));
        const pengampu = dosen.find((d) => same(d.id, kls.dosen_id));
        const enrolledIds = kls.mahasiswa_ids ?? [];
        const mhsInClass = enrolledIds
          .map((id) => mahasiswa.find((m) => same(m.id, id)))
          .filter(Boolean);
        // mahasiswa yang sudah di kelas ini tidak ditampilkan lagi di dropdown
        const mhsOptions = mahasiswa.filter(
          (m) => !enrolledIds.some((id) => same(id, m.id))
        );

        return (
          <div key={kls.id} className="border rounded shadow bg-white">
            <div className="flex flex-wrap justify-between items-center gap-2 px-4 py-3 border-b bg-gray-50">
              <div>
                <h3 className="text-lg font-semibold">
                  {matkul?.nama || "-"} <span className="text-sm text-gray-500">({matkul?.sks ?? 0} SKS)</span>
                </h3>
                <p className="text-sm text-gray-600">
                  Dosen: <strong>{pengampu?.nama || "-"}</strong>
                  {pengampu && (
                    <span className="ml-2">
                      (beban {getTotalSksDosen(pengampu.id)}/{pengampu.max_sks} SKS)
                    </span>
                  )}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {can("rencana-studi.update") && (
                  <>
                    <Select
                      value={selectedDsn[kls.id] || ""}
                      onChange={(e) => setSelectedDsn({ ...selectedDsn, [kls.id]: e.target.value })}
                      size="sm"
                      className="w-48"
                    >
                      <option value="">-- Ganti Dosen --</option>
                      {dosen.map((d) => (
                        <option key={d.id} value={d.id}>
                          {d.nama} ({getTotalSksDosen(d.id)}/{d.max_sks} SKS)
                        </option>
                      ))}
                    </Select>
                    <Button size="sm" onClick={() => handleChangeDosen(kls)}>Simpan</Button>
                  </>
                )}
                {can("rencana-studi.delete") && mhsInClass.length === 0 && (
                  <Button size="sm" variant="danger" onClick={() => handleDeleteKelas(kls.id)}>
                    Hapus Kelas
                  </Button>
                )}
              </div>
            </div>

            <table className="w-full text-sm">
              <thead className="bg-blue-600 text-white">
                <tr>
                  <th className="py-2 px-4 text-left">No</th>
                  <th className="py-2 px-4 text-left">Nama</th>
                  <th className="py-2 px-4 text-left">NIM</th>
                  <th className="py-2 px-4 text-center">Total SKS</th>
                  <th className="py-2 px-4 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {mhsInClass.length > 0 ? (
                  mhsInClass.map((m, i) => (
                    <tr key={m.id} className={i % 2 === 0 ? "bg-white" : "bg-gray-100"}>
                      <td className="py-2 px-4">{i + 1}</td>
                      <td className="py-2 px-4">{m.nama}</td>
                      <td className="py-2 px-4">{m.nim}</td>
                      <td className="py-2 px-4 text-center">
                        {getTotalSksMahasiswa(m.id)} / {m.max_sks}
                      </td>
                      <td className="py-2 px-4 text-center">
                        {can("rencana-studi.update") && (
                          <Button size="sm" variant="danger" onClick={() => handleDeleteMahasiswa(kls, m.id)}>
                            Hapus
                          </Button>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="py-3 px-4 text-center italic text-gray-500">
                      Belum ada mahasiswa.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>

            {can("rencana-studi.update") && (
              <div className="flex items-center gap-2 px-4 py-3 border-t bg-gray-50">
                <Select
                  value={selectedMhs[kls.id] || ""}
                  onChange={(e) => setSelectedMhs({ ...selectedMhs, [kls.id]: e.target.value })}
                  size="sm"
                  className="w-56"
                >
                  <option value="">-- Pilih Mahasiswa --</option>
                  {mhsOptions.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.nama} ({m.nim}) — {getTotalSksMahasiswa(m.id)}/{m.max_sks} SKS
                    </option>
                  ))}
                </Select>
                <Button size="sm" onClick={() => handleAddMahasiswa(kls, selectedMhs[kls.id])}>
                  Tambah Mahasiswa
                </Button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}