// ============================================================
// React Query — Global QueryClient configuration
// ============================================================

import { QueryClient } from '@tanstack/react-query';

/**
 * Create a QueryClient with optimized default options:
 * - 5 min staleTime to minimize unnecessary refetches
 * - 10 min gcTime (formerly cacheTime) for garbage collection
 * - No refetch on window focus for controlled data flow
 * - Single retry for resilience without excessive retries
 */
export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 5 * 60 * 1000,       // 5 minutes
            gcTime: 10 * 60 * 1000,          // 10 minutes
            refetchOnWindowFocus: false,
            retry: 1,
            placeholderData: (prev: unknown) => prev,  // Keep previous data while fetching
        },
        mutations: {
            retry: 0,
        },
    },
});
