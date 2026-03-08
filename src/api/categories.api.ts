// ============================================================
// Categories API — List and create categories
// ============================================================

import api from '@/lib/axios';
import type { Category, ApiResponse } from '@/lib/types';

/** Get all categories (public) */
export const getCategories = async (): Promise<ApiResponse<Category[]>> => {
    const { data } = await api.get<ApiResponse<Category[]>>('/categories');
    return data;
};

/** Create a new category (admin) */
export const createCategory = async (
    name: string
): Promise<ApiResponse<Category>> => {
    const { data } = await api.post<ApiResponse<Category>>('/categories', { name });
    return data;
};
