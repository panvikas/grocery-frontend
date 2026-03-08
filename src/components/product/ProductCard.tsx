// ============================================================
// ProductCard — Display a single product in a grid
// ============================================================

'use client';

import Image from 'next/image';
import Link from 'next/link';
import { HiPlus, HiCheck } from 'react-icons/hi';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { addToCart } from '@/store/slices/cartSlice';
import { getProductImageUrl } from '@/lib/imageHelpers';
import type { Product } from '@/lib/types';
import toast from 'react-hot-toast';

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    const dispatch = useAppDispatch();
    const cartItems = useAppSelector((state) => state.cart.items);
    const isInCart = cartItems.some((item) => item.product._id === product._id);

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault(); // Prevent link navigation
        e.stopPropagation();

        if (product.stock <= 0) {
            toast.error('Product is out of stock');
            return;
        }

        dispatch(addToCart({ product, quantity: 1 }));
        toast.success(`${product.title} added to cart`);
    };

    // Resolve the product image URL (handles relative paths from seed data)
    const imageUrl = getProductImageUrl(product.images?.[0], product.title);

    return (
        <Link
            href={`/products/${product._id}`}
            className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg hover:border-green-200 transition-all duration-300 hover:-translate-y-1 flex flex-col"
        >
            {/* Product Image */}
            <div className="relative aspect-[4/3] bg-gray-50 overflow-hidden">
                <Image
                    src={imageUrl}
                    alt={product.title}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {product.stock <= 0 && (
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                            Out of Stock
                        </span>
                    </div>
                )}
                {product.stock > 0 && product.stock <= 5 && (
                    <span className="absolute top-2 left-2 bg-amber-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                        Only {product.stock} left
                    </span>
                )}
            </div>

            {/* Product Info */}
            <div className="p-3 sm:p-4 flex-1 flex flex-col">
                {/* Category badge */}
                <span className="text-[10px] font-semibold text-green-600 bg-green-50 px-2 py-0.5 rounded-full w-fit mb-2 uppercase tracking-wider">
                    {product.category?.name || 'General'}
                </span>

                <h3 className="text-sm font-semibold text-gray-800 line-clamp-2 mb-2 group-hover:text-green-700 transition-colors flex-1">
                    {product.title}
                </h3>

                <div className="flex items-center justify-between mt-auto">
                    <span className="text-lg font-bold text-gray-900">
                        ₹{product.price.toFixed(2)}
                    </span>

                    <button
                        onClick={handleAddToCart}
                        disabled={product.stock <= 0}
                        className={`flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold transition-all duration-200 ${isInCart
                            ? 'bg-green-100 text-green-700'
                            : product.stock <= 0
                                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                : 'bg-green-600 text-white hover:bg-green-700 shadow-sm hover:shadow-md active:scale-95'
                            }`}
                    >
                        {isInCart ? (
                            <>
                                <HiCheck className="w-4 h-4" />
                                Added
                            </>
                        ) : (
                            <>
                                <HiPlus className="w-4 h-4" />
                                Add
                            </>
                        )}
                    </button>
                </div>
            </div>
        </Link>
    );
}
