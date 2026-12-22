"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CartItem = {
  id: string;
  qty: number;
  color?: string;
  size?: string;
};

type StoreState = {
  cart: CartItem[];
  wishlist: string[];
  // UI
  cartOpen: boolean;
  menuOpen: boolean;
  hydrated: boolean;

  addToCart: (id: string, qty?: number, color?: string, size?: string) => void;
  removeFromCart: (id: string, color?: string, size?: string) => void;
  setQty: (id: string, qty: number, color?: string, size?: string) => void;
  clearCart: () => void;

  toggleWishlist: (id: string) => void;
  isWishlisted: (id: string) => boolean;

  setCartOpen: (open: boolean) => void;
  setMenuOpen: (open: boolean) => void;
  setHydrated: () => void;
};

const keyOf = (id: string, color?: string, size?: string) =>
  `${id}__${color ?? ""}__${size ?? ""}`;

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      cart: [],
      wishlist: [],
      cartOpen: false,
      menuOpen: false,
      hydrated: false,

      addToCart: (id, qty = 1, color, size) =>
        set((s) => {
          const k = keyOf(id, color, size);
          const existing = s.cart.find((c) => keyOf(c.id, c.color, c.size) === k);
          if (existing) {
            return {
              cart: s.cart.map((c) =>
                keyOf(c.id, c.color, c.size) === k ? { ...c, qty: c.qty + qty } : c,
              ),
              cartOpen: true,
            };
          }
          return { cart: [...s.cart, { id, qty, color, size }], cartOpen: true };
        }),

      removeFromCart: (id, color, size) =>
        set((s) => ({
          cart: s.cart.filter((c) => keyOf(c.id, c.color, c.size) !== keyOf(id, color, size)),
        })),

      setQty: (id, qty, color, size) =>
        set((s) => ({
          cart: s.cart
            .map((c) => (keyOf(c.id, c.color, c.size) === keyOf(id, color, size) ? { ...c, qty } : c))
            .filter((c) => c.qty > 0),
        })),

      clearCart: () => set({ cart: [] }),

      toggleWishlist: (id) =>
        set((s) => ({
          wishlist: s.wishlist.includes(id)
            ? s.wishlist.filter((w) => w !== id)
            : [...s.wishlist, id],
        })),

      isWishlisted: (id) => get().wishlist.includes(id),

      setCartOpen: (open) => set({ cartOpen: open }),
      setMenuOpen: (open) => set({ menuOpen: open }),
      setHydrated: () => set({ hydrated: true }),
    }),
    {
      name: "lumora-store",
      partialize: (s) => ({ cart: s.cart, wishlist: s.wishlist }),
      onRehydrateStorage: () => (state) => state?.setHydrated(),
    },
  ),
);

// Selector helpers
export const selectCartCount = (s: StoreState) =>
  s.cart.reduce((n, c) => n + c.qty, 0);
