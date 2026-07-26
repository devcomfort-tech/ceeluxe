import { create } from "zustand";

const useCartStore = create((set, get) => ({
  cart: [],

  addToCart: (product) => {
    const cart = get().cart;
    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      set({
        cart: cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ),
      });
    } else {
      set({
        cart: [...cart, { ...product, quantity: 1 }],
      });
    }
  },

  removeFromCart: (id) => {
    const cart = get().cart;
    const existing = cart.find((item) => item.id === id);

    if (!existing) return;

    if (existing.quantity === 1) {
      set({
        cart: cart.filter((item) => item.id !== id),
      });
    } else {
      set({
        cart: cart.map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        ),
      });
    }
  },

  // Remove an item completely, regardless of quantity
  deleteItem: (id) => {
    set({
      cart: get().cart.filter((item) => item.id !== id),
    });
  },

  clearCart: () => set({ cart: [] }),

  getTotalItems: () =>
    get().cart.reduce(
      (total, item) => total + item.quantity,
      0
    ),

  getTotalPrice: () =>
    get().cart.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    ),
}));

export default useCartStore;