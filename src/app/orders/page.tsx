// ============================================================
// Orders Page — User's order history
// ============================================================

'use client';

import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import StatusBadge from '@/components/ui/StatusBadge';
import { OrderCardSkeleton } from '@/components/ui/Skeleton';
import { getUserOrders } from '@/api/orders.api';

export default function OrdersPage() {
    const { data, isLoading } = useQuery({
        queryKey: ['orders', 'user'],
        queryFn: () => getUserOrders({ limit: 50 }),
    });

    const orders = data?.data || [];

    return (
        <ProtectedRoute>
            <div className="min-h-screen flex flex-col">
                <Navbar />

                <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">My Orders</h1>
                    <p className="text-sm text-gray-500 mb-8">Track your grocery deliveries</p>

                    {isLoading ? (
                        <div className="space-y-4">
                            {Array.from({ length: 3 }).map((_, i) => (
                                <OrderCardSkeleton key={i} />
                            ))}
                        </div>
                    ) : orders.length > 0 ? (
                        <div className="space-y-4">
                            {orders.map((order) => (
                                <div
                                    key={order._id}
                                    className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-shadow animate-fade-in"
                                >
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                                        <div>
                                            <p className="text-xs text-gray-500">
                                                Order #{order._id.slice(-8).toUpperCase()}
                                            </p>
                                            <p className="text-xs text-gray-400 mt-0.5">
                                                {new Date(order.createdAt!).toLocaleDateString('en-IN', {
                                                    day: 'numeric',
                                                    month: 'short',
                                                    year: 'numeric',
                                                    hour: '2-digit',
                                                    minute: '2-digit',
                                                })}
                                            </p>
                                        </div>
                                        <StatusBadge status={order.status} />
                                    </div>

                                    {/* Items summary */}
                                    <div className="space-y-2 mb-4">
                                        {order.products.slice(0, 3).map((item, i) => (
                                            <div key={i} className="flex justify-between text-sm">
                                                <span className="text-gray-600 truncate mr-4">
                                                    {item.product?.title || 'Product'} × {item.quantity}
                                                </span>
                                                <span className="text-gray-900 font-medium flex-shrink-0">
                                                    ₹{(item.price * item.quantity).toFixed(2)}
                                                </span>
                                            </div>
                                        ))}
                                        {order.products.length > 3 && (
                                            <p className="text-xs text-gray-400">
                                                +{order.products.length - 3} more item{order.products.length - 3 > 1 ? 's' : ''}
                                            </p>
                                        )}
                                    </div>

                                    <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                                        <span className="text-lg font-bold text-gray-900">
                                            ₹{order.totalAmount.toFixed(2)}
                                        </span>
                                        <p className="text-xs text-gray-500">
                                            📍 {order.shippingAddress.city}, {order.shippingAddress.state}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20 animate-fade-in">
                            <span className="text-5xl block mb-4">📦</span>
                            <h3 className="text-lg font-semibold text-gray-900">No orders yet</h3>
                            <p className="text-sm text-gray-500 mt-1">
                                Your order history will appear here.
                            </p>
                            <Link
                                href="/products"
                                className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 transition-colors mt-6"
                            >
                                Start Shopping
                            </Link>
                        </div>
                    )}
                </main>

                <Footer />
            </div>
        </ProtectedRoute>
    );
}
