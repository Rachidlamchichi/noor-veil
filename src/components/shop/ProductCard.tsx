"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { Eye, ShoppingBag } from "lucide-react"
import { toast } from "sonner"

import type { Product } from "@/types/product"
import { useCartStore } from "@/store/cart-store"
import QuickViewModal from "./QuickViewModal"

interface ProductCardProps {
  product: Product
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { slug, name, price, compareAtPrice, images, isNew, colors } = product
  const primaryImage = images[0]
  const secondaryImage = images[1] ?? images[0]
  const [quickViewOpen, setQuickViewOpen] = useState(false)
  const addItem = useCartStore((state) => state.addItem)

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    addItem(product, {
      color: colors[0]?.name,
      size: product.sizes?.[0],
    })
    toast.success(`${name} añadido al carrito`, {
      description: `Color: ${colors[0]?.name}${product.sizes?.[0] ? ` | Talla: ${product.sizes[0]}` : ""}`,
    })
  }

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setQuickViewOpen(true)
  }

  return (
    <motion.article
      whileHover={{ y: -8 }}
      className="group relative overflow-hidden rounded-3xl border border-noor-cream bg-white shadow-sm transition"
    >
      <Link href={`/shop/product/${slug}`} className="relative block aspect-[3/4]">
        <Image
          src={primaryImage}
          alt={name}
          fill
          sizes="(max-width:768px) 100vw, 33vw"
          className="object-cover transition duration-500 group-hover:opacity-0"
        />
        <Image
          src={secondaryImage}
          alt={`${name} alternate view`}
          fill
          sizes="(max-width:768px) 100vw, 33vw"
          className="object-cover opacity-0 transition duration-500 group-hover:opacity-100"
        />
        {isNew && (
          <span className="absolute left-4 top-4 rounded-full bg-noor-gold px-3 py-1 text-xs font-medium uppercase tracking-[0.3em] text-noor-text">
            New
          </span>
        )}
        {compareAtPrice && (
          <span className="absolute right-4 top-4 rounded-full bg-noor-taupe/90 px-3 py-1 text-xs font-medium uppercase tracking-[0.3em] text-noor-bg">
            -{Math.round(((compareAtPrice - price) / compareAtPrice) * 100)}%
          </span>
        )}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center gap-3 bg-black/0 opacity-0 transition duration-300 group-hover:pointer-events-auto group-hover:bg-black/20 group-hover:opacity-100">
          <button
            onClick={handleQuickView}
            className="flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs uppercase tracking-[0.3em] text-noor-text shadow-xl transition hover:scale-105 hover:bg-noor-cream"
          >
            <Eye className="h-4 w-4" /> Quick View
          </button>
          <button
            onClick={handleQuickAdd}
            className="flex items-center gap-2 rounded-full bg-noor-gold px-5 py-2.5 text-xs uppercase tracking-[0.3em] text-noor-text shadow-xl transition hover:scale-105 hover:bg-noor-taupe/90"
          >
            <ShoppingBag className="h-4 w-4" /> Añadir
          </button>
        </div>
      </Link>
      <div className="space-y-3 px-5 pb-5 pt-4">
        <Link href={`/shop/product/${slug}`} className="block font-medium text-noor-text hover:text-noor-gold">
          {name}
        </Link>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm text-noor-text">
            <span className="font-semibold">€{price.toFixed(2)}</span>
            {compareAtPrice && (
              <span className="text-noor-text/50 line-through">€{compareAtPrice.toFixed(2)}</span>
            )}
          </div>
        </div>
        {colors.length > 0 && (
          <div className="flex items-center gap-1.5">
            {colors.slice(0, 4).map((color) => (
              <div
                key={color.name}
                className="h-5 w-5 rounded-full border-2 border-white shadow-sm ring-1 ring-noor-cream transition hover:scale-110"
                style={{ backgroundColor: color.hex }}
                title={color.name}
              />
            ))}
            {colors.length > 4 && (
              <span className="ml-1 text-xs text-noor-text/60">+{colors.length - 4}</span>
            )}
          </div>
        )}
      </div>
      <QuickViewModal product={product} isOpen={quickViewOpen} onClose={() => setQuickViewOpen(false)} />
    </motion.article>
  )
}

export default ProductCard
