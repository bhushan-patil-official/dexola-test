import { useEffect, useState } from 'react';

/**
 * Delays propagating a fast-changing value until it stays stable for delayMs.
 * Used for search input so we don't hit the API on every keystroke.
 */
export function useDebounce(value, delayMs) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timerId = setTimeout(() => setDebouncedValue(value), delayMs);

    return () => clearTimeout(timerId);
  }, [value, delayMs]);

  return debouncedValue;
}
