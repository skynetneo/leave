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

// Core facts about asylum drawn from reputable sources.
const defaultInfo: SearchResult[] = [
  {
    title: 'Definition of asylum',
    description:
      'Asylum protects people who are already in the United States or arriving at the border and who meet the international law definition of a “refugee.” A refugee cannot return home because of past persecution or a well‑founded fear of future persecution due to race, religion, nationality, membership in a particular social group or political opinion【440993934312276†L131-L142】.',
  },
  {
    title: 'Eligibility and application',
    description:
      'To seek asylum you must be physically present in the U.S. or at a port of entry and prove that your fear of persecution is connected to one of the five protected grounds. Applicants must present credible testimony and may submit additional evidence【440993934312276†L156-L165】.',
  },
  {
    title: 'Affirmative vs. defensive asylum',
    description:
      'Individuals not in removal proceedings may apply affirmatively through USCIS; those already facing removal apply defensively before an immigration judge. An expedited Asylum Processing Rule created in 2022 blends aspects of both processes【440993934312276†L206-L247】.',
  },
];

export default function AsylumPage() {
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
      <h1 className="text-3xl font-bold">Asylum</h1>
      <p className="text-gray-700">
        Understand how asylum works in the United States and learn which countries
        offer protection to vulnerable groups. Explore the basics below or search
        for country‑specific asylum policies.
      </p>
      <div className="space-y-6">
        {defaultInfo.map((item) => (
          <ResultCard key={item.title} title={item.title} description={item.description} />
        ))}
      </div>
      <div className="mt-12">
        <SearchBar
          defaultCategory="asylum"
          onSearch={(query, category) => handleSearch(query, category)}
          placeholder="Enter a country or topic (e.g., asylum requirements Germany)"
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