// ============================================================
// Auth Hydration — Syncs localStorage state to Redux on mount
// ============================================================

'use client';

import { useEffect } from 'react';
import { useAppDispatch } from '@/hooks';
import { setCredentials, setLoaded } from '@/store/slices/authSlice';

/**
 * Renders nothing visible. On mount, reads localStorage and
 * dispatches setCredentials (if tokens exist) or setLoaded
 * so the auth state is ready before any route guards check it.
 */
export default function AuthHydration() {
    const dispatch = useAppDispatch();

    useEffect(() => {
        const user = localStorage.getItem('user');
        const accessToken = localStorage.getItem('accessToken');
        const refreshToken = localStorage.getItem('refreshToken');

        if (user && accessToken && refreshToken) {
            dispatch(
                setCredentials({
                    user: JSON.parse(user),
                    accessToken,
                    refreshToken,
                })
            );
        } else {
            dispatch(setLoaded());
        }
    }, [dispatch]);

    return null;
}
