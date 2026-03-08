// ============================================================
// Auth API — Register, Login, Refresh, Logout
// ============================================================

import api from '@/lib/axios';
import type {
    AuthResponse,
    RefreshResponse,
    LoginPayload,
    RegisterPayload,
} from '@/lib/types';

/** Register a new user */
export const registerUser = async (payload: RegisterPayload): Promise<AuthResponse> => {
    const { data } = await api.post<AuthResponse>('/auth/register', payload);
    return data;
};

/** Login an existing user */
export const loginUser = async (payload: LoginPayload): Promise<AuthResponse> => {
    const { data } = await api.post<AuthResponse>('/auth/login', payload);
    return data;
};

/** Refresh access token using refresh token */
export const refreshAccessToken = async (refreshToken: string): Promise<RefreshResponse> => {
    const { data } = await api.post<RefreshResponse>('/auth/refresh', { refreshToken });
    return data;
};

/** Logout the current user */
export const logoutUser = async (): Promise<void> => {
    await api.post('/auth/logout');
};
