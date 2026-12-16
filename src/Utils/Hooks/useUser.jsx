import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { getAllUser, patchUser } from "@/Utils/Apis/UserApi";
import { buildListParams, parsePaginated, toPaginatedResult } from "@/Utils/Helpers/PaginationHelpers";

export const userKeys = {
  all: ["user"],
  list: () => [...userKeys.all, "list"],
  paginated: (params) => [...userKeys.all, "paginated", params],
};

export const useUsers = (options = {}) =>
  useQuery({
    queryKey: userKeys.list(),
    queryFn: () => getAllUser(),
    // select: ubah data sebelum dipakai halaman (password dibuang dari tampilan)
    select: (res) => (res?.data ?? []).map(({ password: _password, ...rest }) => rest),
    ...options,
  });

// Daftar user per halaman. Password dibuang dari data yang dipakai halaman.
export const useUsersPaginated = (params, options = {}) =>
  toPaginatedResult(
    useQuery({
      queryKey: userKeys.paginated(params),
      queryFn: () => getAllUser(buildListParams(params)),
      select: (res) => {
        const { items, total } = parsePaginated(res);
        return { items: items.map(({ password: _password, ...rest }) => rest), total };
      },
      placeholderData: keepPreviousData,
      ...options,
    })
  );

// data = { role, permission }
export const usePatchUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, data }) => (await patchUser(id, data)).data,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: userKeys.all }),
  });
};
