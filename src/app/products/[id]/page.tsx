// ============================================================
// Product Detail Page — Full product view with SEO meta tags
// ============================================================

import type { Metadata } from 'next';
import ProductDetailClient from './ProductDetailClient';

// Dynamic metadata for SEO
export async function generateMetadata(
    { params }: { params: Promise<{ id: string }> }
): Promise<Metadata> {
    const { id } = await params;
    try {
        const res = await fetch(
            `${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'}/products/${id}`,
            { next: { revalidate: 60 } }
        );
        const data = await res.json();
        const product = data.data;

        return {
            title: product?.title || 'Product Detail',
            description: product?.description?.slice(0, 160) || 'View product details on FreshCart',
            openGraph: {
                title: product?.title,
                description: product?.description?.slice(0, 160),
                images: product?.images?.[0] ? [product.images[0]] : [],
            },
        };
    } catch {
        return {
            title: 'Product Detail',
            description: 'View product details on FreshCart',
        };
    }
}

export default async function ProductDetailPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    return <ProductDetailClient productId={id} />;
}
