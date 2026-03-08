// ============================================================
// Root Layout — Wraps all pages with providers and global styles
// ============================================================

import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Providers from './providers';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: {
    template: '%s | FreshCart',
    default: 'FreshCart — Fresh Groceries Delivered Fast',
  },
  description:
    'Get farm-fresh groceries delivered to your doorstep in minutes. Shop fruits, vegetables, dairy, snacks and more at the best prices.',
  keywords: ['grocery', 'delivery', 'fresh', 'online shopping', 'fruits', 'vegetables'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
