// Kontrol di atas tabel: search, sort by, sort order, dan jumlah data per halaman.
// Setiap perubahan mengembalikan halaman ke 1 (setPage(1)), seperti contoh materi.
const TableControls = ({
  search,
  setSearch,
  searchPlaceholder = "Cari...",
  sortBy,
  setSortBy,
  sortOptions = [],
  sortOrder,
  setSortOrder,
  limit,
  setLimit,
  setPage,
}) => (
  <div className="flex flex-wrap gap-2 mb-4">
    {/* Search */}
    <input
      type="text"
      placeholder={searchPlaceholder}
      aria-label="Cari"
      className="border px-3 py-1 rounded flex-grow"
      value={search}
      onChange={(e) => {
        setSearch(e.target.value);
        setPage(1);
      }}
    />

    {/* Sort By Field */}
    <select
      value={sortBy}
      aria-label="Urutkan berdasarkan"
      onChange={(e) => {
        setSortBy(e.target.value);
        setPage(1);
      }}
      className="border px-3 py-1 rounded"
    >
      {sortOptions.map((option) => (
        <option key={option.value} value={option.value}>
          Sort by {option.label}
        </option>
      ))}
    </select>

    {/* Sort Order */}
    <select
      value={sortOrder}
      aria-label="Arah urutan"
      onChange={(e) => {
        setSortOrder(e.target.value);
        setPage(1);
      }}
      className="border px-3 py-1 rounded"
    >
      <option value="asc">Asc</option>
      <option value="desc">Desc</option>
    </select>

    {/* Per Page */}
    <select
      value={limit}
      aria-label="Data per halaman"
      onChange={(e) => {
        setLimit(Number(e.target.value));
        setPage(1);
      }}
      className="border px-3 py-1 rounded"
    >
      <option value={5}>5 / halaman</option>
      <option value={10}>10 / halaman</option>
      <option value={25}>25 / halaman</option>
    </select>
  </div>
);

export default TableControls;
