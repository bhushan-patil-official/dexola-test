import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Items from './Items';
import ItemDetail from './ItemDetail';
import { DataProvider } from '../state/DataContext';

function App() {
  return (
    <DataProvider>
      <div className="min-h-screen bg-ink-50">
        <header className="border-b border-ink-200 bg-ink-50/90 backdrop-blur">
          <div className="mx-auto flex w-full max-w-3xl items-center gap-3 px-6 py-5">
            <Link to="/" className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-ink-900 font-mono text-sm text-ink-50">
                C
              </span>
              <span className="text-lg font-semibold tracking-tight text-ink-900">
                Catalogue
              </span>
            </Link>
          </div>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<Items />} />
            <Route path="/items/:id" element={<ItemDetail />} />
          </Routes>
        </main>
      </div>
    </DataProvider>
  );
}

export default App;