import React from 'react';

function SearchBar({ value, onChange, placeholder = 'Search items...' }) {
  return (
    <input
      type="search"
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      aria-label="Search items"
      style={{
        width: '100%',
        maxWidth: 400,
        padding: '8px 12px',
        marginBottom: 16,
        border: '1px solid #ddd',
        borderRadius: 4,
      }}
    />
  );
}

export default SearchBar;
