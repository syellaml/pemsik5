import { PieChart, Pie, Tooltip, Legend, ResponsiveContainer } from "recharts";

// warna diambil dari properti `fill` di tiap item data
const PenempatanChart = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          innerRadius={60}
          outerRadius={95}
          paddingAngle={3}
          label={({ name, value }) => `${name}: ${value}`}
        />
        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
};

export default PenempatanChart;