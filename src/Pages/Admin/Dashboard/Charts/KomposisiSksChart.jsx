import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

import ChartCard from "./ChartCard";

const COLORS = ["#2563eb", "#16a34a", "#f59e0b", "#dc2626", "#7c3aed", "#0891b2"];

// Chart 2: Pie (Donut) Chart - komposisi mata kuliah berdasarkan bobot SKS
const KomposisiSksChart = ({ data, isLoading }) => (
  <ChartCard
    title="Komposisi Mata Kuliah per SKS"
    description="Perbandingan jumlah mata kuliah berdasarkan bobot SKS"
    isLoading={isLoading}
    isEmpty={data.length === 0}
  >
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          innerRadius={55}
          outerRadius={95}
          paddingAngle={2}
          label={({ name, value }) => `${name}: ${value}`}
        >
          {data.map((entry, index) => (
            <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  </ChartCard>
);

export default KomposisiSksChart;
