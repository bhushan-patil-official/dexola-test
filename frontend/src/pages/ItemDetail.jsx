import React, { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

function BackLink() {
  return (
    <Link
      to="/"
      className="inline-flex items-center gap-1.5 text-sm text-ink-500 transition-colors hover:text-moss-700"
    >
      <svg aria-hidden="true" viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5">
        <path d="M10 3L5 8l5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      All items
    </Link>
  );
}

function DetailSkeleton() {
  return (
    <div className="mx-auto w-full max-w-2xl px-6 py-10">
      <div className="h-4 w-20 animate-pulse rounded bg-ink-100" />
      <div className="mt-8 h-9 w-2/3 animate-pulse rounded bg-ink-100" />
      <div className="mt-4 h-5 w-24 animate-pulse rounded-full bg-ink-100" />
      <div className="mt-10 h-32 animate-pulse rounded bg-ink-100" />
    </div>
  );
}

function ItemDetail() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const controller = new AbortController();
    setItem(null);
    setNotFound(false);

    fetch('/api/items/' + id, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(res)))
      .then(setItem)
      .catch((error) => {
        if (error.name === 'AbortError') return;
        setNotFound(true);
      });

    return () => controller.abort();
  }, [id]);

  useEffect(() => {
    if (!notFound) return;
    const timer = setTimeout(() => navigate('/'), 1500);
    return () => clearTimeout(timer);
  }, [notFound, navigate]);

  if (notFound) {
    return (
      <div className="mx-auto w-full max-w-2xl px-6 py-10">
        <BackLink />
        <p className="mt-8 text-sm text-ink-500">Couldn’t find that item — heading back…</p>
      </div>
    );
  }

  if (!item) return <DetailSkeleton />;

  return (
    <div className="mx-auto w-full max-w-2xl px-6 py-10">
      <BackLink />

      <div className="mt-8 flex items-start justify-between gap-6">
        <div>
          <h1 className="text-3xl font-semibold leading-tight text-ink-900">{item.name}</h1>
          <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-moss-50 px-2.5 py-0.5 text-xs font-medium text-moss-700">
            <span className="h-1.5 w-1.5 rounded-full bg-moss-500" />
            {item.category}
          </span>
        </div>
        <span className="shrink-0 font-mono text-3xl tabular text-ink-900">
          {currency.format(item.price)}
        </span>
      </div>

      <dl className="mt-10 divide-y divide-ink-100 border-y border-ink-100 text-sm">
        <div className="flex items-center justify-between py-3">
          <dt className="text-ink-500">Item ID</dt>
          <dd className="tabular text-ink-900">#{String(item.id).padStart(4, '0')}</dd>
        </div>
        <div className="flex items-center justify-between py-3">
          <dt className="text-ink-500">Category</dt>
          <dd className="text-ink-900">{item.category}</dd>
        </div>
        <div className="flex items-center justify-between py-3">
          <dt className="text-ink-500">Price</dt>
          <dd className="tabular text-ink-900">{currency.format(item.price)}</dd>
        </div>
      </dl>
    </div>
  );
}

export default ItemDetail;