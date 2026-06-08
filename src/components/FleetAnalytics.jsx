import React from 'react';
import { motion } from 'framer-motion';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  PieChart, 
  Pie, 
  Cell,
  Legend
} from 'recharts';
import { Activity, BarChart2, PieChart as PieIcon } from 'lucide-react';

// Color themes for Recharts cells
const COLOR_PALETTE = {
  plasma: '#ff0055',       // Cyber Red
  fusion: '#00f0ff',       // Cyber Blue
  fission: '#eab308',      // Gold/Yellow
  antimatter: '#a855f7',   // Purple
  quantum: '#10b981',      // Emerald Green
  other: '#64748b'
};

const CHART_COLORS = ['#00f0ff', '#a855f7', '#eab308', '#10b981', '#f97316', '#ec4899'];

/**
 * FleetAnalytics component that displays visual charts of fleet composition.
 *
 * @param {Object} props
 * @param {Array} props.ships - Normalized ship objects.
 */
export const FleetAnalytics = ({ ships = [] }) => {
  if (ships.length === 0) return null;

  // 1. Process Core Type Data for PieChart
  const coreTypeCounts = ships.reduce((acc, ship) => {
    const core = String(ship.coreType).toLowerCase();
    acc[core] = (acc[core] || 0) + 1;
    return acc;
  }, {});

  const corePieData = Object.keys(coreTypeCounts).map(core => ({
    name: core.toUpperCase(),
    value: coreTypeCounts[core]
  }));

  // 2. Process Class Data for BarChart
  const classCounts = ships.reduce((acc, ship) => {
    const shipClass = ship.shipClass || 'Utility';
    acc[shipClass] = (acc[shipClass] || 0) + 1;
    return acc;
  }, {});

  const classBarData = Object.keys(classCounts).map(shipClass => ({
    name: shipClass,
    Count: classCounts[shipClass]
  })).sort((a, b) => b.Count - a.Count);

  // Custom tooltips matching the dashboard aesthetic
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-slate-950/95 border border-slate-200 dark:border-slate-800 rounded-xl p-3 shadow-2xl font-mono text-xs text-slate-600 dark:text-slate-300">
          <p className="font-bold text-slate-800 dark:text-white mb-1">{payload[0].name}</p>
          <p className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: payload[0].color || '#00f0ff' }}></span>
            Quantity: <span className="text-cyan-600 dark:text-cyan-400 font-bold">{payload[0].value}</span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.6 }}
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8"
    >
      {/* Chart 1: Bar Chart of Vessel Classes */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-200 dark:border-slate-800/80 bg-white/20 dark:bg-slate-950/20 lg:col-span-7 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-4 border-b border-slate-200 dark:border-slate-900 pb-3">
            <BarChart2 className="text-cyan-650 dark:text-cyan-400" size={18} />
            <h3 className="text-sm font-bold font-mono text-slate-800 dark:text-white uppercase tracking-wider">
              Vessel Class Distribution
            </h3>
          </div>
          <p className="text-xs text-slate-550 dark:text-slate-500 font-mono mb-4">
            Quantity breakdown of fleet inventory sorted by classification count.
          </p>
        </div>
        
        <div className="h-[240px] w-full mt-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={classBarData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
              <XAxis 
                dataKey="name" 
                stroke="#475569" 
                fontSize={10} 
                tickLine={false} 
                fontFamily="Share Tech Mono"
              />
              <YAxis 
                stroke="#475569" 
                fontSize={10} 
                tickLine={false} 
                fontFamily="Share Tech Mono"
                allowDecimals={false}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(0, 240, 255, 0.03)' }} />
              <Bar dataKey="Count" fill="#00f0ff" radius={[4, 4, 0, 0]}>
                {classBarData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Chart 2: Pie Chart of Engine Core Types */}
      <div className="glass-panel p-6 rounded-2xl border border-slate-200 dark:border-slate-800/80 bg-white/20 dark:bg-slate-950/20 lg:col-span-5 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-4 border-b border-slate-200 dark:border-slate-900 pb-3">
            <PieIcon className="text-purple-600 dark:text-purple-400" size={18} />
            <h3 className="text-sm font-bold font-mono text-slate-800 dark:text-white uppercase tracking-wider">
              Engine Core Distribution
            </h3>
          </div>
          <p className="text-xs text-slate-550 dark:text-slate-500 font-mono mb-4">
            Proportion of active engine core designs (monitor Red alert states).
          </p>
        </div>

        <div className="h-[220px] w-full flex items-center justify-center relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Tooltip content={<CustomTooltip />} />
              <Pie
                data={corePieData}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={80}
                paddingAngle={4}
                dataKey="value"
              >
                {corePieData.map((entry) => {
                  const key = String(entry.name).toLowerCase();
                  const cellColor = COLOR_PALETTE[key] || COLOR_PALETTE.other;
                  return <Cell key={`cell-${entry.name}`} fill={cellColor} />;
                })}
              </Pie>
              <Legend 
                verticalAlign="bottom" 
                height={36} 
                iconSize={8}
                iconType="circle"
                wrapperStyle={{ fontSize: '10px', fontFamily: 'Share Tech Mono', color: '#94a3b8' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </motion.div>
  );
};

export default FleetAnalytics;
