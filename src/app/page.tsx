// ============================================================
// Home Page — Hero, categories, featured products
// ============================================================

'use client';

import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { HiOutlineArrowRight, HiOutlineTruck, HiOutlineClock, HiOutlineShieldCheck } from 'react-icons/hi';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ProductCard from '@/components/product/ProductCard';
import { ProductGridSkeleton } from '@/components/ui/Skeleton';
import { getProducts } from '@/api/products.api';
import { getCategories } from '@/api/categories.api';

export default function HomePage() {
  // Fetch featured products (first 8)
  const { data: productsData, isLoading: productsLoading } = useQuery({
    queryKey: ['products', 'featured'],
    queryFn: () => getProducts({ limit: 8, sort: 'newest' }),
  });

  // Fetch categories
  const { data: categoriesData } = useQuery({
    queryKey: ['categories'],
    queryFn: getCategories,
  });

  const products = productsData?.data || [];
  const categories = categoriesData?.data || [];

  // Category emojis for visual appeal
  const categoryEmojis: Record<string, string> = {
    fruits: '🍎', vegetables: '🥦', dairy: '🥛', snacks: '🍪',
    beverages: '🧃', grains: '🌾', meat: '🥩', seafood: '🦐',
    bakery: '🍞', frozen: '🧊', spices: '🌶️', organic: '🌿',
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* ---- Hero Section ---- */}
        <section className="relative overflow-hidden bg-gradient-to-br from-green-600 via-green-500 to-emerald-400">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
            <div className="text-center max-w-3xl mx-auto">
              <span className="inline-block text-5xl sm:text-6xl mb-4 animate-bounce">🥬</span>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight">
                Fresh Groceries
                <br />
                <span className="text-green-100">Delivered in Minutes</span>
              </h1>
              <p className="text-lg sm:text-xl text-green-100 mb-8 max-w-2xl mx-auto">
                Farm-fresh fruits, vegetables, dairy, and more — delivered to your
                doorstep at unbeatable prices.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/products"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-white text-green-700 font-bold rounded-2xl hover:bg-green-50 transition-all shadow-lg hover:shadow-xl active:scale-95"
                >
                  Shop Now
                  <HiOutlineArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/products"
                  className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-green-700/30 text-white font-semibold rounded-2xl hover:bg-green-700/50 transition-all backdrop-blur-sm border border-white/20"
                >
                  Browse Categories
                </Link>
              </div>
            </div>
          </div>
          {/* Decorative shapes */}
          <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl" />
          <div className="absolute bottom-10 right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
          <div className="absolute top-1/2 right-1/4 w-16 h-16 bg-white/5 rounded-full blur-lg" />
        </section>

        {/* ---- Features strip ---- */}
        <section className="bg-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8">
              {[
                { icon: HiOutlineTruck, title: 'Free Delivery', desc: 'On orders above ₹499' },
                { icon: HiOutlineClock, title: 'Fast Delivery', desc: 'Get it within 30 mins' },
                { icon: HiOutlineShieldCheck, title: 'Quality Assured', desc: '100% fresh guarantee' },
              ].map((item) => (
                <div key={item.title} className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-gray-900">{item.title}</h3>
                    <p className="text-xs text-gray-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---- Categories ---- */}
        {categories.length > 0 && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-gray-900">Shop by Category</h2>
              <Link
                href="/products"
                className="text-sm font-semibold text-green-600 hover:text-green-700 flex items-center gap-1"
              >
                View All <HiOutlineArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4">
              {categories.map((category) => (
                <Link
                  key={category._id}
                  href={`/products?category=${category._id}`}
                  className="group flex flex-col items-center gap-3 p-4 bg-white rounded-2xl border border-gray-100 hover:border-green-300 hover:shadow-md transition-all duration-300 hover:-translate-y-1"
                >
                  <span className="text-3xl group-hover:scale-110 transition-transform">
                    {categoryEmojis[category.name.toLowerCase()] || '🛒'}
                  </span>
                  <span className="text-sm font-semibold text-gray-700 group-hover:text-green-700 transition-colors capitalize">
                    {category.name}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* ---- Featured Products ---- */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Featured Products</h2>
            <Link
              href="/products"
              className="text-sm font-semibold text-green-600 hover:text-green-700 flex items-center gap-1"
            >
              See All <HiOutlineArrowRight className="w-4 h-4" />
            </Link>
          </div>
          {productsLoading ? (
            <ProductGridSkeleton />
          ) : products.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <span className="text-5xl mb-4 block">🛒</span>
              <p className="text-gray-500">No products available yet. Check back soon!</p>
            </div>
          )}
        </section>

        {/* ---- CTA Banner ---- */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="bg-gradient-to-r from-green-600 to-emerald-500 rounded-3xl p-8 sm:p-12 text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              Save Big on Your First Order! 🎉
            </h2>
            <p className="text-green-100 mb-6 max-w-xl mx-auto">
              Sign up today and get exclusive deals on farm-fresh groceries.
              Free delivery on your first order!
            </p>
            <Link
              href="/register"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-green-700 font-bold rounded-2xl hover:bg-green-50 transition-all shadow-lg active:scale-95"
            >
              Create Account
              <HiOutlineArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
