// ============================================================
// Auth Slice — Manages authentication state
// ============================================================

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { User } from '@/lib/types';

interface AuthState {
    user: User | null;
    accessToken: string | null;
    refreshToken: string | null;
    isAuthenticated: boolean;
    isLoading: boolean;
}

/** Load initial auth state from localStorage */
const loadAuthState = (): AuthState => {
    if (typeof window === 'undefined') {
        return {
            user: null,
            accessToken: null,
            refreshToken: null,
            isAuthenticated: false,
            isLoading: true,
        };
    }

    const user = localStorage.getItem('user');
    const accessToken = localStorage.getItem('accessToken');
    const refreshToken = localStorage.getItem('refreshToken');

    return {
        user: user ? JSON.parse(user) : null,
        accessToken,
        refreshToken,
        isAuthenticated: !!accessToken,
        isLoading: false,
    };
};

const authSlice = createSlice({
    name: 'auth',
    initialState: loadAuthState(),
    reducers: {
        /** Set credentials after login/register */
        setCredentials: (
            state,
            action: PayloadAction<{
                user: User;
                accessToken: string;
                refreshToken: string;
            }>
        ) => {
            const { user, accessToken, refreshToken } = action.payload;
            state.user = user;
            state.accessToken = accessToken;
            state.refreshToken = refreshToken;
            state.isAuthenticated = true;
            state.isLoading = false;

            // Persist to localStorage
            localStorage.setItem('user', JSON.stringify(user));
            localStorage.setItem('accessToken', accessToken);
            localStorage.setItem('refreshToken', refreshToken);
        },

        /** Clear all auth state (logout) */
        clearCredentials: (state) => {
            state.user = null;
            state.accessToken = null;
            state.refreshToken = null;
            state.isAuthenticated = false;
            state.isLoading = false;

            localStorage.removeItem('user');
            localStorage.removeItem('accessToken');
            localStorage.removeItem('refreshToken');
        },

        /** Mark loading as complete (for SSR hydration) */
        setLoaded: (state) => {
            state.isLoading = false;
        },
    },
});

export const { setCredentials, clearCredentials, setLoaded } = authSlice.actions;
export default authSlice.reducer;
