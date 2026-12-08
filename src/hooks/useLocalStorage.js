import { useState, useEffect, useCallback } from "react";

/**
 * useLocalStorage – state that persists in window.localStorage.
 *
 * @param {string} key           Storage key.
 * @param {*}      initialValue  Fallback when nothing is stored (or JSON is invalid).
 * @returns {[*, Function, Function]} [value, setValue, remove]
 *
 * - Lazy initialisation reads storage once.
 * - Stays in sync across browser tabs through the "storage" event (cleaned up on unmount).
 * - All storage access is wrapped in try/catch (private mode, quota errors).
 */
export default function useLocalStorage(key, initialValue) {
  const read = useCallback(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item !== null ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const [value, setValue] = useState(read);

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      console.warn(`useLocalStorage: could not save "${key}"`, err);
    }
  }, [key, value]);

  useEffect(() => {
    const onStorage = (e) => {
      if (e.key !== key) return;
      try {
        setValue(e.newValue === null ? initialValue : JSON.parse(e.newValue));
      } catch {
        /* ignore malformed data */
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const remove = useCallback(() => {
    try {
      window.localStorage.removeItem(key);
    } catch {
      /* ignore */
    }
    setValue(initialValue);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return [value, setValue, remove];
}
