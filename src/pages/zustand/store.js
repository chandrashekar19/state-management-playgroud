import { create } from 'zustand'

export const useCartStore = create(set => ({
  items: [],
  addItem: (product) => set(state => ({ items: [...state.items, product] })),
  removeItem: (id) => set(state => ({ items: state.items.filter(i => i.id !== id) })),
  total: () => 0 // computed by component
}))