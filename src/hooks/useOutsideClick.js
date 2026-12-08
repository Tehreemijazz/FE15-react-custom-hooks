import { useEffect, useRef } from "react";

/**
 * useOutsideClick – calls `handler` when the user presses outside `ref.current`.
 *
 * @param {React.RefObject} ref      Ref attached to the element to watch.
 * @param {Function}        handler  Called with the original event.
 * @param {boolean}         enabled  Set false to detach listeners (default true).
 *
 * The latest handler is kept in a ref, so listeners are not re-attached on every render.
 * Cleanup: mousedown/touchstart listeners are removed on unmount or when disabled.
 */
export default function useOutsideClick(ref, handler, enabled = true) {
  const handlerRef = useRef(handler);
  handlerRef.current = handler;

  useEffect(() => {
    if (!enabled) return;
    const listener = (e) => {
      if (!ref.current || ref.current.contains(e.target)) return;
      handlerRef.current(e);
    };
    document.addEventListener("mousedown", listener);
    document.addEventListener("touchstart", listener);
    return () => {
      document.removeEventListener("mousedown", listener);
      document.removeEventListener("touchstart", listener);
    };
  }, [ref, enabled]);
}
