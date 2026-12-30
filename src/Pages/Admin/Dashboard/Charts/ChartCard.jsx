// Pembungkus 1 chart: judul, deskripsi singkat, dan status loading / data kosong
const ChartCard = ({ title, description, isLoading = false, isEmpty = false, children }) => (
  <section aria-label={title} className="bg-white rounded-2xl shadow p-6">
    <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
    {description && <p className="text-sm text-gray-500 mb-4">{description}</p>}

    <div className="h-72">
      {isLoading ? (
        <p className="h-full flex items-center justify-center text-gray-500">Memuat data...</p>
      ) : isEmpty ? (
        <p className="h-full flex items-center justify-center text-gray-500">Belum ada data.</p>
      ) : (
        children
      )}
    </div>
  </section>
);

export default ChartCard;
