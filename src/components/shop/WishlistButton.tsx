"use client"

import { Heart } from "lucide-react"
import { toast } from "sonner"
import { useWishlistStore } from "@/store/wishlist-store"
import type { Product } from "@/types/product"

interface WishlistButtonProps {
  product: Product
  variant?: "icon" | "button"
  className?: string
}

export default function WishlistButton({ product, variant = "icon", className = "" }: WishlistButtonProps) {
  const { addItem, removeItem, isInWishlist } = useWishlistStore()
  const inWishlist = isInWishlist(product.id)

  const handleToggle = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    if (inWishlist) {
      removeItem(product.id)
      toast.info(`${product.name} eliminado de favoritos`)
    } else {
      addItem(product)
      toast.success(`${product.name} añadido a favoritos`, {
        description: "Encuéntralo en tu lista de deseos",
      })
    }
  }

  if (variant === "button") {
    return (
      <button
        onClick={handleToggle}
        className={`inline-flex items-center gap-2 rounded-full border px-6 py-3 text-xs uppercase tracking-[0.3em] transition ${
          inWishlist
            ? "border-noor-gold bg-noor-gold text-noor-text"
            : "border-noor-cream text-noor-text hover:border-noor-gold"
        } ${className}`}
      >
        <Heart className={`h-4 w-4 ${inWishlist ? "fill-current" : ""}`} />
        {inWishlist ? "En favoritos" : "Añadir a favoritos"}
      </button>
    )
  }

  return (
    <button
      onClick={handleToggle}
      className={`rounded-full p-2 transition hover:bg-noor-cream/50 ${className}`}
      aria-label={inWishlist ? "Quitar de favoritos" : "Añadir a favoritos"}
    >
      <Heart className={`h-5 w-5 ${inWishlist ? "fill-noor-gold text-noor-gold" : "text-noor-text/60"}`} />
    </button>
  )
}
