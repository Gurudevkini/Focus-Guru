import React from 'react';
import { Search, Filter, ArrowUpDown } from 'lucide-react'; // Example icons

const SessionHistoryFilters = ({ 
  searchTerm, 
  setSearchTerm, 
  statusFilter, 
  setStatusFilter,
  categoryFilter,
  setCategoryFilter,
  sortBy,
  setSortBy 
}) => {
  return (
    <div className="flex flex-col md:flex-row gap-4 mb-6">
      {/* Search Bar */}
      <div className="relative flex-1">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-4 w-4 text-white/40" />
        </div>
        <input
          type="text"
          aria-label="Search session history"
          placeholder="Search by category, status, or date..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 focus:border-white/30 focus:bg-white/10 transition-all duration-300"
        />
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 md:gap-4">
        {/* Category Filter */}
        <div className="relative min-w-[140px]">
          <select 
            aria-label="Filter by category"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="w-full appearance-none pl-3 pr-8 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 focus:border-white/30 cursor-pointer"
          >
            <option value="All">All Categories</option>
            <option value="Study">Study</option>
            <option value="Work">Work</option>
            <option value="Reading">Reading</option>
            <option value="Coding">Coding</option>
            <option value="Learning">Learning</option>
            <option value="Meeting">Meeting</option>
          </select>
          <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
            <Filter className="h-4 w-4 text-white/40" />
          </div>
        </div>

        {/* Status Filter */}
        <div className="relative min-w-[140px]">
          <select 
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full appearance-none pl-3 pr-8 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 focus:border-white/30 cursor-pointer"
          >
            <option value="All">All Statuses</option>
            <option value="Completed">Completed</option>
            <option value="Interrupted">Interrupted</option>
            <option value="Cancelled">Cancelled</option>
          </select>
          <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
            <Filter className="h-4 w-4 text-white/40" />
          </div>
        </div>

        {/* Sort By */}
        <div className="relative min-w-[170px]">
          <select 
            aria-label="Sort sessions"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full appearance-none pl-3 pr-8 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 focus:border-white/30 cursor-pointer"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="longest">Longest Session</option>
            <option value="shortest">Shortest Session</option>
            <option value="highestScore">Highest Focus Score</option>
            <option value="lowestScore">Lowest Focus Score</option>
          </select>
          <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
            <ArrowUpDown className="h-4 w-4 text-white/40" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default React.memo(SessionHistoryFilters);
