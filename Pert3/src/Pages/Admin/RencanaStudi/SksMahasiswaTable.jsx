const SksMahasiswaTable = ({ mahasiswa = [], getTotalSksMahasiswa }) => {
  if (mahasiswa.length === 0) {
    return <p className="text-center text-gray-500 py-6">Belum ada mahasiswa</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm text-gray-700">
        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="py-2 px-4 text-left">No</th>
            <th className="py-2 px-4 text-left">Nama</th>
            <th className="py-2 px-4 text-left">NIM</th>
            <th className="py-2 px-4 text-center">SKS Diambil</th>
            <th className="py-2 px-4 text-center">Maks SKS</th>
            <th className="py-2 px-4 text-center">Sisa</th>
          </tr>
        </thead>
        <tbody>
          {mahasiswa.map((m, index) => {
            const total = getTotalSksMahasiswa(m.id);
            const max = m.max_sks || 0;
            const sisa = Math.max(max - total, 0);

            return (
              <tr key={m.id} className={index % 2 === 0 ? "bg-white" : "bg-gray-100"}>
                <td className="py-2 px-4">{index + 1}</td>
                <td className="py-2 px-4">{m.nama}</td>
                <td className="py-2 px-4">{m.nim}</td>
                <td
                  className={`py-2 px-4 text-center ${
                    total > max ? "text-red-600 font-semibold" : ""
                  }`}
                >
                  {total}
                </td>
                <td className="py-2 px-4 text-center">{max}</td>
                <td className="py-2 px-4 text-center">{sisa}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default SksMahasiswaTable;
