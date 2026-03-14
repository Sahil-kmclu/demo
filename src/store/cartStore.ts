import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartItem {
    id: string;
    name: string;
    price: number;
    image: string;
    quantity: number;
    color?: string;
    size?: string;
    stock: number;
}

interface CartStore {
    items: CartItem[];
    wishlist: string[];
    recentlyViewed: string[];
    addItem: (item: CartItem) => void;
    removeItem: (id: string) => void;
    updateQuantity: (id: string, quantity: number) => void;
    clearCart: () => void;
    toggleWishlist: (productId: string) => void;
    addToRecentlyViewed: (productId: string) => void;
    getSubtotal: () => number;
    getItemCount: () => number;
}

export const useCartStore = create<CartStore>()(
    persist(
        (set, get) => ({
            items: [],
            wishlist: [],
            recentlyViewed: [],

            addItem: (item) => {
                const items = get().items;
                const existing = items.find(
                    (i) => i.id === item.id && i.color === item.color && i.size === item.size
                );
                if (existing) {
                    set({
                        items: items.map((i) =>
                            i.id === item.id && i.color === item.color && i.size === item.size
                                ? { ...i, quantity: Math.min(i.quantity + item.quantity, i.stock) }
                                : i
                        ),
                    });
                } else {
                    set({ items: [...items, item] });
                }
            },

            removeItem: (id) => {
                set({ items: get().items.filter((i) => i.id !== id) });
            },

            updateQuantity: (id, quantity) => {
                if (quantity <= 0) {
                    set({ items: get().items.filter((i) => i.id !== id) });
                } else {
                    set({
                        items: get().items.map((i) =>
                            i.id === id ? { ...i, quantity: Math.min(quantity, i.stock) } : i
                        ),
                    });
                }
            },

            clearCart: () => set({ items: [] }),

            toggleWishlist: (productId) => {
                const wishlist = get().wishlist;
                if (wishlist.includes(productId)) {
                    set({ wishlist: wishlist.filter((id) => id !== productId) });
                } else {
                    set({ wishlist: [...wishlist, productId] });
                }
            },

            addToRecentlyViewed: (productId) => {
                const recent = get().recentlyViewed.filter((id) => id !== productId);
                set({ recentlyViewed: [productId, ...recent].slice(0, 10) });
            },

            getSubtotal: () => {
                return get().items.reduce((sum, item) => sum + item.price * item.quantity, 0);
            },

            getItemCount: () => {
                return get().items.reduce((sum, item) => sum + item.quantity, 0);
            },
        }),
        { name: "luxemart-cart" }
    )
);
