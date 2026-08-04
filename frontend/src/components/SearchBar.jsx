import React from 'react';

function SearchBar({ value, onChange, placeholder = 'Search the catalogue…' }) {
  return (
    <div className="group relative w-full max-w-sm">
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="none"
        className="pointer-events-none absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400 transition-colors group-focus-within:text-moss-600"
      >
        <circle cx="8.5" cy="8.5" r="6" stroke="currentColor" strokeWidth="1.5" />
        <path d="M17 17l-4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      <input
        type="search"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        aria-label="Search items"
        className="w-full border-b border-ink-300 bg-transparent py-2 pl-6 text-[15px] text-ink-900 placeholder:text-ink-400 focus:border-moss-600 focus:outline-none"
      />
    </div>
  );
}

export default SearchBar;
