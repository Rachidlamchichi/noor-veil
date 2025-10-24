export type Product = {
  id: string
  slug: string
  name: string
  description: string
  price: number
  compareAtPrice?: number
  category: "hijabs" | "kaftans" | "accessories"
  occasion: ("daily" | "formal" | "sport" | "evening")[]
  colors: { name: string; hex: string; images: string[] }[]
  sizes?: string[]
  material: string
  care: string
  inStock: boolean
  isNew: boolean
  images: string[]
  featured?: boolean
}
