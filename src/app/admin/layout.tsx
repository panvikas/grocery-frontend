// ============================================================
// Admin Layout — Sidebar navigation for admin panel
// ============================================================

'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { HiOutlineHome, HiOutlineCube, HiOutlineClipboardList, HiOutlineUsers, HiArrowLeft, HiOutlineLogout } from 'react-icons/hi';
import AdminRoute from '@/components/auth/AdminRoute';
import { useAppDispatch } from '@/hooks';
import { clearCredentials } from '@/store/slices/authSlice';
import toast from 'react-hot-toast';

const adminLinks = [
    { href: '/admin', label: 'Dashboard', icon: HiOutlineHome },
    { href: '/admin/products', label: 'Products', icon: HiOutlineCube },
    { href: '/admin/orders', label: 'Orders', icon: HiOutlineClipboardList },
    { href: '/admin/users', label: 'Users', icon: HiOutlineUsers },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const router = useRouter();
    const dispatch = useAppDispatch();

    const handleLogout = () => {
        dispatch(clearCredentials());
        toast.success('Logged out successfully');
        router.push('/login');
    };

    return (
        <AdminRoute>
            <div className="min-h-screen flex bg-gray-50">
                {/* Sidebar */}
                <aside className="w-64 bg-white border-r border-gray-100 hidden lg:flex flex-col shadow-sm">
                    <div className="p-6 border-b border-gray-100">
                        {/* <Link href="/" className="flex items-center gap-2">
                            <span className="text-xl">🥬</span>
                            <span className="font-bold text-gray-900">FreshCart</span>
                        </Link> */}
                        <p className="text-xs text-gray-400 mt-1">Admin Panel</p>
                    </div>

                    <nav className="flex-1 p-4 space-y-1">
                        {adminLinks.map((link) => {
                            const isActive = pathname === link.href;
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${isActive
                                        ? 'bg-green-50 text-green-700 shadow-sm'
                                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                        }`}
                                >
                                    <link.icon className={`w-5 h-5 ${isActive ? 'text-green-600' : 'text-gray-400'}`} />
                                    {link.label}
                                </Link>
                            );
                        })}
                    </nav>

                    <div className="p-4 border-t border-gray-100 space-y-2">
                        <button
                            onClick={handleLogout}
                            className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 rounded-xl transition-colors font-medium"
                        >
                            <HiOutlineLogout className="w-5 h-5" />
                            Logout
                        </button>
                        {/* <Link
                            href="/"
                            className="flex items-center gap-2 px-4 py-2.5 text-sm text-gray-500 hover:text-gray-700 hover:bg-gray-50 rounded-xl transition-colors"
                        >
                            <HiArrowLeft className="w-4 h-4" />
                            Back to Store
                        </Link> */}
                    </div>
                </aside>

                {/* Mobile header */}
                <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100 shadow-sm">
                    <div className="flex items-center justify-between px-4 py-3">
                        {/* <Link href="/admin" className="flex items-center gap-2">
                            <span className="text-lg">🥬</span>
                            <span className="font-bold text-sm text-gray-900">Admin</span>
                        </Link> */}
                        <Link href="/" className="text-sm text-gray-500 hover:text-gray-700">
                            ← Store
                        </Link>
                    </div>
                    <div className="flex overflow-x-auto gap-1 px-4 pb-3">
                        {adminLinks.map((link) => {
                            const isActive = pathname === link.href;
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${isActive
                                        ? 'bg-green-50 text-green-700'
                                        : 'text-gray-500 hover:bg-gray-50'
                                        }`}
                                >
                                    <link.icon className="w-4 h-4" />
                                    {link.label}
                                </Link>
                            );
                        })}
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all text-red-500 hover:bg-red-50"
                        >
                            <HiOutlineLogout className="w-4 h-4" />
                            Logout
                        </button>
                    </div>
                </div>

                {/* Main content */}
                <main className="flex-1 lg:p-8 p-4 pt-28 lg:pt-8 overflow-auto">
                    {children}
                </main>
            </div>
        </AdminRoute>
    );
}
