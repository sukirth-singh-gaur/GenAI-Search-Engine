import { useState } from 'react';
import { api, SearchResponse } from '@/lib/api';

export function useSearch() {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [result, setResult] = useState<SearchResponse | null>(null);

    const search = async (query: string, sessionId?: number) => {
        setIsLoading(true);
        setError(null);
        try {
            const data = await api.search({ query, session_id: sessionId });
            setResult(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An error occurred');
        } finally {
            setIsLoading(false);
        }
    };

    return {
        search,
        isLoading,
        error,
        result
    };
}
