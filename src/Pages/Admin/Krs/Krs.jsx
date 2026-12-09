import { useEffect, useState } from "react";

import Card from "@/Pages/Admin/Components/Card";
import Heading from "@/Pages/Admin/Components/Heading";

import { getAllMataKuliah } from "@/Utils/Apis/MataKuliahApi";
import { getAllDosen } from "@/Utils/Apis/DosenApi";
import { useAuthStateContext } from "@/Utils/Contexts/AuthContext";
import { toastError } from "@/Utils/Helpers/ToastHelpers";
import { getErrorMessage } from "@/Utils/Helpers/ErrorHelpers";

const Krs = () => {
  const { can } = useAuthStateContext();
  const [mataKuliah, setMataKuliah] = useState([]);
  const [dosen, setDosen] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [resMk, resDosen] = await Promise.all([getAllMataKuliah(), getAllDosen()]);
        setMataKuliah(resMk.data);
        setDosen(resDosen.data);
      } catch (err) {
        toastError(getErrorMessage(err));
      } finally {
        setLoading(false);
      }
    };

    if (can("krs.read")) fetchData();
    else setLoading(false);
  }, []);

  const dosenMap = Object.fromEntries(dosen.map((d) => [d.id, d]));
  const totalSks = mataKuliah.reduce((total, mk) => total + mk.sks, 0);

  return (
    <Card>
      <Heading as="h2" className="mb-6 text-left">Kartu Rencana Studi (KRS)</Heading>

      {!can("krs.read") ? (
        <p className="text-gray-500">Anda tidak memiliki izin melihat data KRS.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-gray-700">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="py-3 px-4 text-left">Kode</th>
                <th className="py-3 px-4 text-left">Mata Kuliah</th>
                <th className="py-3 px-4 text-center">SKS</th>
                <th className="py-3 px-4 text-center">Semester</th>
                <th className="py-3 px-4 text-left">Dosen Pengampu</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="5" className="py-8 text-center text-gray-500">Memuat data...</td>
                </tr>
              ) : (
                mataKuliah.map((mk, index) => (
                  <tr key={mk.id} className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}>
                    <td className="py-3 px-4">{mk.kode}</td>
                    <td className="py-3 px-4">{mk.nama}</td>
                    <td className="py-3 px-4 text-center">{mk.sks}</td>
                    <td className="py-3 px-4 text-center">{mk.semester}</td>
                    <td className="py-3 px-4">{dosenMap[mk.dosenId]?.nama ?? "-"}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
          {!loading && <p className="mt-4 text-sm font-medium">Total SKS: {totalSks}</p>}
        </div>
      )}
    </Card>
  );
};

export default Krs;