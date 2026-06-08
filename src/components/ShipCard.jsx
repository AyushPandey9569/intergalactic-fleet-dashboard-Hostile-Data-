import React from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldAlert, 
  Users, 
  Coins, 
  Calendar, 
  Cpu, 
  Compass, 
  Anchor,
  Activity
} from 'lucide-react';
import { isCriticalShip, formatPrice, getCoreColor, getStatusBadge } from '../utils/shipHelpers';

/**
 * ShipCard component that displays details for a single fleet vessel.
 * Applies critical alerts when both conditions are met.
 *
 * @param {Object} props
 * @param {Object} props.ship - The normalized ship object.
 */
export const ShipCard = ({ ship, capacityThreshold = 100 }) => {
  const isCritical = isCriticalShip(ship, capacityThreshold);
  const statusInfo = getStatusBadge(ship.status);
  const coreColorClass = getCoreColor(ship.coreType);

  // Define scale/glow animation variants for critical ships using Framer Motion
  const cardVariants = {
    normal: {
      scale: 1,
      y: 0,
    },
    critical: {
      scale: [1, 1.015, 1],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }
    },
    hover: {
      y: -6,
      transition: { duration: 0.2, ease: "easeOut" }
    }
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="normal"
      animate={isCritical ? "critical" : "normal"}
      whileHover="hover"
      className={`relative rounded-2xl p-6 glass-panel flex flex-col justify-between h-[360px] overflow-hidden ${
        isCritical 
          ? "border-cyber-red animate-red-alert bg-rose-50/70 dark:bg-red-950/20 shadow-[0_0_15px_rgba(255,0,85,0.05)] dark:shadow-[0_0_20px_rgba(255,0,85,0.15)]" 
          : "border-slate-200 dark:border-slate-800/80 hover:border-cyan-500 dark:hover:border-cyan-500/30 bg-white/30 dark:bg-slate-900/30 shadow-sm dark:shadow-[0_8px_32px_rgba(0,0,0,0.25)]"
      }`}
    >
      {/* Background Grid Pattern inside card */}
      <div className="absolute inset-0 grid-bg opacity-[0.04] pointer-events-none"></div>

      {/* Critical Core Glow Overlay */}
      {isCritical && (
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-red-500 to-transparent shadow-[0_0_15px_#ff0055]"></div>
      )}

      {/* Card Body */}
      <div>
        {/* Top Header Row */}
        <div className="flex justify-between items-start mb-4 gap-2">
          <div className="space-y-1 min-w-0">
            <div className="flex items-center gap-2">
              <h4 className="font-mono text-[10px] text-slate-500 tracking-widest truncate">
                {ship.registry}
              </h4>
              {/* Visual HUD signal detail */}
              <div className="flex gap-0.5 items-end h-2.5 opacity-60" title="Subspace link signal strength">
                <div className="w-[1.5px] h-[3px] bg-slate-400 dark:bg-slate-500"></div>
                <div className="w-[1.5px] h-[5px] bg-slate-400 dark:bg-slate-500"></div>
                <div className="w-[1.5px] h-[7px] bg-cyan-500 dark:bg-cyan-400"></div>
                <div className="w-[1.5px] h-[9px] bg-cyan-500 dark:bg-cyan-400"></div>
              </div>
            </div>
            <h3 className="text-lg font-bold font-hud text-slate-800 dark:text-white tracking-wide truncate uppercase">
              {ship.name}
            </h3>
          </div>
          
          <div className="flex flex-col items-end gap-1.5 shrink-0">
            <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-mono font-medium tracking-wider ${statusInfo.classes}`}>
              {statusInfo.text}
            </span>
            {isCritical && (
              <span className="inline-flex items-center gap-1 text-[9px] px-2 py-0.5 bg-cyber-red text-white rounded font-mono font-black tracking-wider shadow-[0_0_8px_rgba(255,0,85,0.4)] animate-pulse">
                <ShieldAlert size={10} />
                CRITICAL CORE
              </span>
            )}
          </div>
        </div>

        {/* Description / Sector Detail */}
        <div className="bg-slate-50 dark:bg-slate-950/45 border border-slate-200 dark:border-slate-900 rounded-xl p-3 mb-5 flex items-center justify-between">
          <div className="flex items-center gap-2 min-w-0">
            <Compass size={14} className="text-slate-500 dark:text-slate-400 shrink-0" />
            <span className="font-mono text-xs text-slate-600 dark:text-slate-400 truncate">
              Sector: <span className="text-cyan-700 dark:text-cyan-400 font-semibold">{ship.origin}</span>
            </span>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <Anchor size={12} className="text-slate-500 dark:text-slate-400" />
            <span className="font-mono text-[10px] text-slate-600 dark:text-slate-400">{ship.shipClass}</span>
          </div>
        </div>

        {/* Technical Details Grid */}
        <div className="space-y-3 font-mono text-xs text-slate-600 dark:text-slate-300">
          {/* Engine Core Type */}
          <div className="flex justify-between items-center py-1 border-b border-slate-100 dark:border-slate-900/60">
            <span className="text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
              <Cpu size={14} /> Core Type
            </span>
            <span className={`text-[10px] px-2 py-0.5 rounded border uppercase font-semibold tracking-wider ${coreColorClass}`}>
              {ship.coreType}
            </span>
          </div>

          {/* Passenger/Crew Capacity */}
          <div className="flex justify-between items-center py-1 border-b border-slate-100 dark:border-slate-900/60">
            <span className="text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
              <Users size={14} /> Capacity
            </span>
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              {ship.capacity === 0 ? "Variable / Classified" : `${ship.capacity.toLocaleString()} Units`}
            </span>
          </div>

          {/* Manufacture Date / Era */}
          <div className="flex justify-between items-center py-1">
            <span className="text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
              <Calendar size={14} /> Built Era
            </span>
            <span className="text-slate-700 dark:text-slate-400">
              {ship.manufactureDate}
            </span>
          </div>
        </div>
      </div>

      {/* Card Footer */}
      <div className="flex justify-between items-center mt-6 pt-4 border-t border-slate-100 dark:border-slate-900">
        <span className="font-mono text-[10px] text-slate-600 dark:text-slate-400 uppercase tracking-widest flex items-center gap-1">
          <Activity size={10} className={isCritical ? "text-red-500" : "text-cyan-600 dark:text-cyan-400"} />
          Value Rating
        </span>
        <div className="flex items-center gap-1.5">
          <Coins size={14} className="text-amber-600 dark:text-amber-400 shrink-0" />
          <span className="font-mono font-bold text-amber-700 dark:text-amber-400 text-sm">
            {formatPrice(ship.price)}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default ShipCard;
