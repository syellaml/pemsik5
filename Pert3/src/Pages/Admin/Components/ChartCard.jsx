const ChartCard = ({ title, subtitle, isEmpty = false, className = "", children }) => {
  return (
    <div className={`bg-white rounded-lg shadow p-4 ${className}`}>
      <h3 className="font-semibold text-gray-800">{title}</h3>
      {subtitle && <p className="text-xs text-gray-500">{subtitle}</p>}

      {/* ResponsiveContainer butuh parent dengan tinggi pasti */}
      <div className="h-72 mt-3">
        {isEmpty ? (
          <div className="h-full flex items-center justify-center text-sm text-gray-400">
            Belum ada data
          </div>
        ) : (
          children
        )}
      </div>
    </div>
  );
};

export default ChartCard;