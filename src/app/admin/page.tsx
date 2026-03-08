// ============================================================
// Admin Dashboard — Overview with stats cards
// ============================================================

'use client';

import { useQuery } from '@tanstack/react-query';
import { HiOutlineUsers, HiOutlineCube, HiOutlineClipboardList, HiOutlineCurrencyRupee } from 'react-icons/hi';
import { getAllUsers } from '@/api/users.api';
import { getProducts } from '@/api/products.api';
import { getAllOrders } from '@/api/orders.api';

export default function AdminDashboard() {
    const { data: usersData, isLoading: usersLoading } = useQuery({
        queryKey: ['admin', 'users', 'stats'],
        queryFn: () => getAllUsers({ limit: 1 }),
    });

    const { data: productsData, isLoading: productsLoading } = useQuery({
        queryKey: ['admin', 'products', 'stats'],
        queryFn: () => getProducts({ limit: 1 }),
    });

    const { data: ordersData, isLoading: ordersLoading } = useQuery({
        queryKey: ['admin', 'orders', 'stats'],
        queryFn: () => getAllOrders({ limit: 50 }),
    });

    const totalUsers = usersData?.pagination?.totalItems || 0;
    const totalProducts = productsData?.pagination?.totalItems || 0;
    const totalOrders = ordersData?.pagination?.totalItems || 0;
    const totalRevenue =
        ordersData?.data?.reduce((sum, order) => sum + order.totalAmount, 0) || 0;

    const stats = [
        {
            label: 'Total Users',
            value: totalUsers,
            icon: HiOutlineUsers,
            color: 'from-blue-500 to-blue-600',
            bg: 'bg-blue-50',
            iconColor: 'text-blue-600',
            loading: usersLoading,
        },
        {
            label: 'Total Products',
            value: totalProducts,
            icon: HiOutlineCube,
            color: 'from-purple-500 to-purple-600',
            bg: 'bg-purple-50',
            iconColor: 'text-purple-600',
            loading: productsLoading,
        },
        {
            label: 'Total Orders',
            value: totalOrders,
            icon: HiOutlineClipboardList,
            color: 'from-amber-500 to-amber-600',
            bg: 'bg-amber-50',
            iconColor: 'text-amber-600',
            loading: ordersLoading,
        },
        {
            label: 'Total Revenue',
            value: `₹${totalRevenue.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`,
            icon: HiOutlineCurrencyRupee,
            color: 'from-green-500 to-green-600',
            bg: 'bg-green-50',
            iconColor: 'text-green-600',
            loading: ordersLoading,
        },
    ];

    // Get recent orders for the summary table
    const recentOrders = ordersData?.data?.slice(0, 5) || [];

    return (
        <div className="space-y-8 animate-fade-in">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
                <p className="text-sm text-gray-500 mt-1">Welcome to FreshCart Admin</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat) => (
                    <div
                        key={stat.label}
                        className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm hover:shadow-md transition-shadow"
                    >
                        <div className="flex items-center justify-between mb-3">
                            <div className={`w-10 h-10 ${stat.bg} rounded-xl flex items-center justify-center`}>
                                <stat.icon className={`w-5 h-5 ${stat.iconColor}`} />
                            </div>
                        </div>
                        {stat.loading ? (
                            <div className="skeleton h-8 w-24 rounded" />
                        ) : (
                            <p className="text-2xl font-extrabold text-gray-900">{stat.value}</p>
                        )}
                        <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
                    </div>
                ))}
            </div>

            {/* Recent Orders */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100">
                    <h2 className="text-lg font-bold text-gray-900">Recent Orders</h2>
                </div>
                {ordersLoading ? (
                    <div className="p-6 space-y-3">
                        {Array.from({ length: 5 }).map((_, i) => (
                            <div key={i} className="skeleton h-10 w-full rounded" />
                        ))}
                    </div>
                ) : recentOrders.length > 0 ? (
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="text-left text-xs text-gray-500 uppercase tracking-wider">
                                    <th className="px-6 py-3 font-semibold">Order ID</th>
                                    <th className="px-6 py-3 font-semibold">Customer</th>
                                    <th className="px-6 py-3 font-semibold">Amount</th>
                                    <th className="px-6 py-3 font-semibold">Status</th>
                                    <th className="px-6 py-3 font-semibold">Date</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {recentOrders.map((order) => (
                                    <tr key={order._id} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-3 text-sm font-medium text-gray-900">
                                            #{order._id.slice(-6).toUpperCase()}
                                        </td>
                                        <td className="px-6 py-3 text-sm text-gray-600">
                                            {typeof order.user === 'object' ? order.user.name : 'N/A'}
                                        </td>
                                        <td className="px-6 py-3 text-sm font-semibold text-gray-900">
                                            ₹{order.totalAmount.toFixed(2)}
                                        </td>
                                        <td className="px-6 py-3">
                                            <span
                                                className={`inline-flex px-2 py-0.5 rounded-full text-xs font-semibold capitalize ${order.status === 'delivered'
                                                        ? 'bg-green-100 text-green-700'
                                                        : order.status === 'cancelled'
                                                            ? 'bg-red-100 text-red-700'
                                                            : 'bg-amber-100 text-amber-700'
                                                    }`}
                                            >
                                                {order.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-3 text-sm text-gray-500">
                                            {new Date(order.createdAt!).toLocaleDateString('en-IN', {
                                                day: 'numeric',
                                                month: 'short',
                                            })}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="p-8 text-center text-gray-500 text-sm">No orders yet</div>
                )}
            </div>
        </div>
    );
}
