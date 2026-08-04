import React from 'react';
import { useStats } from '../hooks/useStats';

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

function Stat({ label, value }) {
  return (
    <div className="flex items-baseline gap-2">
      <span className="font-mono text-2xl text-ink-900 tabular">{value}</span>
      <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-500">
        {label}
      </span>
    </div>
  );
}

function StatsBar() {
  const stats = useStats();

  return (
    <div className="flex flex-wrap items-baseline gap-x-10 gap-y-3 border-b border-ink-200 pb-6">
      <Stat label="Pieces" value={stats ? stats.total : '—'} />
      <Stat
        label="Average price"
        value={stats ? currency.format(stats.averagePrice) : '—'}
      />
    </div>
  );
}

export default StatsBar;
