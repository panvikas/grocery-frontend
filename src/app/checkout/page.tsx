// ============================================================
// Checkout Page — Address form + order placement
// ============================================================

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { useMutation } from '@tanstack/react-query';
import { HiArrowLeft } from 'react-icons/hi';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { useAppSelector, useAppDispatch } from '@/hooks';
import { clearCart } from '@/store/slices/cartSlice';
import { createOrder } from '@/api/orders.api';
import toast from 'react-hot-toast';
import { getProductImageUrl } from '@/lib/imageHelpers';
import type { ShippingAddress } from '@/lib/types';

export default function CheckoutPage() {
    const router = useRouter();
    const dispatch = useAppDispatch();
    const { items, totalAmount, totalItems } = useAppSelector((state) => state.cart);

    const [address, setAddress] = useState<ShippingAddress>({
        street: '',
        city: '',
        state: '',
        zipCode: '',
        country: 'India',
    });

    const orderMutation = useMutation({
        mutationFn: createOrder,
        onSuccess: () => {
            dispatch(clearCart());
            toast.success('Order placed successfully! 🎉');
            router.push('/orders');
        },
        onError: (error: unknown) => {
            const message =
                (error as { response?: { data?: { message?: string } } })?.response?.data
                    ?.message || 'Failed to place order. Please try again.';
            toast.error(message);
        },
    });

    const handlePlaceOrder = (e: React.FormEvent) => {
        e.preventDefault();

        if (items.length === 0) {
            toast.error('Your cart is empty');
            return;
        }

        orderMutation.mutate({
            products: items.map((item) => ({
                product: item.product._id,
                quantity: item.quantity,
            })),
            shippingAddress: address,
        });
    };

    const deliveryCharge = totalAmount >= 499 ? 0 : 40;
    const grandTotal = totalAmount + deliveryCharge;

    if (items.length === 0) {
        return (
            <ProtectedRoute>
                <div className="min-h-screen flex flex-col">
                    <Navbar />
                    <div className="flex-1 flex items-center justify-center px-4">
                        <div className="text-center animate-fade-in">
                            <span className="text-5xl block mb-4">🛒</span>
                            <h2 className="text-xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
                            <Link
                                href="/products"
                                className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 transition-colors mt-4"
                            >
                                Shop Now
                            </Link>
                        </div>
                    </div>
                    <Footer />
                </div>
            </ProtectedRoute>
        );
    }

    return (
        <ProtectedRoute>
            <div className="min-h-screen flex flex-col">
                <Navbar />

                <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
                    <Link
                        href="/cart"
                        className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-green-600 mb-6 transition-colors"
                    >
                        <HiArrowLeft className="w-4 h-4" />
                        Back to Cart
                    </Link>

                    <h1 className="text-2xl font-bold text-gray-900 mb-8">Checkout</h1>

                    <form onSubmit={handlePlaceOrder}>
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            {/* Shipping Address Form */}
                            <div className="lg:col-span-2">
                                <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
                                    <h2 className="text-lg font-bold text-gray-900 mb-6">Shipping Address</h2>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div className="sm:col-span-2">
                                            <label className="text-sm font-semibold text-gray-700 mb-1.5 block">
                                                Street Address *
                                            </label>
                                            <input
                                                type="text"
                                                required
                                                value={address.street}
                                                onChange={(e) => setAddress({ ...address, street: e.target.value })}
                                                placeholder="123 Main Street, Apt 4"
                                                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                                            />
                                        </div>
                                        <div>
                                            <label className="text-sm font-semibold text-gray-700 mb-1.5 block">
                                                City *
                                            </label>
                                            <input
                                                type="text"
                                                required
                                                value={address.city}
                                                onChange={(e) => setAddress({ ...address, city: e.target.value })}
                                                placeholder="Mumbai"
                                                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                                            />
                                        </div>
                                        <div>
                                            <label className="text-sm font-semibold text-gray-700 mb-1.5 block">
                                                State *
                                            </label>
                                            <input
                                                type="text"
                                                required
                                                value={address.state}
                                                onChange={(e) => setAddress({ ...address, state: e.target.value })}
                                                placeholder="Maharashtra"
                                                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                                            />
                                        </div>
                                        <div>
                                            <label className="text-sm font-semibold text-gray-700 mb-1.5 block">
                                                Zip Code *
                                            </label>
                                            <input
                                                type="text"
                                                required
                                                value={address.zipCode}
                                                onChange={(e) => setAddress({ ...address, zipCode: e.target.value })}
                                                placeholder="400001"
                                                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                                            />
                                        </div>
                                        <div>
                                            <label className="text-sm font-semibold text-gray-700 mb-1.5 block">
                                                Country *
                                            </label>
                                            <input
                                                type="text"
                                                required
                                                value={address.country}
                                                onChange={(e) => setAddress({ ...address, country: e.target.value })}
                                                placeholder="India"
                                                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Order Summary */}
                            <div className="lg:col-span-1">
                                <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm sticky top-24">
                                    <h2 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h2>

                                    {/* Items list */}
                                    <div className="space-y-3 max-h-64 overflow-y-auto mb-4">
                                        {items.map((item) => {
                                            const imageUrl = getProductImageUrl(
                                                item.product.images?.[0],
                                                item.product.title
                                            );

                                            return (
                                                <div key={item.product._id} className="flex gap-3">
                                                    <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-gray-50 flex-shrink-0">
                                                        <Image src={imageUrl} alt={item.product.title} fill sizes="48px" className="object-cover" />
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <p className="text-sm font-medium text-gray-900 line-clamp-1">{item.product.title}</p>
                                                        <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                                                    </div>
                                                    <span className="text-sm font-semibold text-gray-900">
                                                        ₹{(item.product.price * item.quantity).toFixed(2)}
                                                    </span>
                                                </div>
                                            );
                                        })}
                                    </div>

                                    <div className="border-t border-gray-100 pt-4 space-y-2 text-sm">
                                        <div className="flex justify-between text-gray-600">
                                            <span>Subtotal ({totalItems} items)</span>
                                            <span>₹{totalAmount.toFixed(2)}</span>
                                        </div>
                                        <div className="flex justify-between text-gray-600">
                                            <span>Delivery</span>
                                            <span className={deliveryCharge === 0 ? 'text-green-600 font-semibold' : ''}>
                                                {deliveryCharge === 0 ? 'Free' : `₹${deliveryCharge.toFixed(2)}`}
                                            </span>
                                        </div>
                                        <div className="border-t border-gray-100 pt-2 flex justify-between">
                                            <span className="font-bold text-gray-900">Total</span>
                                            <span className="text-lg font-extrabold text-gray-900">₹{grandTotal.toFixed(2)}</span>
                                        </div>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={orderMutation.isPending}
                                        className="w-full py-3.5 mt-4 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 active:scale-[0.98]"
                                    >
                                        {orderMutation.isPending ? (
                                            <>
                                                <div className="spinner !w-5 !h-5 !border-white/30 !border-t-white" />
                                                Placing Order...
                                            </>
                                        ) : (
                                            `Place Order — ₹${grandTotal.toFixed(2)}`
                                        )}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </form>
                </main>

                <Footer />
            </div>
        </ProtectedRoute>
    );
}
