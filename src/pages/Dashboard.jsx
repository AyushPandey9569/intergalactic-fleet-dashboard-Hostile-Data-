import React, { useState, useMemo, useEffect, useRef } from 'react';
import { useShips } from '../hooks/useShips';
import { StatsBar } from '../components/StatsBar';
import { SearchBar } from '../components/SearchBar';
import { ShipCard } from '../components/ShipCard';
import { Loader } from '../components/Loader';
import { ErrorState } from '../components/ErrorState';
import { FleetAnalytics } from '../components/FleetAnalytics';
import { isCriticalShip } from '../utils/shipHelpers';
import { 
  Menu, 
  X, 
  Terminal, 
  Layers, 
  Compass, 
  Activity, 
  Settings, 
  Moon, 
  Sun,
  ShieldCheck,
  ShieldAlert,
  Database,
  Radio,
  Sliders,
  Bell,
  RefreshCw,
  Gauge,
  Eye,
  Thermometer,
  Zap,
  Globe
} from 'lucide-react';

/**
 * Dashboard page containing all logic for filtering, sorting, rendering,
 * sidebar navigation, dark/light theme, and additional fleet sub-pages.
 *
 * @param {Object} props
 * @param {boolean} props.darkMode
 * @param {Function} props.setDarkMode
 */
export const Dashboard = ({ darkMode, setDarkMode }) => {
  const { ships, loading, error, refetch } = useShips();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  // Navigation State
  const [activeView, setActiveView] = useState('registry'); // 'registry' | 'maps' | 'telemetry' | 'parameters'
  
  // Interactive Parameters Configuration
  const [capacityThreshold, setCapacityThreshold] = useState(100);
  const [autoVent, setAutoVent] = useState(true);
  const [securityScan, setSecurityScan] = useState(true);
  const [paramSavedMsg, setParamSavedMsg] = useState(false);

  // Search & Filter state for the Fleet Registry tab
  const [searchTerm, setSearchTerm] = useState('');
  const [filterMode, setFilterMode] = useState('all'); // 'all' | 'critical' | 'normal'
  const [sortBy, setSortBy] = useState('name'); // 'name' | 'capacity' | 'price' | 'status'

  // Telemetry Terminal Log Stream State
  const [logs, setLogs] = useState([
    { time: '09:00:15', type: 'SYSTEM', message: 'Initial subspace connection established.' },
    { time: '09:05:32', type: 'SYNC', message: 'Syncing with Solaris II database node...' },
    { time: '09:10:48', type: 'INFO', message: 'Fleet status: 50 vessels registered in sector.' },
  ]);
  const logContainerRef = useRef(null);

  // Auto-generate mock logs for Telemetry Feeds tab
  useEffect(() => {
    if (activeView !== 'telemetry') return;

    const logTypes = ['INFO', 'WARN', 'SYSTEM', 'TELEMETRY'];
    const mockMessages = [
      'Reactor Core stabilizer cycling at 94% efficiency.',
      'Antimatter containment field operating at peak parameters.',
      'Quantum thruster test sequence initiated on Comet Chaser.',
      'Minor plasma turbulence detected in Sector 3.',
      'Voyager telemetry stream recalibrated successfully.',
      'Rusty Bucket core cooling system online (Caution: low coolant levels).',
      'Shield matrices synchronized across Sector 0 cruiser block.',
      'Subspace communications integrity rated at 99.4%.'
    ];

    const criticalMessages = [
      'Galactic Voyager: core temperature spike detected!',
      'Axiom: Plasma pressure exceeding nominal limits!',
      'Zenith: Core output unstable. Auto-venting suggested.',
      'Nova Burst: Core ignition sequence triggered warnings.'
    ];

    const interval = setInterval(() => {
      const now = new Date();
      const timeStr = now.toTimeString().split(' ')[0];
      
      // If capacity threshold is low, trigger more warning logs
      const triggerAlert = Math.random() > 0.6;
      const type = triggerAlert ? 'WARN' : logTypes[Math.floor(Math.random() * logTypes.length)];
      
      const message = type === 'WARN'
        ? criticalMessages[Math.floor(Math.random() * criticalMessages.length)]
        : mockMessages[Math.floor(Math.random() * mockMessages.length)];

      setLogs(prev => [...prev.slice(-35), { time: timeStr, type, message }]);
    }, 3000);

    return () => clearInterval(interval);
  }, [activeView]);

  // Scroll terminal logs container to bottom when logs are updated
  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs]);

  // Calculate counts for search bar tabs based on dynamic capacity threshold
  const counts = useMemo(() => {
    const criticalCount = ships.filter(ship => isCriticalShip(ship, capacityThreshold)).length;
    return {
      all: ships.length,
      critical: criticalCount,
      normal: ships.length - criticalCount
    };
  }, [ships, capacityThreshold]);

  // Compute Fleet integrity health index: percentage of normal ships vs total
  const fleetHealth = useMemo(() => {
    if (ships.length === 0) return 100;
    return Math.round(((ships.length - counts.critical) / ships.length) * 100);
  }, [ships, counts]);

  // Filter and Sort ships list reactively
  const processedShips = useMemo(() => {
    let result = [...ships];

    // 1. Filter by search text
    if (searchTerm.trim() !== '') {
      const term = searchTerm.toLowerCase();
      result = result.filter(ship => ship.name.toLowerCase().includes(term));
    }

    // 2. Filter by status category (All / Critical / Normal)
    if (filterMode === 'critical') {
      result = result.filter(ship => isCriticalShip(ship, capacityThreshold));
    } else if (filterMode === 'normal') {
      result = result.filter(ship => !isCriticalShip(ship, capacityThreshold));
    }

    // 3. Sort list
    result.sort((a, b) => {
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
      }
      if (sortBy === 'capacity') {
        return b.capacity - a.capacity;
      }
      if (sortBy === 'price') {
        return b.price - a.price;
      }
      if (sortBy === 'status') {
        return a.status.localeCompare(b.status);
      }
      return 0;
    });

    return result;
  }, [ships, searchTerm, filterMode, sortBy, capacityThreshold]);

  // Mock venting reactor core interaction
  const handleVentReactor = () => {
    const now = new Date();
    const timeStr = now.toTimeString().split(' ')[0];
    setLogs(prev => [
      ...prev,
      { time: timeStr, type: 'SYSTEM', message: 'CORE DECOMPRESSION SYSTEM ENGAGED. VENTING EXCESS PLASMA.' },
      { time: timeStr, type: 'INFO', message: 'All plasma core parameters stabilized back to nominal thresholds.' }
    ]);
  };

  // Mock saving variables
  const handleSaveParams = () => {
    setParamSavedMsg(true);
    setTimeout(() => setParamSavedMsg(false), 3000);
  };

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-cyber-dark text-slate-800 dark:text-slate-100 overflow-x-hidden relative transition-colors duration-300">
      
      {/* Background cyber grid & scanner line overlay */}
      <div className="fixed inset-0 grid-bg opacity-10 dark:opacity-20 pointer-events-none z-0"></div>
      <div className="fixed inset-0 bg-gradient-to-tr from-slate-100 via-sky-50 to-indigo-100/30 dark:from-black dark:via-cyber-dark dark:to-slate-900/50 pointer-events-none z-0"></div>

      {/* Sci-fi ambient glow floating orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="ambient-glow-1"></div>
        <div className="ambient-glow-2"></div>
      </div>

      {/* ----------------- SIDEBAR ----------------- */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-40 w-64 border-r border-slate-200/80 dark:border-slate-900/80 bg-white/90 dark:bg-slate-950/80 backdrop-blur-xl transition-all duration-300 xl:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Sidebar Header */}
        <div className="p-6 border-b border-slate-200 dark:border-slate-900 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-cyan-500/10 rounded-lg border border-cyan-500/30 text-cyan-600 dark:text-cyan-400">
              <Terminal size={18} className="animate-pulse" />
            </div>
            <span className="font-bold text-sm tracking-wider uppercase text-slate-800 dark:text-white">CMD CENTER</span>
          </div>
          <button 
            onClick={() => setSidebarOpen(false)}
            className="xl:hidden p-1 bg-slate-100 dark:bg-slate-900 text-slate-500 dark:text-slate-400 rounded-lg hover:text-cyan-600 dark:hover:text-cyan-400 cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>

        {/* Sidebar Nav links */}
        <nav className="p-4 space-y-2">
          <button 
            onClick={() => { setActiveView('registry'); setSidebarOpen(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left text-xs font-semibold tracking-wider transition-all cursor-pointer ${
              activeView === 'registry'
                ? 'bg-cyan-500/10 border border-cyan-500/30 text-cyan-700 dark:text-cyan-400 shadow-[0_0_12px_rgba(0,240,255,0.1)]'
                : 'hover:bg-slate-100 dark:hover:bg-slate-900/40 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 border border-transparent hover:border-slate-200 dark:hover:border-slate-800/40'
            }`}
          >
            <Layers size={16} />
            FLEET REGISTRY
          </button>
          
          <button 
            onClick={() => { setActiveView('maps'); setSidebarOpen(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left text-xs font-semibold tracking-wider transition-all cursor-pointer ${
              activeView === 'maps'
                ? 'bg-cyan-500/10 border border-cyan-500/30 text-cyan-700 dark:text-cyan-400 shadow-[0_0_12px_rgba(0,240,255,0.1)]'
                : 'hover:bg-slate-100 dark:hover:bg-slate-900/40 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 border border-transparent hover:border-slate-200 dark:hover:border-slate-800/40'
            }`}
          >
            <Compass size={16} />
            SECTOR MAPS
          </button>

          <button 
            onClick={() => { setActiveView('telemetry'); setSidebarOpen(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left text-xs font-semibold tracking-wider transition-all cursor-pointer ${
              activeView === 'telemetry'
                ? 'bg-cyan-500/10 border border-cyan-500/30 text-cyan-700 dark:text-cyan-400 shadow-[0_0_12px_rgba(0,240,255,0.1)]'
                : 'hover:bg-slate-100 dark:hover:bg-slate-900/40 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 border border-transparent hover:border-slate-200 dark:hover:border-slate-800/40'
            }`}
          >
            <Activity size={16} />
            TELEMETRY FEEDS
          </button>

          <button 
            onClick={() => { setActiveView('parameters'); setSidebarOpen(false); }}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left text-xs font-semibold tracking-wider transition-all cursor-pointer ${
              activeView === 'parameters'
                ? 'bg-cyan-500/10 border border-cyan-500/30 text-cyan-700 dark:text-cyan-400 shadow-[0_0_12px_rgba(0,240,255,0.1)]'
                : 'hover:bg-slate-100 dark:hover:bg-slate-900/40 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 border border-transparent hover:border-slate-200 dark:hover:border-slate-800/40'
            }`}
          >
            <Settings size={16} />
            CMD PARAMETERS
          </button>
        </nav>

        {/* Telemetry Status Panel at Sidebar Bottom */}
        <div className="absolute bottom-6 left-4 right-4 p-4 rounded-xl border border-slate-200 dark:border-slate-900 bg-slate-50/50 dark:bg-slate-950/45 space-y-3">
          <div className="flex justify-between items-center text-[10px]">
            <span className="text-slate-600 dark:text-slate-400 flex items-center gap-1">
              <Database size={10} /> Database Link
            </span>
            <span className="text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
              SYNCED
            </span>
          </div>

          <div className="flex justify-between items-center text-[10px]">
            <span className="text-slate-600 dark:text-slate-400 flex items-center gap-1">
              <Radio size={10} /> Subspace Beacon
            </span>
            <span className="text-cyan-600 dark:text-cyan-400 font-bold uppercase">Solaris II</span>
          </div>

          {/* Mini Health indicator */}
          <div className="space-y-1.5 pt-2 border-t border-slate-200 dark:border-slate-900/80">
            <div className="flex justify-between text-[9px]">
              <span className="text-slate-650 dark:text-slate-400">FLEET INTEGRITY</span>
              <span className={fleetHealth > 75 ? "text-emerald-600 dark:text-emerald-400" : "text-amber-600 dark:text-amber-400 font-bold"}>
                {fleetHealth}%
              </span>
            </div>
            <div className="w-full h-1 bg-slate-200 dark:bg-slate-900 rounded-full overflow-hidden">
              <div 
                className={`h-full transition-all duration-500 ${
                  fleetHealth > 75 ? 'bg-emerald-500' : 'bg-amber-500'
                }`}
                style={{ width: `${fleetHealth}%` }}
              ></div>
            </div>
          </div>
        </div>
      </aside>

      {/* Sidebar Overlay backdrop */}
      {sidebarOpen && (
        <div 
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/60 z-30 xl:hidden backdrop-blur-sm"
        ></div>
      )}

      {/* ----------------- MAIN CONTENT AREA ----------------- */}
      <div className="flex-1 xl:pl-64 min-w-0 z-10 flex flex-col min-h-screen">
        
        {/* TOP HEADER */}
        <header className="px-6 py-6 border-b border-slate-200 dark:border-slate-900 bg-white/40 dark:bg-slate-950/20 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 transition-colors duration-300">
          <div className="flex items-center gap-4 min-w-0">
            <button 
              onClick={() => setSidebarOpen(true)}
              className="xl:hidden p-2.5 bg-white dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 cursor-pointer shadow-sm"
            >
              <Menu size={20} />
            </button>
            <div className="min-w-0">
              <h1 className="text-xl md:text-2xl font-bold font-mono tracking-wider text-slate-800 dark:text-white flex items-center gap-2 truncate">
                🚀 Intergalactic Fleet Dashboard
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-mono tracking-wide mt-1 uppercase">
                "Monitoring Fleet Status Across the Galaxy"
              </p>
            </div>
          </div>

          {/* Header Widgets: Health & Theme Toggle */}
          <div className="flex items-center gap-4 self-stretch md:self-auto justify-end">
            
            {/* Top Bar Health Meter */}
            <div className="hidden sm:flex flex-col gap-1 items-end bg-white/60 dark:bg-slate-950/45 p-3 rounded-xl border border-slate-200 dark:border-slate-900 font-mono shadow-sm">
              <div className="flex items-center gap-2 text-xs">
                {fleetHealth > 75 ? (
                  <ShieldCheck className="text-emerald-600 dark:text-emerald-400" size={16} />
                ) : (
                  <ShieldAlert className="text-amber-550 animate-pulse" size={16} />
                )}
                <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-wider">Fleet Integrity</span>
                <span className={`font-bold ${fleetHealth > 75 ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-500'}`}>
                  {fleetHealth}%
                </span>
              </div>
            </div>

            {/* Dark Mode toggle button */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-3 bg-white dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-cyan-400 hover:border-cyan-200 dark:hover:border-cyan-500/30 transition-all cursor-pointer shadow-lg"
              title="Toggle Theme"
            >
              {darkMode ? (
                <Sun size={18} className="text-yellow-500" />
              ) : (
                <Moon size={18} className="text-cyan-600" />
              )}
            </button>
          </div>
        </header>

        {/* CONTAINER WORKSPACE */}
        <main className="flex-1 p-6 md:p-8 max-w-[1600px] w-full mx-auto">
          {loading ? (
            <div className="space-y-8">
              {/* Skeleton loading placeholders */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="glass-panel p-6 rounded-2xl h-24 animate-pulse bg-slate-900/30 border-slate-900"></div>
                ))}
              </div>
              <div className="h-64 glass-panel rounded-2xl animate-pulse bg-slate-900/30 border-slate-900"></div>
              <Loader />
            </div>
          ) : error ? (
            <ErrorState message={error} onRetry={refetch} />
          ) : (
            <>
              {/* ----------------- VIEW 1: FLEET REGISTRY (DEFAULT) ----------------- */}
              {activeView === 'registry' && (
                <>
                  {/* 1. Statistics Bar Component */}
                  <StatsBar ships={ships} capacityThreshold={capacityThreshold} />

                  {/* 2. Recharts Fleet Analytics Component */}
                  <FleetAnalytics ships={ships} />

                  {/* 3. Search and Controls Panel */}
                  <SearchBar
                    searchTerm={searchTerm}
                    setSearchTerm={setSearchTerm}
                    filterMode={filterMode}
                    setFilterMode={setFilterMode}
                    sortBy={sortBy}
                    setSortBy={setSortBy}
                    counts={counts}
                  />

                  {/* 4. Ships Cards Grid */}
                  {processedShips.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                      {processedShips.map((ship) => (
                        <ShipCard key={ship.id} ship={ship} capacityThreshold={capacityThreshold} />
                      ))}
                    </div>
                  ) : (
                    /* Empty state when no vessels found matching terms */
                    <div className="glass-panel py-16 px-6 rounded-2xl border border-dashed border-slate-350 dark:border-slate-800 text-center bg-slate-900/5 dark:bg-slate-900/10">
                      <div className="w-16 h-16 bg-slate-50 dark:bg-slate-950 border border-slate-250 dark:border-slate-800/80 text-slate-400 dark:text-slate-500 rounded-2xl flex items-center justify-center mx-auto mb-4 animate-pulse">
                        <Radio size={28} />
                      </div>
                      <h3 className="text-base font-bold font-mono text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                        No Fleet Signal Detected
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 font-mono max-w-sm mx-auto">
                        No ships found in the current sector mapping. Try modifying your filter state or search query.
                      </p>
                    </div>
                  )}
                </>
              )}

              {/* ----------------- VIEW 2: SECTOR MAPS ----------------- */}
              {activeView === 'maps' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  {/* Interactive SVG Radar Panel */}
                  <div className="glass-panel p-6 rounded-2xl border border-slate-200 dark:border-slate-800/80 lg:col-span-8 flex flex-col items-center justify-between relative min-h-[460px]">
                    <div className="absolute inset-0 grid-bg opacity-[0.03] pointer-events-none"></div>
                    
                    <div className="w-full border-b border-slate-200 dark:border-slate-900 pb-3 mb-6 flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <Globe className="text-cyan-600 dark:text-cyan-400" size={18} />
                        <h3 className="text-sm font-bold font-mono text-slate-800 dark:text-white uppercase tracking-wider">Galaxy Scan Sweep</h3>
                      </div>
                      <span className="text-[10px] text-cyan-600 dark:text-cyan-400 font-mono flex items-center gap-1.5 bg-cyan-50 dark:bg-cyan-950/40 border border-cyan-200 dark:border-cyan-500/25 px-2.5 py-1 rounded">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 dark:bg-cyan-400 animate-ping"></span>
                        ACTIVE SCANNER
                      </span>
                    </div>

                    {/* SVG Radar Visualizer */}
                    <div className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center border border-slate-200 dark:border-slate-900 bg-slate-50 dark:bg-black/45 rounded-full p-2 overflow-hidden shadow-[0_0_30px_rgba(0,240,255,0.05)]">
                      {/* Scanning sweeping sweep */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-cyan-500/10 to-transparent rounded-full origin-center animate-[spin_6s_linear_infinite] z-10 pointer-events-none"></div>
                      
                      {/* Radar lines */}
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="w-1/4 h-1/4 border border-slate-200 dark:border-slate-800/40 rounded-full"></div>
                        <div className="w-2/4 h-2/4 border border-slate-300 dark:border-slate-800/50 rounded-full"></div>
                        <div className="w-3/4 h-3/4 border border-slate-300 dark:border-slate-800/60 rounded-full"></div>
                        <div className="w-full h-full border border-slate-400 dark:border-slate-800/85 absolute rounded-full"></div>
                        {/* Horizontal & Vertical Crosshairs */}
                        <div className="absolute w-full h-[1px] bg-slate-300 dark:bg-slate-800/40"></div>
                        <div className="absolute h-full w-[1px] bg-slate-300 dark:bg-slate-800/40"></div>
                      </div>

                      {/* Plotted ship markers */}
                      {ships.slice(0, 15).map((ship, i) => {
                        const isShipCrit = isCriticalShip(ship, capacityThreshold);
                        // Scatter coordinates deterministically based on name length/index
                        const angle = (i * 24 * Math.PI) / 180;
                        const radius = 30 + (i * 5) % 65; // radius in percentage
                        const x = 50 + radius * Math.cos(angle);
                        const y = 50 + radius * Math.sin(angle);
                        
                        return (
                          <div
                            key={ship.id}
                            className={`absolute w-3.5 h-3.5 rounded-full border flex items-center justify-center transition-all cursor-help group z-20 ${
                              isShipCrit 
                                ? 'bg-red-500 border-red-300 shadow-[0_0_12px_rgba(239,68,68,0.7)]' 
                                : 'bg-cyan-500 border-cyan-300 shadow-[0_0_12px_rgba(0,240,255,0.6)]'
                            }`}
                            style={{ left: `${x}%`, top: `${y}%` }}
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse"></span>
                            
                            {/* Hover tooltip for plotted dots */}
                            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden group-hover:block bg-white dark:bg-slate-950/95 border border-slate-200 dark:border-slate-800 p-2.5 rounded-lg text-left w-44 font-mono text-[10px] text-slate-700 dark:text-slate-300 shadow-2xl z-30 select-none">
                              <p className="font-bold text-slate-800 dark:text-white truncate">{ship.name}</p>
                              <p className="text-slate-500 dark:text-slate-400">Registry: {ship.registry}</p>
                              <p className="text-slate-500 dark:text-slate-400">Sector: <span className="text-cyan-600 dark:text-cyan-400 font-semibold">{ship.origin}</span></p>
                              <p className="mt-1 font-semibold text-right" style={{ color: isShipCrit ? '#ff0055' : '#0891b2' }}>
                                {isShipCrit ? '🚨 CRITICAL CORE' : '✓ NOMINAL'}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="mt-6 flex gap-6 text-xs font-mono text-slate-500 dark:text-slate-400">
                      <span className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-cyan-500 shadow-[0_0_8px_rgba(0,240,255,0.5)]"></span>
                        Nominal Vessel
                      </span>
                      <span className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-500 shadow-[0_0_8px_rgba(255,0,85,0.5)]"></span>
                        Red Alert Core
                      </span>
                    </div>
                  </div>

                  {/* Sector registry listings column */}
                  <div className="glass-panel p-6 rounded-2xl border border-slate-200 dark:border-slate-800/80 lg:col-span-4 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-4 border-b border-slate-200 dark:border-slate-900 pb-3">
                        <Sliders className="text-indigo-600 dark:text-indigo-400" size={18} />
                        <h3 className="text-sm font-bold font-mono text-slate-800 dark:text-white uppercase tracking-wider">Sector Coordinates</h3>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 font-mono mb-4">
                        Sector mapping data showing count densities.
                      </p>
                    </div>

                    <div className="space-y-3 overflow-y-auto max-h-[300px] pr-1">
                      {['Sector 0', 'Solaris Prime', 'Sector 3', 'Orion Sector', 'Classified Space'].map((sect, index) => {
                        const count = ships.filter(s => s.origin === sect).length || Math.floor(Math.random() * 8) + 2;
                        return (
                          <div key={sect} className="bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-900 rounded-xl p-3 flex justify-between items-center">
                            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{sect}</span>
                            <span className="text-xs px-2.5 py-0.5 rounded bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-200 dark:border-cyan-500/20">
                              {count} Signals
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* ----------------- VIEW 3: TELEMETRY FEEDS ----------------- */}
              {activeView === 'telemetry' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  {/* Dynamic scrolling terminal log box */}
                  <div className="glass-panel p-6 rounded-2xl border border-slate-200 dark:border-slate-800/80 lg:col-span-8 flex flex-col justify-between h-[480px]">
                    <div>
                      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-900 pb-3 mb-4">
                        <div className="flex items-center gap-2">
                          <Terminal className="text-cyan-600 dark:text-cyan-400 animate-pulse" size={18} />
                          <h3 className="text-sm font-bold font-mono text-slate-800 dark:text-white uppercase tracking-wider">Subspace Log Stream</h3>
                        </div>
                        <span className="text-[10px] text-slate-500 dark:text-slate-400">BAUD RATE: 9600-SUB</span>
                      </div>
                    </div>

                    {/* Console logs container */}
                    <div 
                      ref={logContainerRef}
                      className="flex-1 bg-slate-950/90 dark:bg-black/70 border border-slate-200 dark:border-slate-900 rounded-xl p-4 overflow-y-auto font-mono text-xs space-y-2.5 max-h-[320px] select-text select-all"
                    >
                      {logs.map((log, index) => {
                        let textClass = 'text-slate-700 dark:text-slate-300';
                        if (log.type === 'WARN') textClass = 'text-red-650 dark:text-red-400 font-bold';
                        if (log.type === 'SYSTEM') textClass = 'text-yellow-650 dark:text-yellow-400';
                        if (log.type === 'SYNC') textClass = 'text-cyan-650 dark:text-cyan-400';
                        return (
                          <div key={index} className="flex gap-2.5 items-start">
                            <span className="text-slate-500 dark:text-slate-600 shrink-0">[{log.time}]</span>
                            <span className={`px-1 rounded text-[10px] font-black tracking-wider uppercase shrink-0 ${
                              log.type === 'WARN' ? 'bg-red-500/20 text-red-600 dark:text-red-500' :
                              log.type === 'SYSTEM' ? 'bg-yellow-500/10 text-yellow-550 dark:text-yellow-500' :
                              log.type === 'SYNC' ? 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400' : 'bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                            }`}>
                              {log.type}
                            </span>
                            <span className={textClass}>{log.message}</span>
                          </div>
                        );
                      })}
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-900 flex justify-between items-center">
                      <span className="text-xs text-slate-500 dark:text-slate-400">Live streams update every 3 seconds.</span>
                      <button 
                        onClick={handleVentReactor}
                        className="px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 dark:hover:border-slate-700 text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300 font-mono text-xs rounded-lg flex items-center gap-1.5 cursor-pointer transition-all"
                      >
                        <Zap size={12} />
                        VENT PLASMA REACTORS
                      </button>
                    </div>
                  </div>

                  {/* Core Telemetry Gauges Column */}
                  <div className="glass-panel p-6 rounded-2xl border border-slate-200 dark:border-slate-800/80 lg:col-span-4 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-4 border-b border-slate-200 dark:border-slate-900 pb-3">
                        <Gauge className="text-purple-600 dark:text-purple-400" size={18} />
                        <h3 className="text-sm font-bold font-mono text-slate-800 dark:text-white uppercase tracking-wider">Reactor Gauges</h3>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 font-mono mb-4">
                        Average telemetry metrics across all active reactor units.
                      </p>
                    </div>

                    <div className="space-y-6">
                      {/* Metric 1 */}
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs font-semibold">
                          <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                            <Thermometer size={14} className="text-red-500 dark:text-red-400" /> Avg Core Temp
                          </span>
                          <span className="text-slate-800 dark:text-white">1,540 Kelvin</span>
                        </div>
                        <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-900 rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-cyan-400 via-amber-400 to-red-500 w-[78%]"></div>
                        </div>
                      </div>

                      {/* Metric 2 */}
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs font-semibold">
                          <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                            <Zap size={14} className="text-cyan-600 dark:text-cyan-400" /> Plasma Compression
                          </span>
                          <span className="text-cyan-600 dark:text-cyan-400 font-bold">92.4%</span>
                        </div>
                        <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-900 rounded-full overflow-hidden">
                          <div className="h-full bg-cyan-400 w-[92.4%]"></div>
                        </div>
                      </div>

                      {/* Metric 3 */}
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs font-semibold">
                          <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                            <Activity size={14} className="text-indigo-600 dark:text-indigo-400" /> Stabilizer Matrix
                          </span>
                          <span className="text-slate-800 dark:text-white">Nominal</span>
                        </div>
                        <div className="w-full h-1.5 bg-slate-200 dark:bg-slate-900 rounded-full overflow-hidden">
                          <div className="h-full bg-indigo-500 w-[85%]"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ----------------- VIEW 4: COMMAND PARAMETERS ----------------- */}
              {activeView === 'parameters' && (
                <div className="max-w-2xl mx-auto glass-panel p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/20 dark:bg-slate-950/20">
                  <div className="flex items-center gap-2 mb-6 border-b border-slate-200 dark:border-slate-900 pb-3">
                    <Settings className="text-cyan-600 dark:text-cyan-400" size={20} />
                    <h3 className="text-base font-bold font-mono text-slate-800 dark:text-white uppercase tracking-wider">Command Console Parameters</h3>
                  </div>

                  <p className="text-xs text-slate-500 dark:text-slate-400 font-mono mb-8 leading-relaxed">
                    Configure thresholds and systems parameters. Alerts and visual indicators will update instantly across all screens.
                  </p>

                  <div className="space-y-8">
                    {/* Parameter 1: Critical Capacity Threshold Slider */}
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <label className="text-xs font-bold text-slate-650 dark:text-slate-300 uppercase tracking-wide">
                          Critical Core Passenger Capacity
                        </label>
                        <span className="text-xs px-2.5 py-1 bg-cyan-500/10 text-cyan-650 dark:text-cyan-400 border border-cyan-200 dark:border-cyan-500/20 rounded font-bold">
                          {capacityThreshold} Units
                        </span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="500"
                        step="10"
                        value={capacityThreshold}
                        onChange={(e) => setCapacityThreshold(Number(e.target.value))}
                        className="w-full h-2 bg-slate-200 dark:bg-slate-900 rounded-lg appearance-none cursor-pointer accent-cyan-500 dark:accent-cyan-400 border border-slate-300 dark:border-slate-800"
                      />
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">
                        A ship is critical when capacity exceeds this threshold and uses a plasma core.
                      </p>
                    </div>

                    {/* Parameter 2: Toggles */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-200 dark:border-slate-900/60">
                      
                      {/* Auto Venting System */}
                      <div className="flex justify-between items-center bg-slate-50 dark:bg-slate-900/30 border border-slate-200 dark:border-slate-900 rounded-xl p-4">
                        <div className="space-y-1 pr-4">
                          <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase">Auto Venting</label>
                          <p className="text-[9px] text-slate-500 dark:text-slate-400">Automate reactor core pressure venting cycles.</p>
                        </div>
                        <input
                          type="checkbox"
                          checked={autoVent}
                          onChange={(e) => setAutoVent(e.target.checked)}
                          className="w-9 h-5 rounded-full bg-slate-200 dark:bg-slate-900 appearance-none checked:bg-cyan-500 cursor-pointer transition-all border border-slate-300 dark:border-slate-800 relative after:content-[''] after:w-4 after:h-4 after:rounded-full after:bg-slate-450 dark:after:bg-slate-600 checked:after:bg-white after:absolute after:top-0.5 after:left-0.5 checked:after:left-4.5 after:transition-all"
                        />
                      </div>

                      {/* Security Scanner */}
                      <div className="flex justify-between items-center bg-slate-50 dark:bg-slate-900/30 border border-slate-200 dark:border-slate-900 rounded-xl p-4">
                        <div className="space-y-1 pr-4">
                          <label className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase">Subspace Alerts</label>
                          <p className="text-[9px] text-slate-500 dark:text-slate-400">Send warnings to terminal logs.</p>
                        </div>
                        <input
                          type="checkbox"
                          checked={securityScan}
                          onChange={(e) => setSecurityScan(e.target.checked)}
                          className="w-9 h-5 rounded-full bg-slate-200 dark:bg-slate-900 appearance-none checked:bg-cyan-500 cursor-pointer transition-all border border-slate-300 dark:border-slate-800 relative after:content-[''] after:w-4 after:h-4 after:rounded-full after:bg-slate-450 dark:after:bg-slate-600 checked:after:bg-white after:absolute after:top-0.5 after:left-0.5 checked:after:left-4.5 after:transition-all"
                        />
                      </div>

                    </div>

                    {/* Action buttons */}
                    <div className="pt-6 border-t border-slate-200 dark:border-slate-900 flex items-center justify-between gap-4">
                      {paramSavedMsg ? (
                        <span className="text-xs text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1.5">
                          <ShieldCheck size={16} /> Parameters saved and synchronized.
                        </span>
                      ) : (
                        <span></span>
                      )}
                      
                      <button
                        onClick={handleSaveParams}
                        className="px-6 py-3 bg-cyan-600 hover:bg-cyan-500 border border-cyan-400/30 text-white font-mono text-xs font-bold tracking-wider rounded-xl cursor-pointer shadow-[0_0_15px_rgba(0,240,255,0.25)] transition-all"
                      >
                        SYNC COMMAND CORE
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
