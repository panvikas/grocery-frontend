// ============================================================
// Users API — Admin user management
// ============================================================

import api from '@/lib/axios';
import type { User, ApiResponse, PaginatedResponse } from '@/lib/types';

/** Get all users (admin) — paginated */
export const getAllUsers = async (
    params: { page?: number; limit?: number } = {}
): Promise<PaginatedResponse<User>> => {
    const { data } = await api.get<PaginatedResponse<User>>('/users', { params });
    return data;
};

/** Get a single user by ID (admin) */
export const getUserById = async (id: string): Promise<ApiResponse<User>> => {
    const { data } = await api.get<ApiResponse<User>>(`/users/${id}`);
    return data;
};

/** Delete a user (admin) */
export const deleteUser = async (id: string): Promise<void> => {
    await api.delete(`/users/${id}`);
};
