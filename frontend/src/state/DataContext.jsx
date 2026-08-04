import React, { createContext, useCallback, useContext, useState } from 'react';
import { apiConfig } from '../config/appConfig';

const DataContext = createContext();

const defaultPagination = {
  page: 1,
  limit: 10,
  total: 0,
  totalPages: 0,
};

export function DataProvider({ children }) {
  const [items, setItems] = useState([]);
  const [pagination, setPagination] = useState(defaultPagination);
  const [isLoading, setIsLoading] = useState(false);

  const fetchItems = useCallback(async ({ signal, q = '', page = 1, limit = 10 } = {}) => {
    setIsLoading(true);

    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: String(limit),
      });

      if (q) {
        params.set('q', q);
      }

      const response = await fetch(`${apiConfig.baseUrl}/items?${params}`, { signal });

      if (!response.ok) {
        throw new Error('Failed to fetch items');
      }

      const json = await response.json();

      if (signal?.aborted) return;

      setItems(json.items);
      setPagination(json.pagination);
    } catch (error) {
      if (error.name !== 'AbortError') {
        throw error;
      }
    } finally {
      if (!signal?.aborted) {
        setIsLoading(false);
      }
    }
  }, []);

  return (
    <DataContext.Provider value={{ items, pagination, isLoading, fetchItems }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);
