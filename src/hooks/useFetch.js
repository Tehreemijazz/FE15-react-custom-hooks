import { useState, useEffect, useCallback, useRef } from "react";

/**
 * useFetch – fetch JSON from an API with loading and error handling.
 *
 * @param {string|null} url      Request URL. Pass null/"" to skip fetching.
 * @param {object}      options  Standard fetch options (method, headers, ...).
 * @returns {{data: *, loading: boolean, error: Error|null, refetch: Function}}
 *
 * - HTTP errors (non-2xx) are turned into an Error.
 * - The in-flight request is aborted on unmount or when the URL changes,
 *   which also prevents state updates on unmounted components and race conditions.
 */
export default function useFetch(url, options) {
  const [state, setState] = useState({ data: null, loading: !!url, error: null });
  const [tick, setTick] = useState(0);
  const optionsRef = useRef(options);
  optionsRef.current = options;

  useEffect(() => {
    if (!url) {
      setState({ data: null, loading: false, error: null });
      return;
    }
    const controller = new AbortController();
    setState((s) => ({ ...s, loading: true, error: null }));

    (async () => {
      try {
        const res = await fetch(url, { ...optionsRef.current, signal: controller.signal });
        if (!res.ok) throw new Error(`Request failed: ${res.status} ${res.statusText}`);
        const data = await res.json();
        setState({ data, loading: false, error: null });
      } catch (err) {
        if (err.name === "AbortError") return; // cancelled – ignore
        setState({ data: null, loading: false, error: err });
      }
    })();

    return () => controller.abort();
  }, [url, tick]);

  const refetch = useCallback(() => setTick((t) => t + 1), []);

  return { ...state, refetch };
}
