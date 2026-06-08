import { useState, useEffect, useCallback } from 'react';
import { fetchShips } from '../services/shipService';

/**
 * Custom React hook that interfaces with the ship database service.
 * Manages reactive loading, error state, and ship records.
 *
 * @returns {Object} { ships, loading, error, refetch }
 */
export const useShips = () => {
  const [ships, setShips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadFleetData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const normalizedData = await fetchShips();
      setShips(normalizedData);
    } catch (err) {
      console.error('Error fetching fleet database:', err);
      setError(
        err.response?.data?.message || 
        err.message || 
        'Failed to connect to Galactica Command database.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch fleet stats on mounting
  useEffect(() => {
    loadFleetData();
  }, [loadFleetData]);

  return {
    ships,
    loading,
    error,
    refetch: loadFleetData
  };
};
