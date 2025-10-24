"use client"

import type { Product } from "@/types/product"
import ProductCard from "@/components/shop/ProductCard"

interface ProductGridProps {
  products: Product[]
}

const ProductGrid = ({ products }: ProductGridProps) => {
  if (products.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-noor-cream bg-white/60 p-12 text-center text-noor-text/60">
        No hay productos que coincidan con los filtros seleccionados.
      </div>
    )
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}

export default ProductGrid
