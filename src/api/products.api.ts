// ============================================================
// Products API — CRUD + paginated listing with filters
// ============================================================

import api from '@/lib/axios';
import type {
    Product,
    ApiResponse,
    PaginatedResponse,
    ProductQueryParams,
    CreateProductPayload,
} from '@/lib/types';

/** Get paginated products with optional search, filter, and sort */
export const getProducts = async (
    params: ProductQueryParams = {}
): Promise<PaginatedResponse<Product>> => {
    const { data } = await api.get<PaginatedResponse<Product>>('/products', { params });
    return data;
};

/** Get a single product by ID */
export const getProductById = async (id: string): Promise<ApiResponse<Product>> => {
    const { data } = await api.get<ApiResponse<Product>>(`/products/${id}`);
    return data;
};

/** Create a new product (admin) */
export const createProduct = async (
    payload: CreateProductPayload
): Promise<ApiResponse<Product>> => {
    const { data } = await api.post<ApiResponse<Product>>('/products', payload);
    return data;
};

/** Update an existing product (admin) */
export const updateProduct = async (
    id: string,
    payload: Partial<CreateProductPayload>
): Promise<ApiResponse<Product>> => {
    const { data } = await api.put<ApiResponse<Product>>(`/products/${id}`, payload);
    return data;
};

/** Delete a product (admin) */
export const deleteProduct = async (id: string): Promise<void> => {
    await api.delete(`/products/${id}`);
};
