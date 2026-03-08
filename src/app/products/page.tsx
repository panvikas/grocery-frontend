// ============================================================
// Products Listing Page — Search, filter, sort, infinite scroll
// ============================================================

'use client';

import { useState, useCallback, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { HiOutlineSearch, HiOutlineAdjustments, HiOutlineX } from 'react-icons/hi';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ProductCard from '@/components/product/ProductCard';
import { ProductGridSkeleton } from '@/components/ui/Skeleton';
import { useDebounce, useIntersectionObserver } from '@/hooks';
import { getProducts } from '@/api/products.api';
import { getCategories } from '@/api/categories.api';
import type { Product } from '@/lib/types';

function ProductsContent() {
    const searchParams = useSearchParams();
    const initialCategory = searchParams.get('category') || '';

    const [search, setSearch] = useState('');
    const [category, setCategory] = useState(initialCategory);
    const [sort, setSort] = useState('');
    const [minPrice, setMinPrice] = useState('');
    const [maxPrice, setMaxPrice] = useState('');
    const [showFilters, setShowFilters] = useState(false);

    const debouncedSearch = useDebounce(search, 500);

    // Fetch categories for filter dropdown
    const { data: categoriesData } = useQuery({
        queryKey: ['categories'],
        queryFn: getCategories,
    });
    const categories = categoriesData?.data || [];

    // Infinite query for products
    const {
        data,
        isLoading,
        isFetchingNextPage,
        hasNextPage,
        fetchNextPage,
    } = useInfiniteQuery({
        queryKey: [
            'products',
            'infinite',
            debouncedSearch,
            category,
            sort,
            minPrice,
            maxPrice,
        ],
        queryFn: ({ pageParam = 1 }) =>
            getProducts({
                page: pageParam,
                limit: 12,
                search: debouncedSearch || undefined,
                category: category || undefined,
                sort: (sort as 'price_asc' | 'price_desc' | 'newest' | 'oldest') || undefined,
                minPrice: minPrice ? Number(minPrice) : undefined,
                maxPrice: maxPrice ? Number(maxPrice) : undefined,
            }),
        getNextPageParam: (lastPage) =>
            lastPage.pagination.hasNextPage ? lastPage.pagination.page + 1 : undefined,
        initialPageParam: 1,
    });

    // Flatten all pages into a single product list
    const products: Product[] = data?.pages.flatMap((page) => page.data) || [];

    // Intersection observer for infinite scroll
    const loadMoreRef = useIntersectionObserver(
        useCallback(() => {
            if (hasNextPage && !isFetchingNextPage) {
                fetchNextPage();
            }
        }, [hasNextPage, isFetchingNextPage, fetchNextPage]),
        { enabled: !!hasNextPage && !isFetchingNextPage }
    );

    const clearFilters = () => {
        setCategory('');
        setSort('');
        setMinPrice('');
        setMaxPrice('');
    };

    const hasActiveFilters = category || sort || minPrice || maxPrice;

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />

            <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
                {/* Page header */}
                <div className="mb-8">
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">All Products</h1>
                    <p className="text-sm text-gray-500 mt-1">
                        Browse our collection of farm-fresh groceries
                    </p>
                </div>

                {/* Search and Filters bar */}
                <div className="flex flex-col sm:flex-row gap-3 mb-6">
                    {/* Search Input */}
                    <div className="relative flex-1">
                        <HiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search products..."
                            className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none bg-white transition-all"
                        />
                        {search && (
                            <button
                                onClick={() => setSearch('')}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                            >
                                <HiOutlineX className="w-4 h-4" />
                            </button>
                        )}
                    </div>

                    {/* Filter toggle (mobile) */}
                    <button
                        onClick={() => setShowFilters(!showFilters)}
                        className={`flex items-center gap-2 px-4 py-2.5 border rounded-xl text-sm font-medium transition-all sm:hidden ${hasActiveFilters
                                ? 'border-green-300 bg-green-50 text-green-700'
                                : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                            }`}
                    >
                        <HiOutlineAdjustments className="w-5 h-5" />
                        Filters
                        {hasActiveFilters && (
                            <span className="w-5 h-5 bg-green-600 text-white text-xs rounded-full flex items-center justify-center">
                                !
                            </span>
                        )}
                    </button>

                    {/* Desktop filters */}
                    <div className="hidden sm:flex items-center gap-3">
                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-green-500 outline-none bg-white cursor-pointer"
                        >
                            <option value="">All Categories</option>
                            {categories.map((cat) => (
                                <option key={cat._id} value={cat._id}>
                                    {cat.name}
                                </option>
                            ))}
                        </select>

                        <select
                            value={sort}
                            onChange={(e) => setSort(e.target.value)}
                            className="px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-green-500 outline-none bg-white cursor-pointer"
                        >
                            <option value="">Sort By</option>
                            <option value="price_asc">Price: Low → High</option>
                            <option value="price_desc">Price: High → Low</option>
                            <option value="newest">Newest First</option>
                            <option value="oldest">Oldest First</option>
                        </select>

                        <input
                            type="number"
                            value={minPrice}
                            onChange={(e) => setMinPrice(e.target.value)}
                            placeholder="Min ₹"
                            className="w-24 px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-green-500 outline-none bg-white"
                        />
                        <input
                            type="number"
                            value={maxPrice}
                            onChange={(e) => setMaxPrice(e.target.value)}
                            placeholder="Max ₹"
                            className="w-24 px-3 py-2.5 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-green-500 outline-none bg-white"
                        />

                        {hasActiveFilters && (
                            <button
                                onClick={clearFilters}
                                className="text-sm text-red-500 hover:text-red-600 font-medium flex items-center gap-1"
                            >
                                <HiOutlineX className="w-4 h-4" /> Clear
                            </button>
                        )}
                    </div>
                </div>

                {/* Mobile filters panel */}
                {showFilters && (
                    <div className="sm:hidden bg-white rounded-xl border border-gray-200 p-4 mb-6 space-y-3 animate-fade-in">
                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none bg-white"
                        >
                            <option value="">All Categories</option>
                            {categories.map((cat) => (
                                <option key={cat._id} value={cat._id}>{cat.name}</option>
                            ))}
                        </select>
                        <select
                            value={sort}
                            onChange={(e) => setSort(e.target.value)}
                            className="w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none bg-white"
                        >
                            <option value="">Sort By</option>
                            <option value="price_asc">Price: Low → High</option>
                            <option value="price_desc">Price: High → Low</option>
                            <option value="newest">Newest First</option>
                        </select>
                        <div className="flex gap-3">
                            <input
                                type="number"
                                value={minPrice}
                                onChange={(e) => setMinPrice(e.target.value)}
                                placeholder="Min ₹"
                                className="flex-1 px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none bg-white"
                            />
                            <input
                                type="number"
                                value={maxPrice}
                                onChange={(e) => setMaxPrice(e.target.value)}
                                placeholder="Max ₹"
                                className="flex-1 px-3 py-2.5 border border-gray-200 rounded-xl text-sm outline-none bg-white"
                            />
                        </div>
                        {hasActiveFilters && (
                            <button onClick={clearFilters} className="text-sm text-red-500 font-medium">
                                Clear Filters
                            </button>
                        )}
                    </div>
                )}

                {/* Product Grid */}
                {isLoading ? (
                    <ProductGridSkeleton count={12} />
                ) : products.length > 0 ? (
                    <>
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                            {products.map((product) => (
                                <ProductCard key={product._id} product={product} />
                            ))}
                        </div>

                        {/* Infinite scroll sentinel */}
                        <div ref={loadMoreRef} className="flex justify-center py-8">
                            {isFetchingNextPage && <div className="spinner" />}
                            {!hasNextPage && products.length > 0 && (
                                <p className="text-sm text-gray-400">You&apos;ve seen all products</p>
                            )}
                        </div>
                    </>
                ) : (
                    <div className="text-center py-20">
                        <span className="text-5xl block mb-4">🔍</span>
                        <h3 className="text-lg font-semibold text-gray-900">No products found</h3>
                        <p className="text-sm text-gray-500 mt-1">
                            Try adjusting your search or filter criteria.
                        </p>
                        {hasActiveFilters && (
                            <button
                                onClick={clearFilters}
                                className="mt-4 px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-xl hover:bg-green-700 transition-colors"
                            >
                                Clear Filters
                            </button>
                        )}
                    </div>
                )}
            </main>

            <Footer />
        </div>
    );
}

export default function ProductsPage() {
    return (
        <Suspense
            fallback={
                <div className="min-h-screen flex items-center justify-center">
                    <div className="spinner" />
                </div>
            }
        >
            <ProductsContent />
        </Suspense>
    );
}
