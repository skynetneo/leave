"use client";

import { useState } from 'react';
import ResultCard from '@/components/ResultCard';
import SearchBar from '@/components/SearchBar';
import { searchCopilot } from '@/lib/copilot';

interface SearchResult {
  title: string;
  description: string;
  url?: string;
}

/**
 * Static information about U.S. passport applications. These facts are drawn from
 * trustworthy sources such as the U.S. government and financial publications.
 */
const defaultInfo: SearchResult[] = [
  {
    title: 'Passport costs',
    description:
      'For adults aged 16 and over, the application fee for a U.S. passport book is $130 and there is a $35 execution fee for first‑time applicants; for minors under 16 the passport book application costs $100 plus the same execution fee【557636466716661†L1214-L1217】.',
  },
  {
    title: 'Processing times',
    description:
      'As of mid‑2025, routine passport processing takes about 8–11 weeks while expedited service costs an extra fee and takes approximately 5–7 weeks; emergency same‑day service is available for life‑or‑death emergencies at certain agencies【576357719156760†L92-L114】.',
  },
  {
    title: 'Required documents',
    description:
      'To apply for a passport you need four things: a completed Form DS‑11, proof of U.S. citizenship, an acceptable photo ID (plus photocopies of these documents), a passport photo, and the appropriate fee【156127253904447†L110-L131】.',
  },
];

export default function GettingStartedPage() {
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  async function handleSearch(query: string) {
    setIsSearching(true);
    try {
      // Check if results are cached in Supabase
      const resp = await fetch(
        `/api/search?query=${encodeURIComponent(query)}&category=getting-started`,
      );
      if (resp.ok) {
        const json = await resp.json();
        if (json.cached) {
          setResults(json.data as SearchResult[]);
          setIsSearching(false);
          return;
        }
      }
      // Perform a fresh search via CopilotKit
      const data = (await searchCopilot(query, 'getting-started')) as SearchResult[];
      setResults(data);
      // Persist the results
      await fetch('/api/save-results', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, category: 'getting-started', data }),
      });
    } catch (error) {
      console.error('Search error', error);
    }
    setIsSearching(false);
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <h1 className="text-3xl font-bold">Getting Started</h1>
      <p className="text-gray-700">
        Everything you need to know to obtain your U.S. passport. Use the quick
        facts below or search for additional information.
      </p>
      <div className="space-y-6">
        {defaultInfo.map((item) => (
          <ResultCard key={item.title} title={item.title} description={item.description} />
        ))}
      </div>
      <div className="mt-12">
        <h2 className="text-2xl font-semibold mb-4">Search for more information</h2>
        {/* Basic search form tailored for this page */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const formData = new FormData(e.currentTarget);
            const query = String(formData.get('query') || '').trim();
            if (query) handleSearch(query);
          }}
          className="w-full max-w-xl flex flex-col sm:flex-row gap-4"
        >
          <input
            type="text"
            name="query"
            className="flex-grow px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-light"
            placeholder="e.g., passport photo requirements"
          />
          <button
            type="submit"
            className="px-6 py-2 bg-primary-dark text-white rounded-md hover:bg-primary-light transition-colors"
          >
            Search
          </button>
        </form>
        {isSearching && <p className="mt-4 text-gray-500">Searching…</p>}
        <div className="mt-6 grid gap-4">
          {results.map((result, idx) => (
            <ResultCard
              key={idx}
              title={result.title}
              description={result.description}
              url={result.url}
            />
          ))}
        </div>
      </div>
    </div>
  );
}