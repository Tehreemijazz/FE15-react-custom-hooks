import { useRef, useEffect } from "react";

/**
 * usePrevious – returns the value from the previous render.
 *
 * @param {*} value  Any value to track.
 * @returns {*} Previous value (undefined on the first render).
 *
 * The ref is updated in an effect, i.e. after render, so during render
 * it still holds the old value.
 */
export default function usePrevious(value) {
  const ref = useRef();
  useEffect(() => {
    ref.current = value;
  }, [value]);
  return ref.current;
}
