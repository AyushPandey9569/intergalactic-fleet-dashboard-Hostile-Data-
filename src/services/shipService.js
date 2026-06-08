import axios from 'axios';
import { normalizeShip } from '../utils/normalizeShip';

const API_URL = '/ships.json';

/**
 * Fetches all fleet ships from the API endpoint and normalizes them.
 * Employs defensive checks to handle variations in API wrapping (e.g., raw arrays vs nested arrays).
 *
 * @returns {Promise<Array>} A promise resolving to an array of normalized ship objects.
 */
export const fetchShips = async () => {
  const response = await axios.get(API_URL);
  
  let rawShips = [];
  
  if (Array.isArray(response.data)) {
    rawShips = response.data;
  } else if (response.data && Array.isArray(response.data.ships)) {
    rawShips = response.data.ships;
  } else if (response.data && Array.isArray(response.data.data)) {
    rawShips = response.data.data;
  } else if (response.data && typeof response.data === 'object') {
    // Traverse keys looking for any array, fallback if data is wrapped dynamically
    const arrayKey = Object.keys(response.data).find(key => Array.isArray(response.data[key]));
    if (arrayKey) {
      rawShips = response.data[arrayKey];
    }
  }

  // Map raw data entries into normalized objects and filter out any invalid/null responses
  return rawShips.map(normalizeShip).filter(Boolean);
};
