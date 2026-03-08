// ============================================================
// Custom Hooks — useDebounce + useIntersectionObserver
// ============================================================

import { useState, useEffect, useRef, useCallback } from 'react';
import { useDispatch, useSelector, TypedUseSelectorHook } from 'react-redux';
import type { RootState, AppDispatch } from '@/store/store';

// ---- Typed Redux Hooks ----
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

// ---- useDebounce ----
/**
 * Debounces a value by the specified delay.
 * Used for search inputs to delay API calls by 500ms.
 */
export function useDebounce<T>(value: T, delay: number = 500): T {
    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(() => {
        const timer = setTimeout(() => setDebouncedValue(value), delay);
        return () => clearTimeout(timer);
    }, [value, delay]);

    return debouncedValue;
}

// ---- useIntersectionObserver ----
/**
 * Returns a ref to attach to a sentinel element.
 * Calls `onIntersect` when the element becomes visible.
 * Used for infinite scroll - triggers loading more when user scrolls to bottom.
 */
export function useIntersectionObserver(
    onIntersect: () => void,
    options?: { enabled?: boolean; threshold?: number }
) {
    const { enabled = true, threshold = 0.1 } = options || {};
    const ref = useRef<HTMLDivElement>(null);

    const handleIntersect = useCallback(
        (entries: IntersectionObserverEntry[]) => {
            if (entries[0]?.isIntersecting && enabled) {
                onIntersect();
            }
        },
        [onIntersect, enabled]
    );

    useEffect(() => {
        const element = ref.current;
        if (!element || !enabled) return;

        const observer = new IntersectionObserver(handleIntersect, {
            threshold,
        });

        observer.observe(element);

        return () => observer.disconnect();
    }, [handleIntersect, enabled, threshold]);

    return ref;
}
