// ============================================================
// Skeleton Loaders — Reusable loading placeholders
// ============================================================

/** Product card skeleton */
export function ProductCardSkeleton() {
    return (
        <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
            <div className="skeleton h-48 w-full" />
            <div className="p-4 space-y-3">
                <div className="skeleton h-3 w-2/3 rounded" />
                <div className="skeleton h-4 w-full rounded" />
                <div className="flex justify-between items-center">
                    <div className="skeleton h-5 w-20 rounded" />
                    <div className="skeleton h-9 w-24 rounded-lg" />
                </div>
            </div>
        </div>
    );
}

/** Grid of product card skeletons */
export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {Array.from({ length: count }).map((_, i) => (
                <ProductCardSkeleton key={i} />
            ))}
        </div>
    );
}

/** Order card skeleton */
export function OrderCardSkeleton() {
    return (
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 space-y-3">
            <div className="flex justify-between">
                <div className="skeleton h-4 w-32 rounded" />
                <div className="skeleton h-6 w-20 rounded-full" />
            </div>
            <div className="skeleton h-3 w-48 rounded" />
            <div className="skeleton h-3 w-24 rounded" />
        </div>
    );
}

/** Table row skeleton */
export function TableRowSkeleton({ cols = 5 }: { cols?: number }) {
    return (
        <tr>
            {Array.from({ length: cols }).map((_, i) => (
                <td key={i} className="px-4 py-3">
                    <div className="skeleton h-4 w-full rounded" />
                </td>
            ))}
        </tr>
    );
}
