// ============================================================
// Admin Orders — Order management with status updates
// ============================================================

'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getAllOrders, updateOrderStatus } from '@/api/orders.api';
import StatusBadge from '@/components/ui/StatusBadge';
import { TableRowSkeleton } from '@/components/ui/Skeleton';
import toast from 'react-hot-toast';

const ORDER_STATUSES = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];

export default function AdminOrdersPage() {
    const queryClient = useQueryClient();
    const [page, setPage] = useState(1);
    const [statusFilter, setStatusFilter] = useState('');

    const { data, isLoading } = useQuery({
        queryKey: ['admin', 'orders', page, statusFilter],
        queryFn: () =>
            getAllOrders({ page, limit: 10, status: statusFilter || undefined }),
    });

    const orders = data?.data || [];
    const pagination = data?.pagination;

    const statusMutation = useMutation({
        mutationFn: ({ id, status }: { id: string; status: string }) =>
            updateOrderStatus(id, status),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin', 'orders'] });
            toast.success('Order status updated');
        },
        onError: () => toast.error('Failed to update order status'),
    });

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Orders</h1>
                    <p className="text-sm text-gray-500 mt-1">Manage all customer orders</p>
                </div>
                <select
                    value={statusFilter}
                    onChange={(e) => {
                        setStatusFilter(e.target.value);
                        setPage(1);
                    }}
                    className="px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-green-500 outline-none bg-white"
                >
                    <option value="">All Statuses</option>
                    {ORDER_STATUSES.map((status) => (
                        <option key={status} value={status} className="capitalize">
                            {status}
                        </option>
                    ))}
                </select>
            </div>

            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="text-left text-xs text-gray-500 uppercase tracking-wider border-b border-gray-100">
                                <th className="px-6 py-3 font-semibold">Order ID</th>
                                <th className="px-6 py-3 font-semibold">Customer</th>
                                <th className="px-6 py-3 font-semibold">Items</th>
                                <th className="px-6 py-3 font-semibold">Amount</th>
                                <th className="px-6 py-3 font-semibold">Status</th>
                                <th className="px-6 py-3 font-semibold">Date</th>
                                <th className="px-6 py-3 font-semibold">Update</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {isLoading
                                ? Array.from({ length: 5 }).map((_, i) => (
                                    <TableRowSkeleton key={i} cols={7} />
                                ))
                                : orders.map((order) => (
                                    <tr key={order._id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-3 text-sm font-medium text-gray-900">
                                            #{order._id.slice(-6).toUpperCase()}
                                        </td>
                                        <td className="px-6 py-3 text-sm text-gray-600">
                                            {typeof order.user === 'object' ? order.user.name : 'N/A'}
                                        </td>
                                        <td className="px-6 py-3 text-sm text-gray-600">
                                            {order.products.length} item{order.products.length !== 1 ? 's' : ''}
                                        </td>
                                        <td className="px-6 py-3 text-sm font-semibold text-gray-900">
                                            ₹{order.totalAmount.toFixed(2)}
                                        </td>
                                        <td className="px-6 py-3">
                                            <StatusBadge status={order.status} />
                                        </td>
                                        <td className="px-6 py-3 text-sm text-gray-500">
                                            {new Date(order.createdAt!).toLocaleDateString('en-IN', {
                                                day: 'numeric',
                                                month: 'short',
                                                year: 'numeric',
                                            })}
                                        </td>
                                        <td className="px-6 py-3">
                                            <select
                                                value={order.status}
                                                onChange={(e) =>
                                                    statusMutation.mutate({
                                                        id: order._id,
                                                        status: e.target.value,
                                                    })
                                                }
                                                disabled={statusMutation.isPending}
                                                className="px-2 py-1.5 text-xs border border-gray-200 rounded-lg outline-none bg-white cursor-pointer focus:ring-2 focus:ring-green-500 capitalize"
                                            >
                                                {ORDER_STATUSES.map((status) => (
                                                    <option key={status} value={status}>
                                                        {status}
                                                    </option>
                                                ))}
                                            </select>
                                        </td>
                                    </tr>
                                ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {pagination && pagination.totalPages > 1 && (
                    <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-between">
                        <p className="text-sm text-gray-500">
                            Page {pagination.page} of {pagination.totalPages}
                        </p>
                        <div className="flex gap-2">
                            <button
                                onClick={() => setPage((p) => Math.max(1, p - 1))}
                                disabled={!pagination.hasPrevPage}
                                className="px-3 py-1.5 text-sm border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-40 transition-colors"
                            >
                                Previous
                            </button>
                            <button
                                onClick={() => setPage((p) => p + 1)}
                                disabled={!pagination.hasNextPage}
                                className="px-3 py-1.5 text-sm border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-40 transition-colors"
                            >
                                Next
                            </button>
                        </div>
                    </div>
                )}

                {!isLoading && orders.length === 0 && (
                    <div className="p-12 text-center text-gray-500 text-sm">
                        No orders found{statusFilter ? ` with status "${statusFilter}"` : ''}
                    </div>
                )}
            </div>
        </div>
    );
}
