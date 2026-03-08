// ============================================================
// Providers — Client-side providers wrapper
// ============================================================

'use client';

import { Provider } from 'react-redux';
import { QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { store } from '@/store/store';
import { queryClient } from '@/lib/queryClient';
import AuthHydration from '@/components/auth/AuthHydration';

/**
 * Wraps the entire app with:
 * - Redux Provider (auth + cart state)
 * - React Query Provider (server state)
 * - Toast notifications
 * - Auth hydration (syncs localStorage to Redux on mount)
 */
export default function Providers({ children }: { children: React.ReactNode }) {
    return (
        <Provider store={store}>
            <QueryClientProvider client={queryClient}>
                <AuthHydration />
                <Toaster
                    position="top-right"
                    toastOptions={{
                        duration: 3000,
                        style: {
                            background: '#1f2937',
                            color: '#f9fafb',
                            borderRadius: '12px',
                            padding: '12px 16px',
                            fontSize: '14px',
                        },
                        success: {
                            iconTheme: {
                                primary: '#10b981',
                                secondary: '#f9fafb',
                            },
                        },
                        error: {
                            iconTheme: {
                                primary: '#ef4444',
                                secondary: '#f9fafb',
                            },
                        },
                    }}
                />
                {children}
            </QueryClientProvider>
        </Provider>
    );
}
