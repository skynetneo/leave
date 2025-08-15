"use client";

import { useState, FormEvent } from "react";

export type SearchCategory =
  | "visas"
  | "citizenship"
  | "asylum"
  | "profiles";

interface SearchBarProps {
  defaultCategory?: SearchCategory;
  placeholder?: string;
  onSearch: (query: string, category: SearchCategory) => void;
}

export default function SearchBar({
  defaultCategory = "visas",
  placeholder = "Search...",
  onSearch,
}: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<SearchCategory>(defaultCategory);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (query.trim() === "") return;
    onSearch(query.trim(), category);
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-xl flex flex-col md:flex-row gap-4">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="flex-grow px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-light"
        placeholder={placeholder}
      />
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value as SearchCategory)}
        className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-light"
      >
        <option value="visas">Visas</option>
        <option value="citizenship">Citizenship</option>
        <option value="asylum">Asylum</option>
        <option value="profiles">Country Profiles</option>
      </select>
      <button
        type="submit"
        className="px-5 py-2 bg-primary-dark text-white rounded-md hover:bg-primary-light transition-colors"
      >
        Search
      </button>
    </form>
  );
}