// Class input untuk form di modal (merah kalau ada error)
export const inputClass = (hasError, extra = "") =>
  `w-full px-4 py-2 mt-1 border rounded-lg focus:outline-none focus:ring-2 ${
    hasError
      ? "border-red-400 focus:ring-red-200"
      : "border-gray-300 focus:ring-blue-300"
  } ${extra}`;
