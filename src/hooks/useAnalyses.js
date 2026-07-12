import { useState, useEffect } from 'react';
import { getAnalyses } from '../services/api';

/**
 * Hook to fetch and manage analysis history.
 * @param {number} limit 
 * @returns {{ analyses: Array, loading: boolean, error: string | null }}
 */
export const useAnalyses = (limit = 100) => {
    const [analyses, setAnalyses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let cancelled = false;
        setLoading(true);
        getAnalyses(limit)
            .then((data) => {
                if (!cancelled) setAnalyses(data);
            })
            .catch(() => {
                if (!cancelled) setError('Could not load analysis history. Is the backend running on port 5001?');
            })
            .finally(() => {
                if (!cancelled) setLoading(false);
            });
        return () => {
            cancelled = true;
        };
    }, [limit]);

    return { analyses, loading, error };
};
