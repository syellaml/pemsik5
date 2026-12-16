import { useEffect, useState } from "react";

// Menunda perubahan nilai (mis. teks pencarian) supaya tidak request di setiap ketikan
export const useDebounce = (value, delay = 400) => {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
};
