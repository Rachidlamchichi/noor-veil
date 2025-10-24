"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { X, ShoppingBag, Check } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

import type { Product } from "@/types/product"
import { Button } from "@/components/ui/button"
import { useCartStore } from "@/store/cart-store"

interface QuickViewModalProps {
  product: Product
  isOpen: boolean
  onClose: () => void
}

const QuickViewModal = ({ product, isOpen, onClose }: QuickViewModalProps) => {
  const addItem = useCartStore((state) => state.addItem)
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name)
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0])
  const [activeImage, setActiveImage] = useState(0)
  const [added, setAdded] = useState(false)

  const handleAddToCart = () => {
    addItem(product, {
      color: selectedColor,
      size: selectedSize,
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  const discount = product.compareAtPrice
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : null

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative max-h-[90vh] w-full max-w-5xl overflow-auto rounded-3xl border border-noor-cream bg-noor-bg shadow-2xl"
            >
              <button
                onClick={onClose}
                className="absolute right-4 top-4 z-10 rounded-full bg-white/90 p-2 shadow-lg transition hover:bg-noor-cream"
                aria-label="Cerrar"
              >
                <X className="h-5 w-5 text-noor-text" />
              </button>
              <div className="grid gap-8 p-8 lg:grid-cols-2">
                <div className="space-y-4">
                  <div className="relative aspect-square overflow-hidden rounded-2xl border border-noor-cream bg-white">
                    <Image
                      src={product.images[activeImage]}
                      alt={product.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  {product.images.length > 1 && (
                    <div className="flex gap-2 overflow-auto">
                      {product.images.map((image, index) => (
                        <button
                          key={image}
                          type="button"
                          onClick={() => setActiveImage(index)}
                          className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition ${
                            index === activeImage ? "border-noor-gold" : "border-transparent"
                          }`}
                        >
                          <Image src={image} alt={`Vista ${index + 1}`} fill sizes="80px" className="object-cover" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <div className="space-y-6">
                  <div>
                    <p className="text-xs uppercase tracking-[0.35em] text-noor-text/60">Noor Veil</p>
                    <h2 className="mt-2 font-serif text-3xl text-noor-text">{product.name}</h2>
                    <p className="mt-2 text-sm text-noor-text/70">{product.description}</p>
                  </div>
                  <div className="flex items-end gap-3">
                    <span className="text-3xl font-semibold text-noor-text">€{product.price.toFixed(2)}</span>
                    {product.compareAtPrice && (
                      <>
                        <span className="text-lg text-noor-text/50 line-through">€{product.compareAtPrice.toFixed(2)}</span>
                        {discount && (
                          <span className="rounded-full bg-noor-gold px-3 py-1 text-xs uppercase tracking-[0.3em] text-noor-text">
                            -{discount}%
                          </span>
                        )}
                      </>
                    )}
                  </div>
                  <div className="space-y-4">
                    <div>
                      <h3 className="mb-3 text-xs uppercase tracking-[0.3em] text-noor-text/80">Color</h3>
                      <div className="flex flex-wrap gap-2">
                        {product.colors.map((color) => {
                          const isActive = color.name === selectedColor
                          return (
                            <button
                              key={color.name}
                              type="button"
                              onClick={() => setSelectedColor(color.name)}
                              className={`group relative flex items-center gap-2 rounded-full border-2 px-4 py-2 text-xs uppercase tracking-[0.3em] transition ${
                                isActive
                                  ? "border-noor-gold bg-noor-gold/10 text-noor-text"
                                  : "border-noor-cream text-noor-text/70 hover:border-noor-gold/50"
                              }`}
                            >
                              <span
                                className="h-4 w-4 rounded-full border-2 border-white shadow-sm"
                                style={{ backgroundColor: color.hex }}
                              />
                              {color.name}
                              {isActive && <Check className="h-3 w-3" />}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                    {product.sizes && (
                      <div>
                        <h3 className="mb-3 text-xs uppercase tracking-[0.3em] text-noor-text/80">Talla</h3>
                        <div className="flex flex-wrap gap-2">
                          {product.sizes.map((size) => {
                            const isSelected = size === selectedSize
                            return (
                              <button
                                key={size}
                                type="button"
                                onClick={() => setSelectedSize(size)}
                                className={`rounded-full border-2 px-5 py-2 text-xs uppercase tracking-[0.3em] transition ${
                                  isSelected
                                    ? "border-noor-gold bg-noor-gold text-noor-text"
                                    : "border-noor-cream text-noor-text hover:border-noor-gold/50"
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
                  <div className="flex gap-3">
                    <Button size="lg" className="flex-1" onClick={handleAddToCart} disabled={added}>
                      {added ? (
                        <>
                          <Check className="mr-2 h-4 w-4" /> Añadido
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="mr-2 h-4 w-4" /> Añadir al carrito
                        </>
                      )}
                    </Button>
                    <Link
                      href={`/shop/product/${product.slug}`}
                      className="inline-flex h-12 items-center justify-center rounded-full border-2 border-noor-cream px-6 text-xs uppercase tracking-[0.4em] text-noor-text transition hover:border-noor-gold"
                      onClick={onClose}
                    >
                      Ver detalles
                    </Link>
                  </div>
                  <div className="rounded-2xl border border-noor-cream/80 bg-noor-cream/30 p-4 text-xs text-noor-text/70">
                    <p>
                      <strong className="text-noor-text">Material:</strong> {product.material}
                    </p>
                    <p className="mt-1">
                      <strong className="text-noor-text">Disponibilidad:</strong>{" "}
                      {product.inStock ? "En stock" : "Próximamente"}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}

export default QuickViewModal
