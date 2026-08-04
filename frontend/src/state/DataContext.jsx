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
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  // append: false replaces the list (new search / first page),
  // append: true accumulates rows onto the end, powering infinite scroll.
  const fetchItems = useCallback(async ({ signal, q = '', page = 1, limit = 10, append = false } = {}) => {
    if (append) {
      setIsLoadingMore(true);
    } else {
      setIsLoading(true);
    }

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

      setItems((prev) => (append ? [...prev, ...json.items] : json.items));
      setPagination(json.pagination);
    } catch (error) {
      if (error.name !== 'AbortError') {
        throw error;
      }
    } finally {
      if (!signal?.aborted) {
        setIsLoading(false);
        setIsLoadingMore(false);
      }
    }
  }, []);

  return (
    <DataContext.Provider value={{ items, pagination, isLoading, isLoadingMore, fetchItems }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);
