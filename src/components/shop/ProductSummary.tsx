"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

import { CheckCircle2, Info, ShieldCheck } from "lucide-react"

import type { Product } from "@/types/product"
import ProductGallery from "@/components/shop/ProductGallery"
import { Button } from "@/components/ui/button"
import { useCartStore } from "@/store/cart-store"

interface ProductSummaryProps {
  product: Product
}

const ProductSummary = ({ product }: ProductSummaryProps) => {
  const router = useRouter()
  const addItem = useCartStore((state) => state.addItem)
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name)
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0])
  const [isAdding, setIsAdding] = useState(false)

  const discount = product.compareAtPrice
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : null

  const handleAddToCart = () => {
    setIsAdding(true)
    addItem(product, {
      color: selectedColor,
      size: selectedSize,
    })
    toast.success(`${product.name} añadido al carrito`, {
      description: `Color: ${selectedColor}${selectedSize ? ` | Talla: ${selectedSize}` : ""}`,
    })
    setTimeout(() => setIsAdding(false), 1000)
  }

  const handleBuyNow = () => {
    handleAddToCart()
    router.push("/checkout")
  }

  return (
    <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
      <ProductGallery images={product.images} alt={product.name} />
      <div className="space-y-6 rounded-3xl border border-noor-cream bg-white/80 p-8 shadow-sm backdrop-blur">
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.35em] text-noor-text/60">Colección Noor Veil</p>
          <h1 className="font-serif text-4xl text-noor-text">{product.name}</h1>
          <p className="text-sm text-noor-text/70">{product.description}</p>
        </div>
        <div className="flex items-end gap-4">
          <div>
            <p className="text-3xl font-semibold text-noor-text">€{product.price.toFixed(2)}</p>
            {product.compareAtPrice && (
              <p className="text-sm text-noor-text/50 line-through">€{product.compareAtPrice.toFixed(2)}</p>
            )}
          </div>
          {discount && <span className="rounded-full bg-noor-gold px-3 py-1 text-xs uppercase tracking-[0.3em] text-noor-text">-{discount}%</span>}
        </div>
        <div className="space-y-4">
          <div>
            <h3 className="text-xs uppercase tracking-[0.3em] text-noor-text/80">Colores disponibles</h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {product.colors.map((color) => {
                const isActive = color.name === selectedColor
                return (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => setSelectedColor(color.name)}
                    className={`flex items-center gap-2 rounded-full border px-4 py-2 text-xs uppercase tracking-[0.3em] transition ${
                      isActive ? "border-noor-gold text-noor-text" : "border-noor-cream text-noor-text"
                    }`}
                  >
                    <span className="h-3 w-3 rounded-full border border-noor-cream" style={{ backgroundColor: color.hex }} />
                    {color.name}
                  </button>
                )
              })}
            </div>
          </div>
          {product.sizes && (
            <div>
              <h3 className="text-xs uppercase tracking-[0.3em] text-noor-text/80">Tallas</h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const isSelected = size === selectedSize
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`rounded-full border px-4 py-2 text-xs uppercase tracking-[0.3em] transition ${
                        isSelected ? "border-noor-gold text-noor-text" : "border-noor-cream text-noor-text"
                      }`}
                    >
                      {size}
                    </button>
                  )
                })}
              </div>
            </div>
          )}
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button size="lg" className="flex-1" onClick={handleAddToCart} disabled={isAdding}>
            Añadir al carrito
          </Button>
          <Button variant="secondary" size="lg" className="flex-1" onClick={handleBuyNow}>
            Comprar ahora
          </Button>
        </div>
        <div className="grid gap-4 rounded-2xl border border-dashed border-noor-cream bg-noor-cream/40 p-5 text-sm text-noor-text/70">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="h-5 w-5 text-noor-gold" />
            <span>Envío 24-48h en Península. Packaging reutilizable y libre de plástico.</span>
          </div>
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-5 w-5 text-noor-gold" />
            <span>Garantía de satisfacción 30 días. Cambios y devoluciones sencillas.</span>
          </div>
          <div className="flex items-center gap-3">
            <Info className="h-5 w-5 text-noor-gold" />
            <span>Disponible asesoría de estilo personalizada con nuestro equipo Noor Veil.</span>
          </div>
        </div>
        <div className="space-y-3 rounded-2xl border border-noor-cream/80 bg-noor-bg/80 p-5 text-sm text-noor-text/70">
          <p>
            <strong className="text-noor-text">Material:</strong> {product.material}
          </p>
          <p>
            <strong className="text-noor-text">Cuidado:</strong> {product.care}
          </p>
          <p>
            <strong className="text-noor-text">Disponibilidad:</strong> {product.inStock ? "En stock" : "Próximamente"}
          </p>
        </div>
      </div>
    </section>
  )
}

export default ProductSummary
