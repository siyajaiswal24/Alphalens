import { useState, useEffect, useRef } from 'react';
import { streamAnalyzeCompany } from '../services/api';
import { PIPELINE_STEPS } from '../constants';

/**
 * Hook to manage the SSE research stream logic.
 * @param {string} companyName 
 * @param {number} attempt 
 * @param {Function} onComplete 
 * @returns {{ completedKeys: string[], log: string[], error: string | null }}
 */
export const useResearchStream = (companyName, attempt, onComplete) => {
    const [completedKeys, setCompletedKeys] = useState([]);
    const [log, setLog] = useState([]);
    const [error, setError] = useState(null);
    const stopRef = useRef(null);

    // Keep a stable ref for onComplete to prevent unnecessary re-runs
    const onCompleteRef = useRef(onComplete);
    useEffect(() => {
        onCompleteRef.current = onComplete;
    }, [onComplete]);

    useEffect(() => {
        if (!companyName) return;

        setCompletedKeys([]);
        setError(null);
        setLog([`Connecting to research stream for ${companyName}...`]);

        stopRef.current = streamAnalyzeCompany(companyName, {
            onProgress: ({ node, label }) => {
                setCompletedKeys((prev) => (prev.includes(node) ? prev : [...prev, node]));
                setLog((prev) => [...prev, `✓ ${label}`]);
            },
            onComplete: (data) => {
                setCompletedKeys(PIPELINE_STEPS.map((s) => s.key));
                setLog((prev) => [...prev, '✓ Report ready']);
                setTimeout(() => onCompleteRef.current?.(data), 700);
            },
            onError: (err) => {
                setError(err.message || 'Something went wrong while researching this company.');
            },
        });

        return () => stopRef.current?.();
    }, [companyName, attempt]);

    return { completedKeys, log, error };
};
