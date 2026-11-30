import {
  useQuery,
  useMutation,
  useQueryClient,
  keepPreviousData,
} from "@tanstack/react-query";
import { getUsers, updateUserRolePermission } from "@/Utils/Apis/UserApi";
import { toastSuccess, toastError } from "@/Utils/Helpers/ToastHelpers";

export const useUsers = (query = {}) =>
  useQuery({
    queryKey: ["users", "list", query],
    queryFn: () => getUsers(query),
    select: (res) => ({
      data: res?.data ?? [],
      total: parseInt(res?.headers?.["x-total-count"] ?? "0", 10),
    }),
    placeholderData: keepPreviousData,
  });

export const useUpdateUserRolePermission = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }) => updateUserRolePermission(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      toastSuccess("Role & Permission berhasil diperbarui!");
    },
    onError: () => toastError("Gagal memperbarui Role & Permission"),
  });
};