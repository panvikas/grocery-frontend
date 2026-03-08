// ============================================================
// Footer — Site footer with links and branding
// ============================================================

import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div>
                        <div className="flex items-center gap-2 mb-4">
                            <span className="text-2xl">🥬</span>
                            <span className="text-xl font-bold text-white">FreshCart</span>
                        </div>
                        <p className="text-sm text-gray-400 leading-relaxed">
                            Farm-fresh groceries delivered to your doorstep in minutes. Quality you can trust,
                            prices you&apos;ll love.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                            Quick Links
                        </h3>
                        <ul className="space-y-2">
                            {['Products', 'Cart', 'Orders'].map((link) => (
                                <li key={link}>
                                    <Link
                                        href={`/${link.toLowerCase()}`}
                                        className="text-sm text-gray-400 hover:text-green-400 transition-colors"
                                    >
                                        {link}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Categories */}
                    <div>
                        <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                            Categories
                        </h3>
                        <ul className="space-y-2">
                            {['Fruits', 'Vegetables', 'Dairy', 'Snacks', 'Beverages'].map((cat) => (
                                <li key={cat}>
                                    <Link
                                        href={`/products?category=${cat.toLowerCase()}`}
                                        className="text-sm text-gray-400 hover:text-green-400 transition-colors"
                                    >
                                        {cat}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                            Support
                        </h3>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li>📧 support@freshcart.com</li>
                            <li>📞 +1 (800) 123-4567</li>
                            <li>📍 123 Fresh St, Green City</li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 mt-10 pt-6 text-center">
                    <p className="text-sm text-gray-500">
                        © {new Date().getFullYear()} FreshCart. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
