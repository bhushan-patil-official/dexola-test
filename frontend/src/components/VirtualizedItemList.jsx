import React, { useCallback, useEffect, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import { List } from 'react-window';

const ROW_HEIGHT = 60;
const FOOTER_HEIGHT = 52;
const MAX_LIST_HEIGHT = 600;

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

const CATEGORY_PALETTES = [
  { bg: 'bg-amber-50', text: 'text-amber-800', dot: 'bg-amber-500' },
  { bg: 'bg-sky-50', text: 'text-sky-800', dot: 'bg-sky-500' },
  { bg: 'bg-rose-50', text: 'text-rose-800', dot: 'bg-rose-500' },
  { bg: 'bg-violet-50', text: 'text-violet-800', dot: 'bg-violet-500' },
  { bg: 'bg-teal-50', text: 'text-teal-800', dot: 'bg-teal-500' },
  { bg: 'bg-orange-50', text: 'text-orange-800', dot: 'bg-orange-500' },
];

function paletteFor(category) {
  let hash = 0;
  for (let i = 0; i < category.length; i += 1) {
    hash = (hash + category.charCodeAt(i) * (i + 1)) % CATEGORY_PALETTES.length;
  }
  return CATEGORY_PALETTES[hash];
}

function CategoryPill({ category }) {
  const palette = paletteFor(category);
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${palette.bg} ${palette.text}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${palette.dot}`} />
      {category}
    </span>
  );
}

function ItemRow({ index, style, ariaAttributes, items, hasMore, isLoadingMore, total }) {
  if (index === items.length) {
    return (
      <li style={style} {...ariaAttributes} className="flex items-center justify-center">
        {isLoadingMore && (
          <span className="flex items-center gap-2 text-sm text-ink-500">
            <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-ink-300 border-t-moss-600" />
            Loading more…
          </span>
        )}
        {!isLoadingMore && !hasMore && items.length > 0 && (
          <span className="text-xs uppercase tracking-[0.14em] text-ink-400">
            End of catalogue · {total} item{total === 1 ? '' : 's'}
          </span>
        )}
      </li>
    );
  }

  const item = items[index];

  return (
    <li style={style} {...ariaAttributes}>
      <Link
        to={'/items/' + item.id}
        className="group flex h-full items-center justify-between gap-4 border-b border-ink-100 px-1 transition-colors hover:bg-moss-50/60"
      >
        <span className="flex min-w-0 items-center gap-4">
          <span className="hidden w-8 shrink-0 font-mono text-sm text-ink-300 tabular sm:block">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="min-w-0">
            <span className="block truncate text-[15px] font-medium text-ink-900 group-hover:text-moss-800">
              {item.name}
            </span>
            <span className="mt-1 block sm:hidden">
              <CategoryPill category={item.category} />
            </span>
          </span>
        </span>

        <span className="flex shrink-0 items-center gap-6">
          <span className="hidden sm:block">
            <CategoryPill category={item.category} />
          </span>
          <span className="w-20 text-right tabular text-[15px] font-semibold text-ink-900">
            {currency.format(item.price)}
          </span>
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            fill="none"
            className="h-3.5 w-3.5 shrink-0 text-ink-300 transition-transform group-hover:translate-x-0.5 group-hover:text-moss-600"
          >
            <path d="M6 3l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </Link>
    </li>
  );
}

function VirtualizedItemList({ items, hasMore, isLoadingMore, total, onLoadMore }) {
  const rowCount = items.length + 1;
  const listHeight = Math.min(MAX_LIST_HEIGHT, items.length * ROW_HEIGHT + FOOTER_HEIGHT);
  const requestedMoreRef = useRef(false);

  const rowProps = useMemo(
    () => ({ items, hasMore, isLoadingMore, total }),
    [items, hasMore, isLoadingMore, total]
  );

  const rowHeight = useCallback(
    (index) => (index === items.length ? FOOTER_HEIGHT : ROW_HEIGHT),
    [items.length]
  );

  const rowKey = useCallback(
    (index, rowData) => (index === rowData.items.length ? 'footer' : rowData.items[index].id),
    []
  );

  const handleRowsRendered = useCallback(
    (visibleRows) => {
      if (visibleRows.stopIndex < items.length) return;
      if (!hasMore || isLoadingMore) return;
      if (requestedMoreRef.current) return;

      requestedMoreRef.current = true;
      onLoadMore();
    },
    [items.length, hasMore, isLoadingMore, onLoadMore]
  );

  useEffect(() => {
    if (!isLoadingMore) {
      requestedMoreRef.current = false;
    }
  }, [isLoadingMore]);

  return (
    <List
      rowComponent={ItemRow}
      rowCount={rowCount}
      rowHeight={rowHeight}
      rowProps={rowProps}
      rowKey={rowKey}
      onRowsRendered={handleRowsRendered}
      overscanCount={6}
      style={{ height: listHeight, width: '100%' }}
      tagName="ul"
    />
  );
}

export default VirtualizedItemList;
