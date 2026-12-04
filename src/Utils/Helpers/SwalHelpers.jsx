import Swal from "sweetalert2";
import { getErrorMessage } from "@/Utils/Helpers/ErrorHelpers";

const baseConfirm = (
  { title, text, icon, confirmText, successTitle, successText = "" },
  onConfirm
) =>
  Swal.fire({
    title,
    text,
    icon,
    showCancelButton: true,
    confirmButtonText: confirmText,
    cancelButtonText: "Batal",
    reverseButtons: true,
  }).then(async (result) => {
    if (!result.isConfirmed) return false;

    try {
      // onConfirm boleh async (mis. panggilan API). Kalau gagal -> tampilkan error.
      await onConfirm();
    } catch (err) {
      Swal.fire("Gagal", getErrorMessage(err), "error");
      return false;
    }

    Swal.fire(successTitle, successText, "success");
    return true;
  });

export const confirmLogout = (onConfirm) =>
  baseConfirm(
    {
      title: "Yakin ingin logout?",
      icon: "warning",
      confirmText: "Ya, logout",
      successTitle: "Logout berhasil",
    },
    onConfirm
  );

export const confirmDelete = (
  onConfirm,
  text = "Data yang dihapus tidak dapat dikembalikan."
) =>
  baseConfirm(
    {
      title: "Yakin ingin menghapus data ini?",
      text,
      icon: "warning",
      confirmText: "Ya, hapus",
      successTitle: "Dihapus!",
      successText: "Data berhasil dihapus.",
    },
    onConfirm
  );

export const confirmUpdate = (onConfirm) =>
  baseConfirm(
    {
      title: "Simpan perubahan data ini?",
      icon: "question",
      confirmText: "Ya, simpan",
      successTitle: "Diperbarui!",
      successText: "Data berhasil diperbarui.",
    },
    onConfirm
  );