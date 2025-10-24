import { describe, it, expect, beforeEach } from "vitest"
import { useCartStore } from "@/store/cart-store"
import type { Product } from "@/types/product"

const mockProduct: Product = {
  id: "1",
  slug: "test-product",
  name: "Test Product",
  description: "Test description",
  price: 29.99,
  category: "Hijabs",
  material: "Jersey",
  care: "Machine wash",
  inStock: true,
  isNew: false,
  featured: false,
  images: ["https://example.com/image.jpg"],
  colors: [{ name: "Black", hex: "#000000" }],
  sizes: ["One Size"],
  occasion: ["Daily"],
}

describe("Cart Store", () => {
  beforeEach(() => {
    useCartStore.getState().clearCart()
  })

  it("adds item to cart", () => {
    const { addItem, items } = useCartStore.getState()
    
    addItem(mockProduct, { color: "Black", size: "One Size" })
    
    expect(items()).toHaveLength(1)
    expect(items()[0].product.id).toBe("1")
    expect(items()[0].quantity).toBe(1)
  })

  it("increases quantity when adding same item", () => {
    const { addItem, items } = useCartStore.getState()
    
    addItem(mockProduct, { color: "Black", size: "One Size" })
    addItem(mockProduct, { color: "Black", size: "One Size" })
    
    expect(items()).toHaveLength(1)
    expect(items()[0].quantity).toBe(2)
  })

  it("removes item from cart", () => {
    const { addItem, removeItem, items } = useCartStore.getState()
    
    addItem(mockProduct, { color: "Black", size: "One Size" })
    const itemId = items()[0].id
    removeItem(itemId)
    
    expect(items()).toHaveLength(0)
  })

  it("updates item quantity", () => {
    const { addItem, updateQuantity, items } = useCartStore.getState()
    
    addItem(mockProduct, { color: "Black", size: "One Size" })
    const itemId = items()[0].id
    updateQuantity(itemId, 5)
    
    expect(items()[0].quantity).toBe(5)
  })

  it("calculates subtotal correctly", () => {
    const { addItem, subtotal } = useCartStore.getState()
    
    addItem(mockProduct, { color: "Black", size: "One Size" })
    addItem(mockProduct, { color: "Black", size: "One Size" })
    
    expect(subtotal()).toBe(59.98)
  })

  it("clears cart", () => {
    const { addItem, clearCart, items } = useCartStore.getState()
    
    addItem(mockProduct, { color: "Black", size: "One Size" })
    clearCart()
    
    expect(items()).toHaveLength(0)
  })
})
