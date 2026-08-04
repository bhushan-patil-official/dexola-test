import React, { useCallback, useEffect, useRef, useState } from 'react';
import SearchBar from '../components/SearchBar';
import StatsBar from '../components/StatsBar';
import VirtualizedItemList from '../components/VirtualizedItemList';
import { useDebounce } from '../hooks/useDebounce';
import { useData } from '../state/DataContext';

const PAGE_SIZE = 10;
const SEARCH_DEBOUNCE_MS = 300;

function SkeletonRows() {
  return (
    <ul className="divide-y divide-ink-100">
      {Array.from({ length: 6 }).map((_, index) => (
        <li key={index} className="flex h-[60px] items-center justify-between gap-4 px-1">
          <div className="h-3 w-40 animate-pulse rounded bg-ink-100" />
          <div className="flex items-center gap-6">
            <div className="h-5 w-20 animate-pulse rounded-full bg-ink-100" />
            <div className="h-3 w-12 animate-pulse rounded bg-ink-100" />
          </div>
        </li>
      ))}
    </ul>
  );
}

function EmptyState({ query }) {
  return (
    <div className="flex flex-col items-center gap-2 py-20 text-center">
      <span className="text-xl font-semibold text-ink-700">Nothing turned up</span>
      <p className="max-w-xs text-sm text-ink-500">
        {query ? (
          <>No items match “{query}”. Try a different search term.</>
        ) : (
          <>The catalogue is empty right now.</>
        )}
      </p>
    </div>
  );
}

function Items() {
  const { items, pagination, isLoading, isLoadingMore, fetchItems } = useData();
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearchQuery = useDebounce(searchQuery, SEARCH_DEBOUNCE_MS);
  const loadMoreControllerRef = useRef(null);

  useEffect(() => {
    const abortController = new AbortController();
    loadMoreControllerRef.current?.abort();

    fetchItems({
      signal: abortController.signal,
      q: debouncedSearchQuery,
      page: 1,
      limit: PAGE_SIZE,
      append: false,
    }).catch((error) => {
      if (error.name !== 'AbortError') {
        console.error(error);
      }
    });

    return () => abortController.abort();
  }, [fetchItems, debouncedSearchQuery]);

  const handleLoadMore = useCallback(() => {
    const controller = new AbortController();
    loadMoreControllerRef.current = controller;

    fetchItems({
      signal: controller.signal,
      q: debouncedSearchQuery,
      page: pagination.page + 1,
      limit: PAGE_SIZE,
      append: true,
    }).catch((error) => {
      if (error.name !== 'AbortError') {
        console.error(error);
      }
    });
  }, [fetchItems, debouncedSearchQuery, pagination.page]);

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
  };

  const hasMore = pagination.totalPages > 0 && pagination.page < pagination.totalPages;
  const showEmptyState = !isLoading && items.length === 0;
  const showList = !isLoading && items.length > 0;

  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-10">
      <div className="mb-8">
        <StatsBar />
      </div>

      <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <SearchBar value={searchQuery} onChange={handleSearchChange} />
        {showList && (
          <span className="text-xs uppercase tracking-[0.14em] text-ink-500">
            Showing {items.length} of {pagination.total}
          </span>
        )}
      </div>

      {isLoading && <SkeletonRows />}

      {showEmptyState && <EmptyState query={debouncedSearchQuery} />}

      {showList && (
        <VirtualizedItemList
          items={items}
          hasMore={hasMore}
          isLoadingMore={isLoadingMore}
          total={pagination.total}
          onLoadMore={handleLoadMore}
        />
      )}
    </div>
  );
}

export default Items;
