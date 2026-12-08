import { useState, useCallback } from "react";

/**
 * useToggle – boolean state with helpers.
 *
 * @param {boolean} initial  Initial value (default false).
 * @returns {[boolean, Function, Function]} [value, toggle, setValue]
 *   - toggle()      flips the value
 *   - setValue(b)   sets it explicitly
 */
export default function useToggle(initial = false) {
  const [value, setValue] = useState(Boolean(initial));
  const toggle = useCallback(() => setValue((v) => !v), []);
  return [value, toggle, setValue];
}
