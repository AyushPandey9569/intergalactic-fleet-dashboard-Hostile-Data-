import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Rocket, ShieldAlert, Coins, Users } from 'lucide-react';
import { formatPrice } from '../utils/shipHelpers';

/**
 * Sub-component to perform smooth count-up animations for numeric stats on mount.
 */
const AnimatedCounter = ({ target, duration = 1000, formatter = (v) => Math.floor(v).toLocaleString() }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime = null;
    const startValue = 0;
    const endValue = Number(target) || 0;

    if (endValue === 0) {
      setCount(0);
      return;
    }

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);
      
      // Easing function: easeOutQuad
      const easedPercentage = percentage * (2 - percentage);
      const currentValue = startValue + easedPercentage * (endValue - startValue);
      
      setCount(currentValue);

      if (progress < duration) {
        window.requestAnimationFrame(animate);
      } else {
        setCount(endValue);
      }
    };

    const animationFrame = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(animationFrame);
  }, [target, duration]);

  return <span>{formatter(count)}</span>;
};

/**
 * StatsBar component that calculates and visualizes fleet statistics
 * using animated metric cards.
 *
 * @param {Object} props
 * @param {Array} props.ships - List of normalized ships.
 */
export const StatsBar = ({ ships = [], capacityThreshold = 100 }) => {
  const totalShips = ships.length;
  
  // Calculate critical ships
  const criticalShips = ships.filter(ship => {
    const capacity = ship.capacity ?? 0;
    const coreType = String(ship.coreType ?? "").trim().toLowerCase();
    return capacity > capacityThreshold && coreType === "plasma";
  }).length;

  // Calculate total fleet value (ignoring 0/priceless for sum)
  const totalFleetValue = ships.reduce((sum, ship) => sum + (ship.price ?? 0), 0);

  // Calculate average capacity
  const avgCapacity = totalShips > 0 
    ? Math.round(ships.reduce((sum, ship) => sum + (ship.capacity ?? 0), 0) / totalShips) 
    : 0;

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
        ease: 'easeOut'
      }
    })
  };

  const statCards = [
    {
      title: "Total Vessels",
      value: totalShips,
      icon: <Rocket className="text-cyan-600 dark:text-cyan-400" size={24} />,
      borderClass: "border-slate-200 dark:border-slate-800/80",
      accentBg: "bg-cyan-500/5",
      glowColor: "rgba(0, 240, 255, 0.08)",
      formatter: (val) => Math.floor(val).toString()
    },
    {
      title: "Critical Red Alerts",
      value: criticalShips,
      icon: <ShieldAlert className={criticalShips > 0 ? "text-rose-500 animate-pulse" : "text-slate-400 dark:text-slate-500"} size={24} />,
      borderClass: criticalShips > 0 ? "border-rose-500/30 bg-rose-500/5 dark:bg-rose-950/5" : "border-slate-200 dark:border-slate-800/80",
      accentBg: criticalShips > 0 ? "bg-rose-500/5" : "bg-slate-50 dark:bg-slate-900/10",
      glowColor: criticalShips > 0 ? "rgba(255, 0, 85, 0.15)" : "rgba(255, 255, 255, 0)",
      formatter: (val) => Math.floor(val).toString()
    },
    {
      title: "Net Fleet Value",
      value: totalFleetValue,
      icon: <Coins className="text-amber-500 dark:text-amber-400" size={24} />,
      borderClass: "border-slate-200 dark:border-slate-800/80",
      accentBg: "bg-amber-500/5",
      glowColor: "rgba(245, 158, 11, 0.06)",
      formatter: (val) => formatPrice(val)
    },
    {
      title: "Avg Core Capacity",
      value: avgCapacity,
      icon: <Users className="text-indigo-600 dark:text-indigo-400" size={24} />,
      borderClass: "border-slate-200 dark:border-slate-800/80",
      accentBg: "bg-indigo-500/5",
      glowColor: "rgba(99, 102, 241, 0.06)",
      formatter: (val) => `${Math.floor(val).toLocaleString()} Units`
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {statCards.map((card, i) => (
        <motion.div
          key={card.title}
          custom={i}
          initial="hidden"
          animate="visible"
          variants={cardVariants}
          style={{ boxShadow: `inset 0 0 10px ${card.glowColor}` }}
          className={`glass-panel p-6 rounded-2xl border ${card.borderClass} ${card.accentBg} flex items-center justify-between overflow-hidden relative`}
        >
          {/* Grid lines inside stats card */}
          <div className="absolute inset-0 grid-bg opacity-5 dark:opacity-15 pointer-events-none"></div>
          
          <div className="relative z-10 space-y-2">
            <p className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-widest">{card.title}</p>
            <h3 className="text-2xl font-bold font-mono tracking-wide text-slate-800 dark:text-white">
              <AnimatedCounter target={card.value} formatter={card.formatter} />
            </h3>
          </div>
          
          <div className="p-3 bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 rounded-xl relative z-10 shadow-sm dark:shadow-lg">
            {card.icon}
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default StatsBar;
