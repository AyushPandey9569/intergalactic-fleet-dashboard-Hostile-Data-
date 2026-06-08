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
      return "text-red-400 bg-red-950/45 border-red-500/30";
    case "fission":
      return "text-yellow-400 bg-yellow-950/45 border-yellow-500/30";
    case "fusion":
      return "text-cyan-400 bg-cyan-950/45 border-cyan-500/30";
    case "antimatter":
      return "text-purple-400 bg-purple-950/45 border-purple-500/30";
    case "quantum":
      return "text-emerald-400 bg-emerald-950/45 border-emerald-500/30";
    default:
      return "text-slate-400 bg-slate-900 border-slate-700/30";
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
      classes: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 shadow-[0_0_8px_rgba(16,185,129,0.1)]"
    };
  }
  
  if (stat === "maintenance" || stat === "refit" || stat === "docked" || stat === "drydock") {
    return {
      text: "MAINTENANCE",
      classes: "bg-amber-500/10 text-amber-400 border border-amber-500/20 shadow-[0_0_8px_rgba(245,158,11,0.1)]"
    };
  }
  
  if (stat === "critical" || stat === "offline" || stat === "damaged" || stat === "decommissioned") {
    return {
      text: "ALERT STATUS",
      classes: "bg-rose-500/10 text-rose-400 border border-rose-500/20 shadow-[0_0_8px_rgba(244,63,94,0.1)]"
    };
  }

  return {
    text: status.toUpperCase(),
    classes: "bg-slate-500/10 text-slate-400 border border-slate-500/20"
  };
};
