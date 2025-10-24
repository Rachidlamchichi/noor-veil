import Link from "next/link"

import { getRelatedProducts } from "@/lib/products"
import ProductCard from "@/components/shop/ProductCard"
import type { Product } from "@/types/product"

interface RelatedProductsProps {
  product: Product
}

const RelatedProducts = ({ product }: RelatedProductsProps) => {
  const related = getRelatedProducts(product)

  if (related.length === 0) return null

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-noor-text/60">También te puede gustar</p>
          <h2 className="font-serif text-3xl text-noor-text">Complementa tu estilo</h2>
        </div>
        <Link
          href={`/shop/${product.category}`}
          className="text-xs uppercase tracking-[0.3em] text-noor-text transition hover:text-noor-gold"
        >
          Ver más →
        </Link>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {related.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </section>
  )
}

export default RelatedProducts
