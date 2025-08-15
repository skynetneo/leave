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

export default function CountryProfilesPage() {
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [cityComparisonResults, setCityComparisonResults] = useState<SearchResult[]>([]);
  const [comparing, setComparing] = useState(false);

  async function handleSearch(query: string, category: SearchCategory) {
    setIsSearching(true);
    try {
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

  async function handleCityComparison(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const from = String(formData.get('from') || '').trim();
    const to = String(formData.get('to') || '').trim();
    if (!from || !to) return;
    setComparing(true);
    const query = `cost of living comparison ${from} vs ${to}`;
    const category: SearchCategory = 'profiles';
    try {
      // Check cache first
      const resp = await fetch(
        `/api/search?query=${encodeURIComponent(query)}&category=${category}`,
      );
      if (resp.ok) {
        const json = await resp.json();
        if (json.cached) {
          setCityComparisonResults(json.data as SearchResult[]);
          setComparing(false);
          return;
        }
      }
      const data = (await searchCopilot(query, category)) as SearchResult[];
      setCityComparisonResults(data);
      await fetch('/api/save-results', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, category, data }),
      });
    } catch (error) {
      console.error('Comparison search error', error);
    }
    setComparing(false);
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <h1 className="text-3xl font-bold">Country Profiles</h1>
      <p className="text-gray-700">
        Explore cost of living, quality of life, property prices, job markets and
        pay scales around the world. Use the general search below or compare the
        cost of living between two cities.
      </p>
      <SearchBar
        defaultCategory="profiles"
        onSearch={(query, category) => handleSearch(query, category)}
        placeholder="Enter a country or topic (e.g., cost of living Japan)"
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
      <div className="mt-12">
        <h2 className="text-2xl font-semibold mb-4">Compare cost of living</h2>
        <form onSubmit={handleCityComparison} className="flex flex-col sm:flex-row gap-4 max-w-xl">
          <input
            type="text"
            name="from"
            placeholder="Your city (e.g., Bend)"
            className="flex-grow px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-light"
          />
          <span className="self-center">to</span>
          <input
            type="text"
            name="to"
            placeholder="Destination city (e.g., Lisbon)"
            className="flex-grow px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-light"
          />
          <button
            type="submit"
            className="px-6 py-2 bg-primary-dark text-white rounded-md hover:bg-primary-light transition-colors"
          >
            Compare
          </button>
        </form>
        {comparing && <p className="mt-4 text-gray-500">Comparing…</p>}
        <div className="mt-6 grid gap-4">
          {cityComparisonResults.map((result, idx) => (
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