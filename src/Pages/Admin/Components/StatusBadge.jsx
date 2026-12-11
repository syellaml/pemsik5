const StatusBadge = ({ active, activeText = "Aktif", inactiveText = "Tidak Aktif" }) => (
  <span
    className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
      active ? "bg-green-100 text-green-700" : "bg-gray-200 text-gray-600"
    }`}
  >
    {active ? activeText : inactiveText}
  </span>
);

export default StatusBadge;
