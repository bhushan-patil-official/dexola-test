import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PaginationControls from '../components/PaginationControls';
import SearchBar from '../components/SearchBar';
import { useDebounce } from '../hooks/useDebounce';
import { useData } from '../state/DataContext';

const PAGE_SIZE = 10;
const SEARCH_DEBOUNCE_MS = 300;

function Items() {
  const { items, pagination, isLoading, fetchItems } = useData();
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const debouncedSearchQuery = useDebounce(searchQuery, SEARCH_DEBOUNCE_MS);

  useEffect(() => {
    const abortController = new AbortController();

    fetchItems({
      signal: abortController.signal,
      q: debouncedSearchQuery,
      page,
      limit: PAGE_SIZE,
    }).catch((error) => {
      if (error.name !== 'AbortError') {
        console.error(error);
      }
    });

    return () => {
      abortController.abort();
    };
  }, [fetchItems, debouncedSearchQuery, page]);

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
    setPage(1);
  };

  const handlePageChange = (nextPage) => {
    setPage(nextPage);
  };

  const showEmptyState = !isLoading && items.length === 0;

  return (
    <div style={{ padding: 16 }}>
      <SearchBar value={searchQuery} onChange={handleSearchChange} />

      {isLoading && <p>Loading...</p>}

      {showEmptyState && <p>No items found.</p>}

      {!isLoading && items.length > 0 && (
        <>
          <ul>
            {items.map((item) => (
              <li key={item.id}>
                <Link to={'/items/' + item.id}>{item.name}</Link>
              </li>
            ))}
          </ul>

          <PaginationControls
            page={pagination.page}
            totalPages={pagination.totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </div>
  );
}

export default Items;
