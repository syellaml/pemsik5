import { useQuery } from "@tanstack/react-query";
import { getAllMahasiswa } from "@/Utils/Apis/MahasiswaApi";
import { getAllDosen } from "@/Utils/Apis/DosenApi";
import { getAllMatakuliah } from "@/Utils/Apis/MatakuliahApi";
import { getAllKelas } from "@/Utils/Apis/KelasApi";
import { getAllRencanaStudi } from "@/Utils/Apis/RencanaStudiApi";

// key diawali nama entitas, jadi ikut ter-invalidate saat ada tambah/edit/hapus
const allQuery = (entity, fetcher) => ({
  queryKey: [entity, "all"],
  queryFn: () => fetcher(),
  select: (res) => res?.data ?? [],
});

export const useDashboardData = () => {
  const mahasiswa = useQuery(allQuery("mahasiswa", getAllMahasiswa));
  const dosen = useQuery(allQuery("dosen", getAllDosen));
  const matakuliah = useQuery(allQuery("matakuliah", getAllMatakuliah));
  const kelas = useQuery(allQuery("kelas", getAllKelas));
  const rencanaStudi = useQuery(allQuery("rencana-studi", getAllRencanaStudi));

  const queries = [mahasiswa, dosen, matakuliah, kelas, rencanaStudi];

  return {
    mahasiswa: mahasiswa.data ?? [],
    dosen: dosen.data ?? [],
    matakuliah: matakuliah.data ?? [],
    kelas: kelas.data ?? [],
    rencanaStudi: rencanaStudi.data ?? [],
    isLoading: queries.some((q) => q.isLoading),
    isError: queries.some((q) => q.isError),
  };
};