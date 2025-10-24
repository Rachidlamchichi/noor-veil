import { describe, it, expect, vi } from "vitest"
import { render, screen, fireEvent } from "@testing-library/react"
import ProductCard from "@/components/shop/ProductCard"
import type { Product } from "@/types/product"

// Mock Zustand store
vi.mock("@/store/cart-store", () => ({
  useCartStore: () => ({
    addItem: vi.fn(),
  }),
}))

// Mock next/navigation
vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: vi.fn(),
  }),
}))

// Mock sonner
vi.mock("sonner", () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
    info: vi.fn(),
  },
}))

const mockProduct: Product = {
  id: "1",
  slug: "test-hijab",
  name: "Test Hijab",
  description: "A test hijab",
  price: 29.99,
  compareAtPrice: 39.99,
  category: "Hijabs",
  material: "Jersey",
  care: "Machine wash",
  inStock: true,
  isNew: true,
  featured: false,
  images: ["https://example.com/image.jpg"],
  colors: [{ name: "Black", hex: "#000000" }],
  sizes: ["One Size"],
  occasion: ["Daily"],
}

describe("ProductCard", () => {
  it("renders product information correctly", () => {
    render(<ProductCard product={mockProduct} />)
    
    expect(screen.getByText("Test Hijab")).toBeInTheDocument()
    expect(screen.getByText("€29.99")).toBeInTheDocument()
    expect(screen.getByText("€39.99")).toBeInTheDocument()
  })

  it("displays NEW badge for new products", () => {
    render(<ProductCard product={mockProduct} />)
    expect(screen.getByText("NEW")).toBeInTheDocument()
  })

  it("shows discount percentage when compareAtPrice exists", () => {
    render(<ProductCard product={mockProduct} />)
    expect(screen.getByText("-25%")).toBeInTheDocument()
  })

  it("renders product image", () => {
    render(<ProductCard product={mockProduct} />)
    const image = screen.getByAlt("Test Hijab")
    expect(image).toBeInTheDocument()
  })
})
