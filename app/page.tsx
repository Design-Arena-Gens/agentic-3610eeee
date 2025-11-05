"use client";

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import type { LawDocument, LawCategory } from '../types';

const CATEGORIES: { label: string; value: LawCategory | 'all' }[] = [
  { label: 'All', value: 'all' },
  { label: 'Acts', value: 'Act' },
  { label: 'Standards (Ind AS)', value: 'Ind AS' },
  { label: 'Standards (AS)', value: 'AS' },
  { label: 'Rules & Notifications', value: 'Rule' },
  { label: 'Guidance Notes', value: 'Guidance' },
  { label: 'Regulations', value: 'Regulation' },
];

export default function HomePage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<LawCategory | 'all'>('all');
  const [year, setYear] = useState<string>('');
  const [results, setResults] = useState<LawDocument[]>([]);
  const [loading, setLoading] = useState(false);

  const params = useMemo(() => {
    const p = new URLSearchParams();
    if (query.trim()) p.set('q', query.trim());
    if (category !== 'all') p.set('category', category);
    if (year.trim()) p.set('year', year.trim());
    return p.toString();
  }, [query, category, year]);

  useEffect(() => {
    const controller = new AbortController();
    async function fetchResults() {
      setLoading(true);
      try {
        const res = await fetch(`/api/search?${params}`, { signal: controller.signal });
        const data = await res.json();
        setResults(data.results as LawDocument[]);
      } catch (e) {
        if ((e as any).name !== 'AbortError') {
          console.error(e);
        }
      } finally {
        setLoading(false);
      }
    }
    fetchResults();
    return () => controller.abort();
  }, [params]);

  return (
    <main>
      <div className="mb-6 grid grid-cols-1 gap-3 md:grid-cols-3">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search laws, standards, sections, tags..."
          className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 outline-none ring-brand-500 focus:ring-2"
        />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value as any)}
          className="w-full rounded-md border border-gray-300 bg-white px-3 py-2"
        >
          {CATEGORIES.map((c) => (
            <option key={c.value} value={c.value}>
              {c.label}
            </option>
          ))}
        </select>
        <input
          value={year}
          onChange={(e) => setYear(e.target.value)}
          placeholder="Year (e.g., 2013)"
          className="w-full rounded-md border border-gray-300 bg-white px-3 py-2"
        />
      </div>

      {loading && <div className="text-sm text-gray-500">Searching?</div>}

      <ul className="mt-4 space-y-3">
        {results.map((doc) => (
          <li key={doc.id} className="rounded-lg border bg-white p-4 hover:shadow">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-lg font-semibold text-brand-700">
                  <Link href={`/laws/${doc.id}`}>{doc.title}</Link>
                </h3>
                <p className="mt-1 text-sm text-gray-600">{doc.summary}</p>
                <div className="mt-2 flex flex-wrap gap-2 text-xs text-gray-500">
                  <span className="rounded bg-brand-50 px-2 py-1 text-brand-700">
                    {doc.category}
                  </span>
                  {doc.year && <span>{doc.year}</span>}
                  {doc.authority && <span>{doc.authority}</span>}
                  {doc.tags?.slice(0, 4).map((t) => (
                    <span key={t} className="rounded bg-gray-100 px-2 py-1">#{t}</span>
                  ))}
                </div>
              </div>
              {doc.sourceUrl && (
                <a
                  href={doc.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-brand-600 underline"
                >
                  Official Source
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>

      {!loading && results.length === 0 && (
        <div className="mt-8 text-sm text-gray-500">
          No results yet. Try searching for "Companies Act", "Ind AS 115", or "GST".
        </div>
      )}
    </main>
  );
}
