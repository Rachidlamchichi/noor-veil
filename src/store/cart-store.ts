"use client"

import { create } from "zustand"
import { persist, createJSONStorage } from "zustand/middleware"

import type { Product } from "@/types/product"

export type CartLine = {
  id: string
  slug: string
  name: string
  price: number
  compareAtPrice?: number
  image: string
  color?: string
  size?: string
  quantity: number
}

export interface CartState {
  items: CartLine[]
  addItem: (product: Product, options?: { color?: string; size?: string; quantity?: number }) => void
  removeItem: (id: string) => void
  clearCart: () => void
  updateQuantity: (id: string, quantity: number) => void
  clearOnLogout: () => void
}

const findLineId = (product: Product, color?: string, size?: string) => {
  const colorKey = color ? `_${color}` : ""
  const sizeKey = size ? `_${size}` : ""
  return `${product.id}${colorKey}${sizeKey}`
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      addItem: (product, options = {}) => {
        set((state) => {
          const { color, size } = options
          const quantity = options.quantity ?? 1
          const lineId = findLineId(product, color, size)
          const existing = state.items.find((item) => item.id === lineId)

          if (existing) {
            return {
              items: state.items.map((item) =>
                item.id === lineId ? { ...item, quantity: item.quantity + quantity } : item
              ),
            }
          }

          const image = product.images[0] ?? ""

          return {
            items: [
              ...state.items,
              {
                id: lineId,
                slug: product.slug,
                name: product.name,
                price: product.price,
                compareAtPrice: product.compareAtPrice,
                image,
                color,
                size,
                quantity,
              },
            ],
          }
        })
      },
      removeItem: (id) => {
        set((state) => ({ items: state.items.filter((item) => item.id !== id) }))
      },
      clearCart: () => set({ items: [] }),
      updateQuantity: (id, quantity) => {
        set((state) => ({
          items: state.items
            .map((item) => (item.id === id ? { ...item, quantity } : item))
            .filter((item) => item.quantity > 0),
        }))
      },
      clearOnLogout: () => {
        set({ items: [] })
        // Limpiar también el localStorage
        if (typeof window !== 'undefined') {
          localStorage.removeItem('noor-veil-cart')
        }
      },
    }),
    {
      name: "noor-veil-cart",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items }),
    }
  )
)

export const selectCount = (state: CartState) => state.items.reduce((sum, item) => sum + item.quantity, 0)
export const selectSubtotal = (state: CartState) =>
  state.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
export const selectItems = (state: CartState) => state.items
