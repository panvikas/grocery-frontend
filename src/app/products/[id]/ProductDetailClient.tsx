// ============================================================
// Product Detail Client — Interactive product view
// ============================================================

'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { HiOutlineShoppingCart, HiMinus, HiPlus, HiArrowLeft, HiCheck } from 'react-icons/hi';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { getProductById } from '@/api/products.api';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { addToCart } from '@/store/slices/cartSlice';
import { getProductImageUrl } from '@/lib/imageHelpers';
import toast from 'react-hot-toast';

interface ProductDetailClientProps {
    productId: string;
}

export default function ProductDetailClient({ productId }: ProductDetailClientProps) {
    const dispatch = useAppDispatch();
    const cartItems = useAppSelector((state) => state.cart.items);
    const [quantity, setQuantity] = useState(1);
    const [selectedImage, setSelectedImage] = useState(0);

    const { data, isLoading, error } = useQuery({
        queryKey: ['product', productId],
        queryFn: () => getProductById(productId),
    });

    const product = data?.data;
    const isInCart = cartItems.some((item) => item.product._id === product?._id);

    const handleAddToCart = () => {
        if (!product) return;
        if (product.stock <= 0) {
            toast.error('Product is out of stock');
            return;
        }
        dispatch(addToCart({ product, quantity }));
        toast.success(`${product.title} added to cart`);
    };

    if (isLoading) {
        return (
            <div className="min-h-screen flex flex-col">
                <Navbar />
                <div className="flex-1 max-w-7xl mx-auto px-4 py-8 w-full">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="skeleton aspect-square rounded-2xl" />
                        <div className="space-y-4">
                            <div className="skeleton h-4 w-20 rounded" />
                            <div className="skeleton h-8 w-3/4 rounded" />
                            <div className="skeleton h-4 w-full rounded" />
                            <div className="skeleton h-4 w-2/3 rounded" />
                            <div className="skeleton h-10 w-32 rounded" />
                            <div className="skeleton h-12 w-full rounded-xl" />
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (error || !product) {
        return (
            <div className="min-h-screen flex flex-col">
                <Navbar />
                <div className="flex-1 flex items-center justify-center">
                    <div className="text-center">
                        <span className="text-5xl block mb-4">😕</span>
                        <h2 className="text-xl font-bold text-gray-900 mb-2">Product not found</h2>
                        <Link href="/products" className="text-green-600 hover:text-green-700 font-medium">
                            ← Back to Products
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    const imageUrl = getProductImageUrl(
        product.images?.[selectedImage] || product.images?.[0],
        product.title
    );

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />

            <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
                {/* Breadcrumb */}
                <Link
                    href="/products"
                    className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-green-600 mb-6 transition-colors"
                >
                    <HiArrowLeft className="w-4 h-4" />
                    Back to Products
                </Link>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 animate-fade-in">
                    {/* Product Images */}
                    <div className="space-y-4">
                        <div className="relative aspect-square bg-gray-50 rounded-2xl overflow-hidden border border-gray-100">
                            <Image
                                src={imageUrl}
                                alt={product.title}
                                fill
                                sizes="(max-width: 768px) 100vw, 50vw"
                                className="object-cover"
                                priority
                            />
                            {product.stock <= 0 && (
                                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                                    <span className="bg-red-500 text-white font-bold px-4 py-2 rounded-full">
                                        Out of Stock
                                    </span>
                                </div>
                            )}
                        </div>

                        {/* Thumbnail strip */}
                        {product.images.length > 1 && (
                            <div className="flex gap-3">
                                {product.images.map((img, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setSelectedImage(i)}
                                        className={`relative w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${selectedImage === i ? 'border-green-500 ring-2 ring-green-200' : 'border-gray-200'
                                            }`}
                                    >
                                        <Image src={img} alt={`${product.title} view ${i + 1}`} fill sizes="64px" className="object-cover" />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Product Info */}
                    <div className="space-y-6">
                        {/* Category */}
                        <span className="text-xs font-semibold text-green-600 bg-green-50 px-3 py-1 rounded-full uppercase tracking-wider">
                            {product.category?.name || 'General'}
                        </span>

                        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">{product.title}</h1>

                        {/* Price */}
                        <div className="flex items-center gap-3">
                            <span className="text-3xl font-extrabold text-gray-900">₹{product.price.toFixed(2)}</span>
                            {product.stock > 0 ? (
                                <span className="text-sm text-green-600 font-medium bg-green-50 px-2 py-0.5 rounded-full">
                                    In Stock ({product.stock})
                                </span>
                            ) : (
                                <span className="text-sm text-red-600 font-medium bg-red-50 px-2 py-0.5 rounded-full">
                                    Out of Stock
                                </span>
                            )}
                        </div>

                        {/* Description */}
                        <div>
                            <h3 className="text-sm font-semibold text-gray-700 mb-2">Description</h3>
                            <p className="text-sm text-gray-600 leading-relaxed">{product.description}</p>
                        </div>

                        {/* Quantity Selector + Add to Cart */}
                        {product.stock > 0 && (
                            <div className="space-y-4 pt-4 border-t border-gray-100">
                                {/* Quantity */}
                                {/* <div className="flex items-center gap-4">
                                    <span className="text-sm font-semibold text-gray-700">Quantity:</span>
                                    <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                                        <button
                                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                            className="px-3 py-2 hover:bg-gray-50 transition-colors"
                                        >
                                            <HiMinus className="w-4 h-4 text-gray-600" />
                                        </button>
                                        <span className="px-4 py-2 text-sm font-semibold text-gray-900 min-w-[40px] text-center border-x border-gray-200">
                                            {quantity}
                                        </span>
                                        <button
                                            onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                                            className="px-3 py-2 hover:bg-gray-50 transition-colors"
                                        >
                                            <HiPlus className="w-4 h-4 text-gray-600" />
                                        </button>
                                    </div>
                                </div> */}

                                {/* Add to Cart button */}
                                <button
                                    onClick={handleAddToCart}
                                    className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold transition-all shadow-sm hover:shadow-md active:scale-[0.98] ${isInCart
                                        ? 'bg-green-100 text-green-700 ring-1 ring-green-300'
                                        : 'bg-green-600 text-white hover:bg-green-700'
                                        }`}
                                >
                                    {isInCart ? (
                                        <>
                                            <HiCheck className="w-5 h-5" />
                                            Added to Cart — Add More
                                        </>
                                    ) : (
                                        <>
                                            <HiOutlineShoppingCart className="w-5 h-5" />
                                            Add to Cart — ₹{(product.price * quantity).toFixed(2)}
                                        </>
                                    )}
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
