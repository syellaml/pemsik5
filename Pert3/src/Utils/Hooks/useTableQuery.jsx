import { useState, useEffect } from "react";

export const useTableQuery = ({
  defaultSortBy,
  defaultSortOrder = "asc",
  defaultLimit = 5,
}) => {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(defaultLimit);
  const [sortBy, setSortBy] = useState(defaultSortBy);
  const [sortOrder, setSortOrder] = useState(defaultSortOrder);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  // tunggu 400 ms setelah berhenti mengetik, supaya tidak request di setiap huruf
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, 400);
    return () => clearTimeout(timer);
  }, [search]);

  // setiap filter berubah, kembali ke halaman 1
  const resetPageThen = (setter) => (value) => {
    setter(value);
    setPage(1);
  };

  return {
    page,
    setPage,
    limit,
    query: {
      q: debouncedSearch || undefined,
      _sort: sortBy,
      _order: sortOrder,
      _page: page,
      _limit: limit,
    },
    toolbarProps: {
      search,
      onSearchChange: setSearch,
      sortBy,
      onSortByChange: resetPageThen(setSortBy),
      sortOrder,
      onSortOrderChange: resetPageThen(setSortOrder),
      limit,
      onLimitChange: resetPageThen(setLimit),
    },
  };
};