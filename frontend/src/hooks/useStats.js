import { useEffect, useState } from 'react';
import { apiConfig } from '../config/appConfig';

/**
 * Pulls the catalogue-wide summary (total count, average price) from
 * /api/stats — independent of the paginated /api/items list above it.
 */
export function useStats() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch(`${apiConfig.baseUrl}/stats`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(res)))
      .then(setStats)
      .catch((error) => {
        if (error.name !== 'AbortError') {
          console.error(error);
        }
      });

    return () => controller.abort();
  }, []);

  return stats;
}
