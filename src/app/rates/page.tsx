'use client';

import { Search } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { RATE_CATEGORIES, type RateCategory, SAMPLE_RATES } from '../../data/rates';

export default function RatesPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | RateCategory>('All');

  const filtered = SAMPLE_RATES.filter((item) => {
    if (category !== 'All' && item.category !== category) return false;
    if (query.trim() && !item.name.toLowerCase().includes(query.trim().toLowerCase())) {
      return false;
    }
    return true;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#15803D]">
          Sample Rate Card
        </p>
        <h1 className="text-3xl font-bold text-[#1C1B1F] sm:text-4xl">Scrap Rates</h1>
        <p className="text-sm text-[#525866]">
          Sample data for demonstration. Rates vary by area and material condition.
        </p>
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative w-full sm:max-w-xs">
          <Search
            size={18}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#525866]"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search newspaper, AC, iron..."
            aria-label="Search scrap rates"
            className="w-full rounded-xl border border-[#E5EAE6] bg-white py-2.5 pl-10 pr-4 text-sm focus:border-[#12B857] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {RATE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                category === cat
                  ? 'bg-[#12B857] text-white'
                  : 'border border-[#E5EAE6] bg-white text-[#525866] hover:border-[#12B857]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-[#E5EAE6] bg-white p-8 text-center">
          <p className="text-[#525866]">No scrap items match your search.</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('All');
            }}
            className="mt-4 rounded-xl bg-[#1C1B1F] px-5 py-2.5 text-sm font-semibold text-white"
          >
            Show all items
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-[#E5EAE6] bg-white p-5 shadow-sm"
            >
              <div>
                <div className="overflow-hidden rounded-xl bg-[#FAFBF9]">
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={240}
                    height={240}
                    className="aspect-square w-full object-contain p-3"
                  />
                </div>
                <p className="mt-3 text-xs font-medium text-[#525866]">{item.category}</p>
                <h2 className="mt-0.5 text-lg font-bold text-[#1C1B1F]">{item.name}</h2>
                <p className="mt-1 text-xs text-[#525866]">{item.note}</p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-[#E5EAE6] pt-3">
                <span className="text-lg font-bold tabular-nums text-[#15803D]">
                  ₹{item.price} / {item.unit}
                </span>
                <Link
                  href="/book-pickup"
                  className="text-xs font-semibold text-[#1C1B1F] underline underline-offset-4 hover:text-[#12B857]"
                >
                  Book
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
