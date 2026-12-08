import { useState, useEffect } from "react";

/**
 * useDebounce – returns a copy of `value` that only updates after
 * `delay` ms have passed without `value` changing.
 *
 * @param {*}      value  The value to debounce.
 * @param {number} delay  Delay in milliseconds (default 500).
 * @returns {*} The debounced value.
 *
 * Cleanup: the pending timer is cleared whenever value/delay changes
 * or the component unmounts.
 */
export default function useDebounce(value, delay = 500) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);

  return debounced;
}
