export const isCriticalShip = (ship, threshold = 100) => {
  if (!ship) return false;
  const capacity = ship.capacity ?? 0;
  const coreType = String(ship.coreType ?? "").trim().toLowerCase();
  return capacity > threshold && coreType === "plasma";
};

/**
 * Formats a numeric price into a readable credits string with abbreviations.
 * E.g., 15000000 -> "15.0M Credits", 75000 -> "75.0K Credits", 0 -> "Classified / Priceless"
 *
 * @param {number} price
 * @returns {string}
 */
export const formatPrice = (price) => {
  if (!price || price <= 0) return "Classified / Priceless";
  if (price >= 1_000_000_000) {
    return `${(price / 1_000_000_000).toFixed(1)}B Credits`;
  }
  if (price >= 1_000_000) {
    return `${(price / 1_000_000).toFixed(1)}M Credits`;
  }
  if (price >= 1_000) {
    return `${(price / 1_000).toFixed(1)}K Credits`;
  }
  return `${price.toLocaleString()} Credits`;
};

/**
 * Returns CSS color mappings corresponding to the engine core type.
 *
 * @param {string} coreType
 * @returns {string} Tailwind CSS classes
 */
export const getCoreColor = (coreType) => {
  const type = String(coreType).toLowerCase();
  switch (type) {
    case "plasma":
      return "text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-950/45 border-red-200 dark:border-red-500/30";
    case "fission":
      return "text-amber-800 dark:text-yellow-400 bg-amber-50 dark:bg-yellow-950/45 border-amber-200 dark:border-yellow-500/30";
    case "fusion":
      return "text-cyan-700 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-950/45 border-cyan-200 dark:border-cyan-500/30";
    case "antimatter":
      return "text-purple-700 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/45 border-purple-200 dark:border-purple-500/30";
    case "quantum":
      return "text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/45 border-emerald-200 dark:border-emerald-500/30";
    default:
      return "text-slate-700 dark:text-slate-400 bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-slate-700/30";
  }
};

/**
 * Normalizes ship status text and returns corresponding visual classes.
 *
 * @param {string} status
 * @returns {Object} { text, classes }
 */
export const getStatusBadge = (status) => {
  const stat = String(status).toLowerCase();
  
  if (stat === "active" || stat === "operational" || stat === "flight") {
    return {
      text: "OPERATIONAL",
      classes: "bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/20 shadow-sm dark:shadow-[0_0_8px_rgba(16,185,129,0.1)]"
    };
  }
  
  if (stat === "maintenance" || stat === "refit" || stat === "docked" || stat === "drydock") {
    return {
      text: "MAINTENANCE",
      classes: "bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-500/20 shadow-sm dark:shadow-[0_0_8px_rgba(245,158,11,0.1)]"
    };
  }
  
  if (stat === "critical" || stat === "offline" || stat === "damaged" || stat === "decommissioned") {
    return {
      text: "ALERT STATUS",
      classes: "bg-rose-50 dark:bg-rose-950/30 text-rose-700 dark:text-rose-400 border border-rose-200 dark:border-rose-500/20 shadow-sm dark:shadow-[0_0_8px_rgba(244,63,94,0.1)]"
    };
  }

  return {
    text: status.toUpperCase(),
    classes: "bg-slate-100 dark:bg-slate-950/30 text-slate-700 dark:text-slate-400 border border-slate-200 dark:border-slate-800"
  };
};
