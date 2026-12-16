// Ubah state halaman -> query string json-server (_page, _limit, _sort, _order, q)
export const buildListParams = ({ page, limit, search, sortBy, sortOrder }) => {
  const params = { _page: page, _limit: limit };

  if (sortBy) {
    params._sort = sortBy;
    params._order = sortOrder;
  }
  if (search) params.q = search; // pencarian teks (full-text) bawaan json-server

  return params;
};

// json-server mengirim jumlah seluruh data lewat header X-Total-Count
export const parsePaginated = (res) => ({
  items: res?.data ?? [],
  total: Number(res?.headers?.["x-total-count"] ?? res?.data?.length ?? 0),
});

// Bentuk hasil hook paginasi: { data, total, isLoading, ... } (seperti contoh materi: result.total)
export const toPaginatedResult = (query) => ({
  data: query.data?.items ?? [],
  total: query.data?.total ?? 0,
  isLoading: query.isLoading,
  isFetching: query.isFetching,
  isPlaceholderData: query.isPlaceholderData,
  refetch: query.refetch,
});
