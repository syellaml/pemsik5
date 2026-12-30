import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import ChartCard from "./ChartCard";

// Chart 4: Line Chart - jumlah kelas pada tiap hari
const KelasHariChart = ({ data, isLoading }) => (
  <ChartCard
    title="Jadwal Kelas per Hari"
    description="Jumlah kelas yang berlangsung pada setiap hari"
    isLoading={isLoading}
    isEmpty={data.every((item) => item.jumlah === 0)}
  >
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data} margin={{ top: 8, right: 16, left: -16, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="hari" tick={{ fontSize: 12 }} />
        <YAxis allowDecimals={false} />
        <Tooltip />
        <Line
          type="monotone"
          dataKey="jumlah"
          name="Jumlah Kelas"
          stroke="#f59e0b"
          strokeWidth={3}
          dot={{ r: 4 }}
          activeDot={{ r: 6 }}
        />
      </LineChart>
    </ResponsiveContainer>
  </ChartCard>
);

export default KelasHariChart;
