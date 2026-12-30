import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import ChartCard from "./ChartCard";

// Chart 3: Horizontal Bar Chart - total SKS yang diajar tiap dosen
const BebanDosenChart = ({ data, isLoading }) => (
  <ChartCard
    title="Beban SKS Dosen"
    description="Total SKS dari seluruh kelas yang diajar setiap dosen"
    isLoading={isLoading}
    isEmpty={data.length === 0}
  >
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} layout="vertical" margin={{ top: 8, right: 16, left: 8, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" horizontal={false} />
        <XAxis type="number" allowDecimals={false} />
        <YAxis type="category" dataKey="dosen" width={180} tick={{ fontSize: 12 }} />
        <Tooltip />
        <Bar dataKey="sks" name="Total SKS" fill="#16a34a" radius={[0, 4, 4, 0]} />
      </BarChart>
    </ResponsiveContainer>
  </ChartCard>
);

export default BebanDosenChart;
