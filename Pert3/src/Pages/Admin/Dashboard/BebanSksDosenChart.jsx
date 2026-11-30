import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const shorten = (text) => (text.length > 14 ? `${text.slice(0, 13)}…` : text);

const BebanSksDosenChart = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart
        data={data}
        layout="vertical"
        margin={{ top: 8, right: 16, left: 8, bottom: 0 }}
      >
        <CartesianGrid strokeDasharray="3 3" horizontal={false} />
        <XAxis type="number" allowDecimals={false} tick={{ fontSize: 12 }} />
        <YAxis
          type="category"
          dataKey="nama"
          width={90}
          tick={{ fontSize: 12 }}
          tickFormatter={shorten}
        />
        <Tooltip />
        <Legend />
        <Bar dataKey="sks" name="SKS Diampu" fill="#6366f1" radius={[0, 4, 4, 0]} />
        <Bar dataKey="max_sks" name="Batas Maksimal" fill="#c7d2fe" radius={[0, 4, 4, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default BebanSksDosenChart;
