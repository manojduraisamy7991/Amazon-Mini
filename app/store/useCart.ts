"use client";
import { create } from "zustand";

type CartItem = { id: number; title: string; price: number; qty: number; thumbnail?: string };

type State = {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (id: number) => void;
  clear: () => void;
};

export const useCart = create<State>((set) => ({
  items: [],
  addItem: (item) =>
    set((s) => {
      const found = s.items.find(i => i.id === item.id);
      if (found) {
        return { items: s.items.map(i => i.id === item.id ? { ...i, qty: i.qty + item.qty } : i) };
      }
      return { items: [...s.items, item] };
    }),
  removeItem: (id) => set((s) => ({ items: s.items.filter(i => i.id !== id) })),
  clear: () => set({ items: [] }),
}));
