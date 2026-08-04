import React, { useCallback, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { List } from 'react-window';

const ITEM_ROW_HEIGHT = 36;
const MAX_LIST_HEIGHT = 480;

function ItemRow({ index, style, ariaAttributes, items }) {
  const item = items[index];

  return (
    <li style={style} {...ariaAttributes}>
      <Link
        to={'/items/' + item.id}
        style={{
          display: 'block',
          padding: '8px 4px',
          lineHeight: '20px',
          textDecoration: 'none',
          color: '#2563eb',
        }}
      >
        {item.name}
      </Link>
    </li>
  );
}

function VirtualizedItemList({ items }) {
  const listHeight = Math.min(MAX_LIST_HEIGHT, items.length * ITEM_ROW_HEIGHT);
  const rowProps = useMemo(() => ({ items }), [items]);

  const rowKey = useCallback((index, rowData) => rowData.items[index].id, []);

  return (
    <List
      rowComponent={ItemRow}
      rowCount={items.length}
      rowHeight={ITEM_ROW_HEIGHT}
      rowProps={rowProps}
      rowKey={rowKey}
      overscanCount={5}
      style={{ height: listHeight, width: '100%' }}
      tagName="ul"
    />
  );
}

export default VirtualizedItemList;
