/** @format */

import { create } from "zustand";

export const useCartStore = create((set) => ({
  cart: [],
  favorite: [],
  addToCart: (product) =>
    set((state) => {
      const exists = state.cart.some((item) => item.id === product.id);
      if (exists) {
        return {
          cart: state.cart.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }
      return { cart: [...state.cart, { ...product, quantity: 1 }] };
    }),
  removeFromCart: (id) =>
    set((state) => {
      return {
        cart: state.cart.filter((product) => {
          return product.id !== id;
        }),
      };
    }),
  updateQuantity: (id, newQuantity) =>
    set((state) => ({
      cart: state.cart.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      ),
    })),
  clearCart: () => set({ cart: [] }),
  addToFavorite: (product) =>
    set((state) => {
      const exists = state.favorite.some((item) => item.id === product.id);
      if (exists) {
        return state;
      }
      return { favorite: [...state.favorite, product] };
    }),

  removeFromFavorite: (id) =>
    set((state) => {
      return {
        favorite: state.favorite.filter((product) => {
          return product.id !== id;
        }),
      };
    }),
  clearFavorite: () => set({ favorite: [] }),
}));
