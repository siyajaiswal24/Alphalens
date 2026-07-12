import { useState, useEffect } from 'react';
import { getStats } from '../services/api';

/**
 * Hook to fetch stats from the backend.
 * @param {any} dep - dependency to trigger refetch
 * @returns {Object | null}
 */
export const useStats = (dep) => {
    const [stats, setStats] = useState(null);

    useEffect(() => {
        getStats().then(setStats).catch(() => setStats(null));
    }, [dep]);

    return stats;
};
