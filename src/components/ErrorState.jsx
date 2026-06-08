import React from 'react';
import { motion } from 'framer-motion';
import { AlertOctagon, RefreshCw } from 'lucide-react';

/**
 * ErrorState component that renders a stylized, sci-fi warning page
 * when API fetch failures occur, providing a responsive retry action.
 *
 * @param {Object} props
 * @param {string} props.message - The error message detail.
 * @param {Function} props.onRetry - Callback to trigger data reloading.
 */
export const ErrorState = ({ message, onRetry }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="max-w-md mx-auto my-12 p-8 rounded-3xl glass-panel border border-red-500/25 bg-red-950/10 text-center relative overflow-hidden scanline"
    >
      {/* Red ambient background blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-red-600/10 rounded-full blur-[80px] pointer-events-none"></div>

      {/* Futuristic hazard border accent */}
      <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-red-500 to-transparent"></div>

      <div className="flex justify-center mb-6">
        <div className="p-4 bg-red-500/10 rounded-2xl border border-red-500/40 text-red-500 animate-pulse">
          <AlertOctagon size={48} className="filter drop-shadow-[0_0_8px_rgba(239,68,68,0.5)]" />
        </div>
      </div>

      <h3 className="text-xl font-bold tracking-wider text-red-400 mb-2 uppercase font-mono">
        Comms Link Severed
      </h3>
      
      <p className="text-slate-400 text-sm mb-6 leading-relaxed">
        Unable to sync with the galactic database. The central beacon might be offline or blocked by solar radiation.
      </p>

      {/* Diagnostics code box */}
      <div className="bg-black/40 border border-slate-800/80 rounded-xl p-4 mb-8 text-left font-mono text-xs text-red-300 overflow-x-auto select-all">
        <span className="text-slate-600">DIAGNOSTIC_ERR:</span> {message || "CONNECTION_TIMEOUT_FAILURE"}
      </div>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onRetry}
        className="inline-flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-500 text-white rounded-xl font-mono text-sm tracking-wider font-semibold shadow-[0_0_15px_rgba(220,38,38,0.4)] border border-red-400/30 transition-colors cursor-pointer"
      >
        <RefreshCw size={16} className="animate-spin-slow" />
        RE-ESTABLISH LINK
      </motion.button>
    </motion.div>
  );
};

export default ErrorState;
