// ============================================================
// Cart Page — View and manage cart items
// ============================================================

'use client';

import Image from 'next/image';
import Link from 'next/link';
import { HiMinus, HiPlus, HiOutlineTrash, HiArrowLeft, HiOutlineShoppingCart } from 'react-icons/hi';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { useAppSelector, useAppDispatch } from '@/hooks';
import { removeFromCart, updateQuantity, clearCart } from '@/store/slices/cartSlice';
import { getProductImageUrl } from '@/lib/imageHelpers';
import toast from 'react-hot-toast';

export default function CartPage() {
    const dispatch = useAppDispatch();
    const { items, totalAmount, totalItems } = useAppSelector((state) => state.cart);
    const { isAuthenticated } = useAppSelector((state) => state.auth);

    const handleRemove = (productId: string, title: string) => {
        dispatch(removeFromCart(productId));
        toast.success(`${title} removed from cart`);
    };

    const handleUpdateQty = (productId: string, newQty: number) => {
        dispatch(updateQuantity({ productId, quantity: newQty }));
    };

    if (items.length === 0) {
        return (
            <div className="min-h-screen flex flex-col">
                <Navbar />
                <div className="flex-1 flex items-center justify-center px-4">
                    <div className="text-center animate-fade-in">
                        <HiOutlineShoppingCart className="w-20 h-20 text-gray-300 mx-auto mb-4" />
                        <h2 className="text-xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
                        <p className="text-sm text-gray-500 mb-6">
                            Add some fresh groceries to get started!
                        </p>
                        <Link
                            href="/products"
                            className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 transition-colors"
                        >
                            <HiArrowLeft className="w-4 h-4" />
                            Shop Now
                        </Link>
                    </div>
                </div>
                <Footer />
            </div>
        );
    }

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />

            <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Shopping Cart</h1>
                        <p className="text-sm text-gray-500 mt-1">{totalItems} item{totalItems !== 1 ? 's' : ''} in your cart</p>
                    </div>
                    <button
                        onClick={() => {
                            dispatch(clearCart());
                            toast.success('Cart cleared');
                        }}
                        className="text-sm text-red-500 hover:text-red-600 font-medium"
                    >
                        Clear Cart
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Cart Items */}
                    <div className="lg:col-span-2 space-y-4">
                        {items.map((item) => {
                            const imageUrl = getProductImageUrl(
                                item.product.images?.[0],
                                item.product.title
                            );

                            return (
                                <div
                                    key={item.product._id}
                                    className="flex gap-4 bg-white rounded-xl p-4 border border-gray-100 shadow-sm animate-fade-in"
                                >
                                    {/* Image */}
                                    <Link href={`/products/${item.product._id}`} className="flex-shrink-0">
                                        <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden bg-gray-50">
                                            <Image
                                                src={imageUrl}
                                                alt={item.product.title}
                                                fill
                                                sizes="112px"
                                                className="object-cover"
                                            />
                                        </div>
                                    </Link>

                                    {/* Info */}
                                    <div className="flex-1 min-w-0">
                                        <Link href={`/products/${item.product._id}`}>
                                            <h3 className="text-sm font-semibold text-gray-900 hover:text-green-600 transition-colors line-clamp-2">
                                                {item.product.title}
                                            </h3>
                                        </Link>
                                        <p className="text-xs text-gray-500 mt-0.5 capitalize">
                                            {item.product.category?.name || 'General'}
                                        </p>
                                        <p className="text-base font-bold text-gray-900 mt-2">
                                            ₹{item.product.price.toFixed(2)}
                                        </p>

                                        {/* Quantity + Remove */}
                                        <div className="flex items-center justify-between mt-3">
                                            <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                                                <button
                                                    onClick={() => handleUpdateQty(item.product._id, item.quantity - 1)}
                                                    disabled={item.quantity <= 1}
                                                    className="px-2.5 py-1.5 hover:bg-gray-50 transition-colors disabled:opacity-40"
                                                >
                                                    <HiMinus className="w-3.5 h-3.5 text-gray-600" />
                                                </button>
                                                <span className="px-3 py-1.5 text-sm font-semibold border-x border-gray-200 min-w-[36px] text-center">
                                                    {item.quantity}
                                                </span>
                                                <button
                                                    onClick={() => handleUpdateQty(item.product._id, item.quantity + 1)}
                                                    disabled={item.quantity >= item.product.stock}
                                                    className="px-2.5 py-1.5 hover:bg-gray-50 transition-colors disabled:opacity-40"
                                                >
                                                    <HiPlus className="w-3.5 h-3.5 text-gray-600" />
                                                </button>
                                            </div>

                                            <button
                                                onClick={() => handleRemove(item.product._id, item.product.title)}
                                                className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                                            >
                                                <HiOutlineTrash className="w-5 h-5" />
                                            </button>
                                        </div>
                                    </div>

                                    {/* Item Total (desktop) */}
                                    <div className="hidden sm:flex flex-col items-end justify-between">
                                        <span className="text-base font-bold text-gray-900">
                                            ₹{(item.product.price * item.quantity).toFixed(2)}
                                        </span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm sticky top-24">
                            <h2 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h2>
                            <div className="space-y-3 text-sm">
                                <div className="flex justify-between text-gray-600">
                                    <span>Subtotal ({totalItems} items)</span>
                                    <span className="font-semibold text-gray-900">₹{totalAmount.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                    <span>Delivery</span>
                                    <span className="font-semibold text-green-600">
                                        {totalAmount >= 499 ? 'Free' : '₹40.00'}
                                    </span>
                                </div>
                                <div className="border-t border-gray-100 pt-3 flex justify-between">
                                    <span className="font-bold text-gray-900">Total</span>
                                    <span className="text-xl font-extrabold text-gray-900">
                                        ₹{(totalAmount + (totalAmount >= 499 ? 0 : 40)).toFixed(2)}
                                    </span>
                                </div>
                            </div>

                            {totalAmount < 499 && (
                                <p className="text-xs text-amber-600 bg-amber-50 px-3 py-2 rounded-lg mt-4">
                                    Add ₹{(499 - totalAmount).toFixed(2)} more for free delivery!
                                </p>
                            )}

                            <Link
                                href={isAuthenticated ? '/checkout' : '/login'}
                                className="block w-full text-center py-3 mt-4 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 transition-colors shadow-sm active:scale-[0.98]"
                            >
                                {isAuthenticated ? 'Proceed to Checkout' : 'Login to Checkout'}
                            </Link>

                            <Link
                                href="/products"
                                className="block text-center text-sm text-green-600 font-medium mt-3 hover:text-green-700"
                            >
                                ← Continue Shopping
                            </Link>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
