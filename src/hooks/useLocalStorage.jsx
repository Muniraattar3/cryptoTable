import { useEffect, useState } from "react";

export default function useLocalStorae(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw != null ? JSON.parse(raw) : initialValue;
    } catch {
      return initialValue;
    }
  });


 useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* ignore write errors (private mode, etc) */
    }
  }, [key, value]);

  return [value, setValue];
}