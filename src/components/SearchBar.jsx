import React from 'react';
import { Search, Filter, ArrowUpDown, ShieldAlert, CheckCircle, Shield } from 'lucide-react';

/**
 * SearchBar component that houses all user control inputs: search input,
 * category filter tabs, and parameter sort selectors.
 *
 * @param {Object} props
 * @param {string} props.searchTerm
 * @param {Function} props.setSearchTerm
 * @param {string} props.filterMode - "all" | "critical" | "normal"
 * @param {Function} props.setFilterMode
 * @param {string} props.sortBy - "name" | "capacity" | "price" | "status"
 * @param {Function} props.setSortBy
 * @param {Object} props.counts - { all: number, critical: number, normal: number }
 */
export const SearchBar = ({
  searchTerm,
  setSearchTerm,
  filterMode,
  setFilterMode,
  sortBy,
  setSortBy,
  counts = { all: 0, critical: 0, normal: 0 }
}) => {
  return (
    <div className="glass-panel p-6 rounded-2xl border border-slate-200 dark:border-slate-800/80 bg-white/20 dark:bg-slate-950/20 mb-8 space-y-6">
      <div className="flex flex-col xl:flex-row gap-4 justify-between items-stretch">
        
        {/* 1. Name Searching Input */}
        <div className="relative flex-1">
          <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
            <Search size={18} className="filter drop-shadow-[0_0_5px_rgba(0,240,255,0.15)] dark:drop-shadow-[0_0_5px_rgba(0,240,255,0.2)]" />
          </span>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search vessels by name..."
            className="w-full pl-11 pr-4 py-3 bg-white dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 focus:border-cyan-500 dark:focus:border-cyan-500/80 focus:ring-1 focus:ring-cyan-200 dark:focus:ring-cyan-500/30 rounded-xl text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 font-mono text-sm tracking-wide transition-all outline-none focus:shadow-[0_0_15px_rgba(0,240,255,0.08)] dark:focus:shadow-[0_0_15px_rgba(0,240,255,0.1)]"
          />
        </div>

        {/* 2. Sorting Selection */}
        <div className="flex flex-col sm:flex-row gap-4 items-stretch xl:w-auto">
          <div className="relative flex items-center">
            <span className="absolute left-4 text-slate-400 dark:text-slate-500 pointer-events-none flex items-center gap-1 font-mono text-xs uppercase">
              <ArrowUpDown size={14} />
              Sort
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="pl-20 pr-10 py-3 bg-white dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 focus:border-cyan-500 dark:focus:border-cyan-500/80 rounded-xl text-slate-700 dark:text-slate-300 font-mono text-sm tracking-wide outline-none appearance-none cursor-pointer w-full sm:w-[220px] transition-all hover:border-slate-300 dark:hover:border-slate-700"
            >
              <option value="name">Vessel Name</option>
              <option value="capacity">Core Capacity</option>
              <option value="price">Galactic Value</option>
              <option value="status">Mission Status</option>
            </select>
            <span className="absolute right-4 pointer-events-none text-slate-500">▼</span>
          </div>
        </div>
      </div>

      {/* 3. Filter Category Navigation */}
      <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-200 dark:border-slate-900">
        <span className="text-slate-500 font-mono text-xs uppercase tracking-wider flex items-center gap-1.5 mr-2">
          <Filter size={12} /> Filter Sector:
        </span>
        
        <button
          onClick={() => setFilterMode('all')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg border font-mono text-xs font-medium tracking-wide transition-all cursor-pointer ${
            filterMode === 'all'
              ? 'bg-cyan-500/10 text-cyan-500 dark:text-cyan-400 border-cyan-500/40 shadow-[0_0_12px_rgba(0,240,255,0.15)]'
              : 'bg-slate-50 dark:bg-slate-950/30 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-900 hover:border-slate-300 dark:hover:border-slate-800 hover:text-slate-700 dark:hover:text-slate-300'
          }`}
        >
          <Shield size={14} />
          ALL FLEET ({counts.all})
        </button>

        <button
          onClick={() => setFilterMode('critical')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg border font-mono text-xs font-medium tracking-wide transition-all cursor-pointer ${
            filterMode === 'critical'
              ? 'bg-red-500/15 text-red-500 dark:text-red-400 border-red-500/40 shadow-[0_0_12px_rgba(255,0,85,0.15)]'
              : 'bg-slate-50 dark:bg-slate-950/30 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-900 hover:border-slate-300 dark:hover:border-slate-800 hover:text-red-500 dark:hover:text-red-400'
          }`}
        >
          <ShieldAlert size={14} className={filterMode === 'critical' ? 'animate-pulse' : ''} />
          CRITICAL GLOW ({counts.critical})
        </button>

        <button
          onClick={() => setFilterMode('normal')}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg border font-mono text-xs font-medium tracking-wide transition-all cursor-pointer ${
            filterMode === 'normal'
              ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/40 shadow-[0_0_12px_rgba(16,185,129,0.15)]'
              : 'bg-slate-50 dark:bg-slate-950/30 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-900 hover:border-slate-300 dark:hover:border-slate-800 hover:text-emerald-500 dark:hover:text-emerald-400'
          }`}
        >
          <CheckCircle size={14} />
          NORMAL STATUS ({counts.normal})
        </button>
      </div>
    </div>
  );
};

export default SearchBar;
