import React from 'react';
import { useFilters } from '../hooks/useFilters';
import { FILTERS } from '../constants/filters';

const FilterSection = () => {
  const { filter, setFilter } = useFilters();
  return (
    <div className="flex flex-wrap gap-2 mb-12">
      {FILTERS.map(f => (
        <button
          key={f}
          aria-label={`Filter by ${f}`}
          aria-pressed={filter === f}
          onClick={() => setFilter(f)}
          className={`px-5 py-2 rounded-full text-sm font-medium transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 ${filter === f ? 'bg-white text-black' : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white/90'}`}
        >
          {f}
        </button>
      ))}
    </div>
  );
};
export default FilterSection;
