import { useState } from "react";

import Card from "@/Pages/Admin/Components/Card";
import Heading from "@/Pages/Admin/Components/Heading";
import TableControls from "@/Pages/Admin/Components/TableControls";
import Pagination from "@/Pages/Admin/Components/Pagination";

import { useKelasPaginated } from "@/Utils/Hooks/useKelas";
import { useMataKuliah } from "@/Utils/Hooks/useMataKuliah";
import { useDosen } from "@/Utils/Hooks/useDosen";
import { useAuthStateContext } from "@/Utils/Contexts/AuthContext";
import { useDebounce } from "@/Utils/Hooks/useDebounce";
import { usePageClamp } from "@/Utils/Hooks/usePageClamp";

const SORT_OPTIONS = [
  { value: "kode", label: "Kelompok" },
  { value: "hari", label: "Hari" },
  { value: "jam", label: "Jam" },
];

// Halaman khusus role mahasiswa (permission krs.page / krs.read): daftar kelas yang dibuka, hanya baca
const Krs = () => {
  const { can } = useAuthStateContext();
  const canRead = can("krs.read");

  // State pagination, search, dan sort (seperti contoh materi)
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("kode");
  const [sortOrder, setSortOrder] = useState("asc");
  const debouncedSearch = useDebounce(search, 400);

  const result = useKelasPaginated(
    { page, limit, search: debouncedSearch.trim(), sortBy, sortOrder },
    { enabled: canRead }
  );
  const { data: kelas = [] } = result;
  const totalCount = result.total;
  const totalPages = Math.max(1, Math.ceil(totalCount / limit));
  const isLoadingKelas = result.isLoading;

  const { data: mataKuliah = [], isLoading: loadingMk } = useMataKuliah({ enabled: canRead });
  const { data: dosen = [], isLoading: loadingDosen } = useDosen({ enabled: canRead });
  const isLoadingKrs = isLoadingKelas || loadingMk || loadingDosen;

  const handlePrev = () => setPage((prev) => Math.max(prev - 1, 1));
  const handleNext = () => setPage((prev) => Math.min(prev + 1, totalPages));
  usePageClamp(page, totalPages, setPage);

  const mkMap = Object.fromEntries(mataKuliah.map((m) => [m.id, m]));
  const dosenMap = Object.fromEntries(dosen.map((d) => [d.id, d]));

  return (
    <Card>
      <Heading as="h2" className="mb-6 text-left">Kartu Rencana Studi (KRS)</Heading>

      {!canRead ? (
        <p className="text-gray-500">Anda tidak memiliki izin melihat data KRS.</p>
      ) : (
        <>
          <TableControls
            search={search}
            setSearch={setSearch}
            searchPlaceholder="Cari kelompok/hari/ruang..."
            sortBy={sortBy}
            setSortBy={setSortBy}
            sortOptions={SORT_OPTIONS}
            sortOrder={sortOrder}
            setSortOrder={setSortOrder}
            limit={limit}
            setLimit={setLimit}
            setPage={setPage}
          />

          <div className="overflow-x-auto">
            <table className="w-full text-sm text-gray-700">
              <thead className="bg-blue-600 text-white">
                <tr>
                  <th className="py-3 px-4 text-left">No.</th>
                  <th className="py-3 px-4 text-left">Kode MK</th>
                  <th className="py-3 px-4 text-left">Mata Kuliah</th>
                  <th className="py-3 px-4 text-center">SKS</th>
                  <th className="py-3 px-4 text-left">Kelompok</th>
                  <th className="py-3 px-4 text-left">Dosen</th>
                  <th className="py-3 px-4 text-left">Jadwal</th>
                </tr>
              </thead>
              <tbody>
                {isLoadingKrs ? (
                  <tr>
                    <td colSpan="7" className="py-8 text-center text-gray-500">Memuat data...</td>
                  </tr>
                ) : kelas.length > 0 ? (
                  kelas.map((k, index) => {
                    const mk = mkMap[k.mataKuliahId];

                    return (
                      <tr key={k.id} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                        <td className="py-3 px-4">{(page - 1) * limit + index + 1}</td>
                        <td className="py-3 px-4">{mk?.kode ?? "-"}</td>
                        <td className="py-3 px-4">{mk?.nama ?? "-"}</td>
                        <td className="py-3 px-4 text-center">{mk?.sks ?? "-"}</td>
                        <td className="py-3 px-4">{k.kode}</td>
                        <td className="py-3 px-4">{dosenMap[k.dosenId]?.nama ?? "-"}</td>
                        <td className="py-3 px-4">{k.hari}, {k.jam}, {k.ruang}</td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="7" className="py-8 text-center text-gray-500">Data tidak ditemukan.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <Pagination
            page={page}
            totalPages={totalPages}
            totalCount={totalCount}
            handlePrev={handlePrev}
            handleNext={handleNext}
          />
        </>
      )}
    </Card>
  );
};

export default Krs;
