import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import ChartCard from "./ChartCard";

// Chart 1: Bar Chart - jumlah mahasiswa per kelompok
const MahasiswaKelompokChart = ({ data, isLoading }) => (
  <ChartCard
    title="Mahasiswa per Kelompok"
    description="Jumlah mahasiswa pada setiap kelompok kelas"
    isLoading={isLoading}
    isEmpty={data.length === 0}
  >
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="kelompok" tick={{ fontSize: 12 }} />
        <YAxis allowDecimals={false} />
        <Tooltip />
        <Bar dataKey="jumlah" name="Jumlah Mahasiswa" fill="#2563eb" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  </ChartCard>
);

export default MahasiswaKelompokChart;
