"use client";

import { useState } from 'react';
import ResultCard from '@/components/ResultCard';
import SearchBar, { SearchCategory } from '@/components/SearchBar';
import { searchCopilot } from '@/lib/copilot';

interface SearchResult {
  title: string;
  description: string;
  url?: string;
}

export default function VisasPage() {
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  async function handleSearch(query: string, category: SearchCategory) {
    setIsSearching(true);
    try {
      // Try to fetch cached results from Supabase
      const resp = await fetch(
        `/api/search?query=${encodeURIComponent(query)}&category=${category}`,
      );
      if (resp.ok) {
        const json = await resp.json();
        if (json.cached) {
          setResults(json.data as SearchResult[]);
          setIsSearching(false);
          return;
        }
      }
      // Use CopilotKit to perform a fresh search
      const data = (await searchCopilot(query, category)) as SearchResult[];
      setResults(data);
      await fetch('/api/save-results', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, category, data }),
      });
    } catch (error) {
      console.error('Search error', error);
    }
    setIsSearching(false);
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <h1 className="text-3xl font-bold">Visas by Country</h1>
      <p className="text-gray-700">
        Visa rules and application procedures vary widely by country and visa type.
        Use the search below to discover visa categories, costs, requirements and
        processing times for your destination.
      </p>
      <SearchBar
        defaultCategory="visas"
        onSearch={(query, category) => handleSearch(query, category)}
        placeholder="Enter a country or visa type (e.g., Germany working holiday)"
      />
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
  );
}