// ============================================================
// Orders API — Create, list, detail, admin operations
// ============================================================

import api from '@/lib/axios';
import type {
    Order,
    ApiResponse,
    PaginatedResponse,
    CreateOrderPayload,
} from '@/lib/types';

/** Create a new order */
export const createOrder = async (
    payload: CreateOrderPayload
): Promise<ApiResponse<Order>> => {
    const { data } = await api.post<ApiResponse<Order>>('/orders', payload);
    return data;
};

/** Get logged-in user's orders */
export const getUserOrders = async (
    params: { page?: number; limit?: number } = {}
): Promise<PaginatedResponse<Order>> => {
    const { data } = await api.get<PaginatedResponse<Order>>('/orders', { params });
    return data;
};

/** Get a single order by ID */
export const getOrderById = async (id: string): Promise<ApiResponse<Order>> => {
    const { data } = await api.get<ApiResponse<Order>>(`/orders/${id}`);
    return data;
};

/** Get all orders — admin only */
export const getAllOrders = async (
    params: { page?: number; limit?: number; status?: string } = {}
): Promise<PaginatedResponse<Order>> => {
    const { data } = await api.get<PaginatedResponse<Order>>('/admin/orders', { params });
    return data;
};

/** Update order status — admin only */
export const updateOrderStatus = async (
    id: string,
    status: string
): Promise<ApiResponse<Order>> => {
    const { data } = await api.put<ApiResponse<Order>>(`/admin/orders/${id}`, { status });
    return data;
};
