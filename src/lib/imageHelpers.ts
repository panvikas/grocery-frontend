// ============================================================
// Image Helpers — Resolve product image URLs
// ============================================================

/**
 * Maps common grocery product seed paths to beautiful Unsplash images
 */
/**
 * Maps keywords to beautiful Unsplash images for dynamic product matching
 * Tested and verified explicitly to prevent 404s
 */
const keywordImageMap: Record<string, string> = {
    // Bakery
    'bread': 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=600&auto=format&fit=crop',
    'bagel': 'https://loremflickr.com/600/600/bagel',
    'croissant': 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?q=80&w=600&auto=format&fit=crop',

    // Produce
    'banana': 'https://images.unsplash.com/photo-1571501679680-de32f1e7aad4?q=80&w=600&auto=format&fit=crop',
    'apple': 'https://loremflickr.com/600/600/apple',
    'avocado': 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?q=80&w=600&auto=format&fit=crop',
    'carrot': 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?q=80&w=600&auto=format&fit=crop',
    'spinach': 'https://loremflickr.com/600/600/spinach',
    'tomato': 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?q=80&w=600&auto=format&fit=crop',
    'potato': 'https://loremflickr.com/600/600/potato',
    'onion': 'https://images.unsplash.com/photo-1518977956812-cd3dbadaaf31?q=80&w=600&auto=format&fit=crop',
    'lemon': 'https://loremflickr.com/600/600/lemon',

    // Dairy & Eggs
    'yogurt': 'https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=600&auto=format&fit=crop',
    'cheese': 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?q=80&w=600&auto=format&fit=crop',
    'butter': 'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?q=80&w=600&auto=format&fit=crop',
    'milk': 'https://images.unsplash.com/photo-1550583724-b2692b85b150?q=80&w=600&auto=format&fit=crop',
    'egg': 'https://images.unsplash.com/photo-1506976785307-8732e854ad03?q=80&w=600&auto=format&fit=crop',

    // Meat
    'chicken': 'https://loremflickr.com/600/600/chicken',
    'meat': 'https://loremflickr.com/600/600/meat',
    'beef': 'https://loremflickr.com/600/600/beef',
    'fish': 'https://loremflickr.com/600/600/fish',

    // Pantry
    'pasta': 'https://images.unsplash.com/photo-1551462147-ff29053bfc14?q=80&w=600&auto=format&fit=crop',
    'rice': 'https://images.unsplash.com/photo-1536304929831-ee1ca9d44906?q=80&w=600&auto=format&fit=crop',
    'oil': 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?q=80&w=600&auto=format&fit=crop',
    'flour': 'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=600&auto=format&fit=crop',

    // Snacks & Sweets
    'chip': 'https://loremflickr.com/600/600/snacks',
    'granola': 'https://images.unsplash.com/photo-1517673132405-a56a62b18caf?q=80&w=600&auto=format&fit=crop',
    'cookie': 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?q=80&w=600&auto=format&fit=crop',
    'chocolate': 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?q=80&w=600&auto=format&fit=crop',

    // Frozen
    'berr': 'https://images.unsplash.com/photo-1563746098251-d35aef196e83?q=80&w=600&auto=format&fit=crop',
    'ice cream': 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?q=80&w=600&auto=format&fit=crop',

    // Beverages
    'juice': 'https://images.unsplash.com/photo-1613478223719-2ab802602423?q=80&w=600&auto=format&fit=crop',
    'tea': 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?q=80&w=600&auto=format&fit=crop',
    'coffee': 'https://images.unsplash.com/photo-1550133730-695473e544be?q=80&w=600&auto=format&fit=crop',
    'water': 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=600&auto=format&fit=crop', // Substituted working soda
    'soda': 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=600&auto=format&fit=crop',

    // Cleaning
    'soap': 'https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?q=80&w=600&auto=format&fit=crop',
    'wash': 'https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?q=80&w=600&auto=format&fit=crop',
    'towel': 'https://images.unsplash.com/photo-1585553616435-2dc0a54e271d?q=80&w=600&auto=format&fit=crop',
    'clean': 'https://images.unsplash.com/photo-1585553616435-2dc0a54e271d?q=80&w=600&auto=format&fit=crop',

    // Generic
    'generic': 'https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=600&auto=format&fit=crop',
};

/**
 * Resolves a product image path to a displayable URL using real images.
 * Determines the best image based on keywords in the product title if a real 
 * image URL is not explicitly provided.
 *
 * @param imagePath - The image path from the database
 * @param productTitle - Product title for fallback
 * @returns A valid image URL
 */
export function getProductImageUrl(
    imagePath: string | undefined,
    productTitle: string
): string {
    // If it's a valid remote HTTP URL, always use it
    if (imagePath && (imagePath.startsWith('http://') || imagePath.startsWith('https://'))) {
        return imagePath;
    }

    // Try finding an appropriate stock image based on the product title
    const lowerTitle = productTitle.toLowerCase();

    // Check all keywords
    for (const [keyword, url] of Object.entries(keywordImageMap)) {
        if (keyword === 'generic') continue;
        if (lowerTitle.includes(keyword)) {
            return url;
        }
    }

    // If it was a mock relative path or empty, and no keywords matched, use generic 
    // or plain placeholder if the title is very strange
    if (imagePath?.includes('/images/products/')) {
        return keywordImageMap['generic'];
    }

    return getPlaceholderUrl(productTitle);
}

/**
 * Generate a placeholder image URL with the product name.
 */
function getPlaceholderUrl(title: string): string {
    // Use different background colors based on the first character for variety
    const colors: Record<string, string> = {
        a: '4ade80/ffffff', b: '60a5fa/ffffff', c: 'f472b6/ffffff',
        d: 'a78bfa/ffffff', e: 'fb923c/ffffff', f: '34d399/ffffff',
        g: '38bdf8/ffffff', h: 'fb7185/ffffff', i: 'a3e635/ffffff',
        j: 'c084fc/ffffff', k: '22d3ee/ffffff', l: 'fbbf24/ffffff',
        m: '818cf8/ffffff', n: '2dd4bf/ffffff', o: 'f87171/ffffff',
        p: '4ade80/ffffff', q: '38bdf8/ffffff', r: 'fb923c/ffffff',
        s: 'a78bfa/ffffff', t: '34d399/ffffff', u: 'f472b6/ffffff',
        v: '60a5fa/ffffff', w: 'fbbf24/ffffff', x: '22d3ee/ffffff',
        y: 'c084fc/ffffff', z: 'fb7185/ffffff',
    };

    const firstChar = title.charAt(0).toLowerCase();
    const colorPair = colors[firstChar] || '94a3b8/ffffff';

    return `https://placehold.co/400x300/${colorPair}.png?text=${encodeURIComponent(
        title.length > 20 ? title.slice(0, 20) + '...' : title
    )}`;
}
