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

// A few examples of citizenship pathways. These provide
// a starting point and demonstrate how the site can host authoritative
// information. Users should consult official sources for their particular
// circumstance.
const defaultInfo: SearchResult[] = [
  {
    title: 'Irish citizenship by descent',
    description:
      'If your grandparent was born on the island of Ireland you can apply for Irish citizenship through the Foreign Births Register; once you are entered onto the register you are an Irish citizen and may apply for an Irish passport【318096117772776†L853-L872】.',
  },
  {
    title: 'Foreign Birth Registration processing time',
    description:
      'After the correct documents are received, processing a Foreign Birth Registration application takes roughly 9 months【318096117772776†L924-L927】.',
  },
];

export default function CitizenshipPage() {
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);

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

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <h1 className="text-3xl font-bold">Citizenship pathways</h1>
      <p className="text-gray-700">
        Discover whether you qualify for citizenship through ancestry, marriage,
        naturalization or other special programs. Use the examples below as a
        starting point and search for your own country of interest.
      </p>
      <div className="space-y-6">
        {defaultInfo.map((item) => (
          <ResultCard key={item.title} title={item.title} description={item.description} />
        ))}
      </div>
      <div className="mt-12">
        <SearchBar
          defaultCategory="citizenship"
          onSearch={(query, category) => handleSearch(query, category)}
          placeholder="Enter a country or topic (e.g., Italian citizenship by descent)"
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
    </div>
  );
}