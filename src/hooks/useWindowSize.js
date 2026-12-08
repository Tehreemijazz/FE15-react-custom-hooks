import { useState, useEffect } from "react";

const getSize = () => ({ width: window.innerWidth, height: window.innerHeight });

/**
 * useWindowSize – tracks the browser window dimensions.
 *
 * @returns {{width: number, height: number}} Current inner width and height in px.
 *
 * Cleanup: the resize listener is removed on unmount.
 */
export default function useWindowSize() {
  const [size, setSize] = useState(getSize);

  useEffect(() => {
    const onResize = () => setSize(getSize());
    window.addEventListener("resize", onResize);
    onResize(); // sync once in case size changed before the effect ran
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return size;
}
