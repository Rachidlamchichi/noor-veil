"use client"

import { useEffect, useMemo, useState } from "react"

import ProductGrid from "@/components/shop/ProductGrid"
import ProductFilters, {
  type FilterState,
  type CategoryFilter,
  type OccasionFilter,
} from "@/components/shop/ProductFilters"
import { products } from "@/lib/products"
import type { Product } from "@/types/product"

const categories: { value: Exclude<CategoryFilter, null>; label: string }[] = [
  { value: "hijabs", label: "Hijabs" },
  { value: "kaftans", label: "Kaftans" },
  { value: "accessories", label: "Accesorios" },
]

const colorOptions = Array.from(
  products.reduce((set, product) => {
    product.colors.forEach((color) => {
      set.set(color.name, color.hex)
    })
    return set
  }, new Map<string, string>())
).map(([name, hex]) => ({ name, hex }))

const getPriceBounds = (items: Product[]) => {
  const prices = items.map((item) => item.price)
  const compare = items.map((item) => item.compareAtPrice ?? item.price)
  return {
    min: Math.floor(Math.min(...prices)),
    max: Math.ceil(Math.max(...compare)),
  }
}

const priceBounds = getPriceBounds(products)

export const BASE_FILTERS: FilterState = {
  category: null,
  occasions: [],
  colors: [],
  price: [priceBounds.min, priceBounds.max],
  onlyNew: false,
  onlySale: false,
  sort: "featured",
}

const matchOccasion = (product: Product, filters: OccasionFilter[]) => {
  if (filters.length === 0) return true
  return filters.some((occasion) => product.occasion.includes(occasion))
}

const matchColors = (product: Product, selected: string[]) => {
  if (selected.length === 0) return true
  const productColors = product.colors.map((color) => color.name)
  return selected.some((color) => productColors.includes(color))
}

const filterProducts = (items: Product[], filters: FilterState) => {
  let filtered = items.filter((product) => {
    const categoryMatch = filters.category ? product.category === filters.category : true
    const occasionMatch = matchOccasion(product, filters.occasions)
    const colorMatch = matchColors(product, filters.colors)
    const priceMatch = product.price >= filters.price[0] && product.price <= filters.price[1]
    const newMatch = filters.onlyNew ? product.isNew : true
    const saleMatch = filters.onlySale ? Boolean(product.compareAtPrice && product.compareAtPrice > product.price) : true
    return categoryMatch && occasionMatch && colorMatch && priceMatch && newMatch && saleMatch
  })

  switch (filters.sort) {
    case "price-asc":
      filtered = [...filtered].sort((a, b) => a.price - b.price)
      break
    case "price-desc":
      filtered = [...filtered].sort((a, b) => b.price - a.price)
      break
    case "newest":
      filtered = [...filtered].sort((a, b) => Number(b.isNew) - Number(a.isNew))
      break
    default:
      filtered = [...filtered].sort((a, b) => Number(b.featured ?? false) - Number(a.featured ?? false))
  }

  return filtered
}

interface ShopListingProps {
  initialCategory?: CategoryFilter
  initialOverrides?: Partial<FilterState>
}

const ShopListing = ({ initialCategory = null, initialOverrides = {} }: ShopListingProps) => {
  const initialState = useMemo<FilterState>(() => {
    return {
      ...BASE_FILTERS,
      category: initialCategory,
      ...initialOverrides,
    }
  }, [initialCategory, initialOverrides])

  const [filters, setFilters] = useState<FilterState>(initialState)

  useEffect(() => {
    setFilters(initialState)
  }, [initialState])

  const filteredProducts = useMemo(() => filterProducts(products, filters), [filters])

  return (
    <div className="grid gap-8 lg:grid-cols-[320px_1fr]">
      <ProductFilters
        filters={filters}
        defaultFilters={initialState}
        onFiltersChange={setFilters}
        priceBounds={priceBounds}
        categories={categories}
        colorOptions={colorOptions}
      />
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-noor-cream bg-white/80 px-6 py-4 text-sm text-noor-text/70">
          <span>
            Mostrando <strong className="text-noor-text">{filteredProducts.length}</strong> productos
          </span>
          <span className="text-xs uppercase tracking-[0.3em] text-noor-text/60">
            Filtros activos: {filters.category ? filters.category : "Todas"}
          </span>
        </div>
        <ProductGrid products={filteredProducts} />
      </div>
    </div>
  )
}

export default ShopListing
