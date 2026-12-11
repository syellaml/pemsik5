import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { getAllUser, patchUser } from "@/Utils/Apis/UserApi";

export const userKeys = {
  all: ["user"],
  list: () => [...userKeys.all, "list"],
};

export const useUsers = (options = {}) =>
  useQuery({
    queryKey: userKeys.list(),
    queryFn: getAllUser,
    // select: ubah data sebelum dipakai halaman (password dibuang dari tampilan)
    select: (res) => (res?.data ?? []).map(({ password: _password, ...rest }) => rest),
    ...options,
  });

// data = { role, permission }
export const usePatchUser = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, data }) => (await patchUser(id, data)).data,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: userKeys.all }),
  });
};
