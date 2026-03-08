// ============================================================
// Cart Slice — Cart state with localStorage persistence
// ============================================================

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { CartItem, Product } from '@/lib/types';

interface CartState {
    items: CartItem[];
    totalAmount: number;
    totalItems: number;
}

/** Calculate totals from items array */
const calculateTotals = (items: CartItem[]) => ({
    totalAmount: items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    totalItems: items.reduce((sum, item) => sum + item.quantity, 0),
});

/** Load cart from localStorage */
const loadCartState = (): CartState => {
    if (typeof window === 'undefined') {
        return { items: [], totalAmount: 0, totalItems: 0 };
    }

    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        const items: CartItem[] = JSON.parse(savedCart);
        return { items, ...calculateTotals(items) };
    }

    return { items: [], totalAmount: 0, totalItems: 0 };
};

/** Persist cart to localStorage */
const persistCart = (items: CartItem[]) => {
    localStorage.setItem('cart', JSON.stringify(items));
};

const cartSlice = createSlice({
    name: 'cart',
    initialState: loadCartState(),
    reducers: {
        /** Add a product to the cart (or increment quantity) */
        addToCart: (state, action: PayloadAction<{ product: Product; quantity?: number }>) => {
            const { product, quantity = 1 } = action.payload;
            const existingIndex = state.items.findIndex(
                (item) => item.product._id === product._id
            );

            if (existingIndex >= 0) {
                // Increment quantity (cap at stock)
                state.items[existingIndex].quantity = Math.min(
                    state.items[existingIndex].quantity + quantity,
                    product.stock
                );
            } else {
                state.items.push({ product, quantity: Math.min(quantity, product.stock) });
            }

            const totals = calculateTotals(state.items);
            state.totalAmount = totals.totalAmount;
            state.totalItems = totals.totalItems;
            persistCart(state.items);
        },

        /** Remove a product from the cart */
        removeFromCart: (state, action: PayloadAction<string>) => {
            state.items = state.items.filter(
                (item) => item.product._id !== action.payload
            );

            const totals = calculateTotals(state.items);
            state.totalAmount = totals.totalAmount;
            state.totalItems = totals.totalItems;
            persistCart(state.items);
        },

        /** Update the quantity of a cart item */
        updateQuantity: (
            state,
            action: PayloadAction<{ productId: string; quantity: number }>
        ) => {
            const { productId, quantity } = action.payload;
            const item = state.items.find((i) => i.product._id === productId);

            if (item) {
                item.quantity = Math.max(1, Math.min(quantity, item.product.stock));
            }

            const totals = calculateTotals(state.items);
            state.totalAmount = totals.totalAmount;
            state.totalItems = totals.totalItems;
            persistCart(state.items);
        },

        /** Clear the entire cart */
        clearCart: (state) => {
            state.items = [];
            state.totalAmount = 0;
            state.totalItems = 0;
            localStorage.removeItem('cart');
        },
    },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } =
    cartSlice.actions;
export default cartSlice.reducer;
