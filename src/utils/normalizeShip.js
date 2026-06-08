/**
 * Cleans price strings and converts them into standard numeric values.
 * Handles shorthand strings (e.g. "100M", "50K"), formatted currencies (e.g. "$75,000 credits"),
 * and special text-based values like "Priceless" or "Unknown".
 *
 * @param {string|number} rawPrice
 * @returns {number}
 */
export function cleanPrice(rawPrice) {
  if (rawPrice === null || rawPrice === undefined) return 0;
  if (typeof rawPrice === 'number') return rawPrice;

  const cleanStr = String(rawPrice).trim().toLowerCase();

  // Special text values safely map to 0
  if (
    cleanStr === 'priceless' ||
    cleanStr === 'infinite' ||
    cleanStr === 'n/a' ||
    cleanStr === 'unknown' ||
    cleanStr === 'none' ||
    cleanStr === ''
  ) {
    return 0;
  }

  // Regex check for numeric shorthand formats (e.g., "100M", "50k")
  const shorthandMatch = cleanStr.match(/^([\d.]+)\s*([mkgb])(?:illion|redits|ollars)?$/i);
  if (shorthandMatch) {
    const value = parseFloat(shorthandMatch[1]);
    const unit = shorthandMatch[2].toLowerCase();
    if (unit === 'm') return value * 1_000_000;
    if (unit === 'k') return value * 1_000;
    if (unit === 'b') return value * 1_000_000_000;
    if (unit === 'g') return value * 1_000_000_000; // Giga/G
  }

  // Strip common symbols and noise: $, commas, spaces, trailing text
  let sanitized = cleanStr.replace(/[$,\s]/g, '');

  // Strip trailing "credits" or similar words if any
  sanitized = sanitized.replace(/credits?|usd|credits/g, '');

  // Check for residual suffix markers (e.g. "100mcredits" -> "100m")
  if (/[0-9]m$/.test(sanitized)) {
    return parseFloat(sanitized.slice(0, -1)) * 1_000_000;
  }
  if (/[0-9]k$/.test(sanitized)) {
    return parseFloat(sanitized.slice(0, -1)) * 1_000;
  }

  const parsed = parseFloat(sanitized);
  return isNaN(parsed) ? 0 : parsed;
}

/**
 * Cleans capacity strings and converts them into standard integers.
 * Handles units (e.g. "5000 tons", "150 souls") and variable categories.
 *
 * @param {string|number} rawCapacity
 * @returns {number}
 */
export function cleanCapacity(rawCapacity) {
  if (rawCapacity === null || rawCapacity === undefined) return 0;
  if (typeof rawCapacity === 'number') return Math.floor(rawCapacity);

  const cleanStr = String(rawCapacity).trim().toLowerCase();

  // Special text values map to 0
  if (
    cleanStr === 'variable' ||
    cleanStr === 'n/a' ||
    cleanStr === 'unknown' ||
    cleanStr === 'none' ||
    cleanStr === ''
  ) {
    return 0;
  }

  // Extract leading digits, ignoring commas and spaces
  const numbersOnlyMatch = cleanStr.replace(/[,\s]/g, '').match(/^([\d.]+)/);
  if (numbersOnlyMatch) {
    const parsed = parseInt(numbersOnlyMatch[1], 10);
    return isNaN(parsed) ? 0 : parsed;
  }

  const parsed = parseInt(cleanStr, 10);
  return isNaN(parsed) ? 0 : parsed;
}

/**
 * Normalizes a messy raw ship data object into a clean, structured schema.
 * Employs optional chaining to guarantee robust, crash-free execution.
 *
 * @param {Object} rawShip
 * @returns {Object|null}
 */
export function normalizeShip(rawShip) {
  if (!rawShip) return null;

  // 1. Name normalization (shipName, ship_name, ShipName)
  const name = rawShip.shipName ?? rawShip.ship_name ?? rawShip.ShipName ?? "Classified Vessel";

  // 2. Class normalization (shipClass, ship_class, ShipClass)
  const shipClass = rawShip.shipClass ?? rawShip.ship_class ?? rawShip.ShipClass ?? "Frigate";

  // 3. Price normalization (price, Price, cost)
  const rawPrice = rawShip.price ?? rawShip.Price ?? rawShip.cost ?? 0;
  const price = cleanPrice(rawPrice);

  // 4. Capacity normalization (capacity, Capacity, max_passengers)
  const rawCapacity = rawShip.capacity ?? rawShip.Capacity ?? rawShip.max_passengers ?? 0;
  const capacity = cleanCapacity(rawCapacity);

  // 5. Status normalization (status, ship_status, Condition)
  const status = rawShip.status ?? rawShip.ship_status ?? rawShip.Condition ?? "Active";

  // 6. Manufacture date normalization (manufactureDate, manufactured_at, DateOfBuild)
  const manufactureDate = rawShip.manufactureDate ?? rawShip.manufactured_at ?? rawShip.DateOfBuild ?? "Sector Epoch";

  // 7. Core Type normalization (nested inside technical_specs.engine_data.core_type)
  const coreType = rawShip.technical_specs?.engine_data?.core_type ??
                   rawShip.technicalSpecs?.engineData?.coreType ??
                   rawShip.core_type ??
                   "fission"; // Default core type if completely missing

  // Optional details
  const registry = rawShip.registry ?? rawShip.registry_number ?? rawShip.RegistryNumber ?? "REG-UNK";
  const origin = rawShip.origin ?? rawShip.origin_sector ?? rawShip.SectorOfOrigin ?? "Sector 0";
  const image = rawShip.image ?? rawShip.imageUrl ?? rawShip.image_url ?? "";
  const id = rawShip.id ?? rawShip.ship_id ?? String(name).toLowerCase().replace(/\s+/g, '-');

  return {
    id,
    name,
    shipClass,
    price,
    capacity,
    status,
    manufactureDate,
    coreType,
    registry,
    origin,
    image,
  };
}
