import { useState } from "react";
import Card from "@/Pages/Admin/Components/Card";
import Heading from "@/Pages/Admin/Components/Heading";
import Button from "@/Pages/Admin/Components/Button";
import TableRencanaStudi from "@/Pages/Admin/RencanaStudi/TableRencanaStudi";
import ModalRencanaStudi from "@/Pages/Admin/RencanaStudi/ModalRencanaStudi";
import SksMahasiswaTable from "@/Pages/Admin/RencanaStudi/SksMahasiswaTable";
import {
  useRencanaStudi,
  useStoreRencanaStudi,
  useUpdateRencanaStudi,
  useDeleteRencanaStudi,
} from "@/Utils/Hooks/useRencanaStudi";
import { useDosen } from "@/Utils/Hooks/useDosen";
import { useMahasiswa } from "@/Utils/Hooks/useMahasiswa";
import { useMatakuliah } from "@/Utils/Hooks/useMataKuliah";
import { useAuthStateContext } from "@/Utils/Contexts/AuthContext";
import { toastSuccess, toastError } from "@/Utils/Helpers/ToastHelpers";
import { confirmDelete } from "@/Utils/Helpers/SwalHelpers";

const same = (a, b) => String(a) === String(b);

const RencanaStudi = () => {
  const { user } = useAuthStateContext();
  const can = (perm) => user?.permission?.includes(perm);

  const { data: kelas = [], isLoading: l1 } = useRencanaStudi();
  const { data: dosenRes, isLoading: l2 } = useDosen();
  const { data: mhsRes, isLoading: l3 } = useMahasiswa();
  const { data: mkRes, isLoading: l4 } = useMatakuliah();

  const dosen = dosenRes?.data ?? [];
  const mahasiswa = mhsRes?.data ?? [];
  const mataKuliah = mkRes?.data ?? [];
  const isLoading = l1 || l2 || l3 || l4;

  const { mutate: store } = useStoreRencanaStudi();
  const { mutate: update } = useUpdateRencanaStudi();
  const { mutate: remove } = useDeleteRencanaStudi();

  const [selectedMhs, setSelectedMhs] = useState({});
  const [selectedDsn, setSelectedDsn] = useState({});
  const [isModalOpen, setModalOpen] = useState(false);

  // mata kuliah yang belum punya kelas (untuk dropdown tambah kelas)
  const mataKuliahBelumAdaKelas = mataKuliah.filter(
    (m) => !kelas.some((k) => same(k.mata_kuliah_id, m.id))
  );

  const getSks = (mkId) => mataKuliah.find((m) => same(m.id, mkId))?.sks || 0;

  const getTotalSksMahasiswa = (mhsId) =>
    kelas
      .filter((k) => (k.mahasiswa_ids ?? []).some((id) => same(id, mhsId)))
      .reduce((sum, k) => sum + getSks(k.mata_kuliah_id), 0);

  // total SKS yang diampu dosen; excludeKelasId dipakai agar kelas yang sedang diubah tidak terhitung dua kali
  const getTotalSksDosen = (dsnId, excludeKelasId = null) =>
    kelas
      .filter((k) => same(k.dosen_id, dsnId) && !same(k.id, excludeKelasId))
      .reduce((sum, k) => sum + getSks(k.mata_kuliah_id), 0);

  const handleAddMahasiswa = (kelasItem, mhsId) => {
    if (!mhsId) return toastError("Pilih mahasiswa terlebih dahulu");

    const mhs = mahasiswa.find((m) => same(m.id, mhsId));
    if (!mhs) return toastError("Mahasiswa tidak ditemukan");

    const enrolled = kelasItem.mahasiswa_ids ?? [];
    if (enrolled.some((id) => same(id, mhs.id))) {
      return toastError("Mahasiswa sudah terdaftar");
    }

    const sks = getSks(kelasItem.mata_kuliah_id);
    if (getTotalSksMahasiswa(mhs.id) + sks > (mhs.max_sks || 0)) {
      return toastError(`SKS melebihi batas maksimal (${mhs.max_sks || 0})`);
    }

    update(
      { id: kelasItem.id, data: { ...kelasItem, mahasiswa_ids: [...enrolled, mhs.id] } },
      {
        onSuccess: () => {
          toastSuccess("Mahasiswa ditambahkan");
          setSelectedMhs((prev) => ({ ...prev, [kelasItem.id]: "" }));
        },
      }
    );
  };

  const handleDeleteMahasiswa = (kelasItem, mhsId) => {
    confirmDelete(() =>
      update(
        {
          id: kelasItem.id,
          data: {
            ...kelasItem,
            mahasiswa_ids: (kelasItem.mahasiswa_ids ?? []).filter((id) => !same(id, mhsId)),
          },
        },
        { onSuccess: () => toastSuccess("Mahasiswa dihapus") }
      )
    );
  };

  const handleChangeDosen = (kelasItem) => {
    const dsnId = selectedDsn[kelasItem.id];
    if (!dsnId) return toastError("Pilih dosen terlebih dahulu");

    const dsn = dosen.find((d) => same(d.id, dsnId));
    if (!dsn) return toastError("Dosen tidak ditemukan");
    if (same(kelasItem.dosen_id, dsn.id)) return toastError("Dosen sudah menjadi pengampu");

    const sks = getSks(kelasItem.mata_kuliah_id);
    if (getTotalSksDosen(dsn.id, kelasItem.id) + sks > (dsn.max_sks || 0)) {
      return toastError(`Dosen melebihi batas maksimal SKS (${dsn.max_sks || 0})`);
    }

    update(
      { id: kelasItem.id, data: { ...kelasItem, dosen_id: dsn.id } },
      {
        onSuccess: () => {
          toastSuccess("Dosen diperbarui");
          setSelectedDsn((prev) => ({ ...prev, [kelasItem.id]: "" }));
        },
      }
    );
  };

  const handleDeleteKelas = (kelasId) => {
    confirmDelete(() =>
      remove(kelasId, { onSuccess: () => toastSuccess("Kelas dihapus") })
    );
  };

  // dipanggil modal dengan data form; modal ditutup lewat onSuccess
  const handleSubmit = (formData) => {
    const dsn = dosen.find((d) => same(d.id, formData.dosen_id));
    const mk = mataKuliah.find((m) => same(m.id, formData.mata_kuliah_id));
    if (!dsn || !mk) {
      toastError("Form tidak lengkap");
      return false;
    }

    // 1 mata kuliah hanya boleh punya 1 kelas/dosen pengampu
    if (kelas.some((k) => same(k.mata_kuliah_id, mk.id))) {
      toastError("Mata kuliah ini sudah memiliki dosen pengampu");
      return false;
    }

    if (getTotalSksDosen(dsn.id) + mk.sks > (dsn.max_sks || 0)) {
      toastError(`Dosen melebihi batas maksimal SKS (${dsn.max_sks || 0})`);
      return false;
    }

    store(
      { mata_kuliah_id: mk.id, dosen_id: dsn.id, mahasiswa_ids: [] },
      {
        onSuccess: () => {
          toastSuccess("Kelas ditambahkan");
          setModalOpen(false);
        },
      }
    );
    return false;
  };

  return (
    <>
      <Card>
        <div className="flex justify-between items-center mb-4">
          <Heading as="h2" className="mb-0 text-left">Rencana Studi</Heading>
          {can("rencana-studi.create") && (
            <Button onClick={() => setModalOpen(true)}>+ Tambah Kelas</Button>
          )}
        </div>

        {isLoading ? (
          <p className="text-center">Memuat data...</p>
        ) : (
          <TableRencanaStudi
            kelas={kelas}
            mahasiswa={mahasiswa}
            dosen={dosen}
            mataKuliah={mataKuliah}
            selectedMhs={selectedMhs}
            setSelectedMhs={setSelectedMhs}
            selectedDsn={selectedDsn}
            setSelectedDsn={setSelectedDsn}
            getTotalSksMahasiswa={getTotalSksMahasiswa}
            getTotalSksDosen={getTotalSksDosen}
            handleAddMahasiswa={handleAddMahasiswa}
            handleDeleteMahasiswa={handleDeleteMahasiswa}
            handleChangeDosen={handleChangeDosen}
            handleDeleteKelas={handleDeleteKelas}
            can={can}
          />
        )}
      </Card>

      {!isLoading && (
        <Card className="mt-6">
          <div className="flex justify-between items-center mb-4">
            <Heading as="h3" className="mb-0 text-left">Rekap SKS Mahasiswa</Heading>
          </div>
          <SksMahasiswaTable
            mahasiswa={mahasiswa}
            getTotalSksMahasiswa={getTotalSksMahasiswa}
          />
        </Card>
      )}

      <ModalRencanaStudi
        isOpen={isModalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={handleSubmit}
        dosen={dosen}
        mataKuliah={mataKuliahBelumAdaKelas}
        getTotalSksDosen={getTotalSksDosen}
      />
    </>
  );
};

export default RencanaStudi;