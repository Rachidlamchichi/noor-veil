"use client"

import Link from "next/link"
import Image from "next/image"

import { buttonVariants } from "@/components/ui/button"
import { selectItems, selectSubtotal, useCartStore } from "@/store/cart-store"
import { cn } from "@/lib/utils"

const CartPage = () => {
  const items = useCartStore(selectItems)
  const subtotal = useCartStore(selectSubtotal)
  const updateQuantity = useCartStore((state) => state.updateQuantity)
  const removeItem = useCartStore((state) => state.removeItem)
  const clearCart = useCartStore((state) => state.clearCart)
  const shipping = subtotal >= 70 || subtotal === 0 ? 0 : 4.5
  const total = subtotal + shipping

  return (
    <div className="mx-auto max-w-5xl space-y-10 px-6 py-16">
      <div className="space-y-3">
        <p className="text-xs uppercase tracking-[0.35em] text-noor-text/60">Tu carrito</p>
        <h1 className="font-serif text-4xl text-noor-text">Preparado para brillar</h1>
        <p className="max-w-2xl text-sm text-noor-text/70">
          Revisa tus piezas Noor Veil antes de finalizar la compra. Envío en 24-48h con packaging reutilizable.
        </p>
      </div>
      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-4">
          {items.length === 0 ? (
            <div className="rounded-3xl border border-noor-cream bg-white/80 p-6 text-center text-sm text-noor-text/70">
              Tu carrito está vacío. Descubre la colección para añadir tus favoritos.
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="grid gap-4 rounded-3xl border border-noor-cream bg-white/70 p-5 shadow-sm backdrop-blur sm:grid-cols-[120px_1fr]"
              >
                <div className="relative h-32 w-full overflow-hidden rounded-2xl">
                  {item.image ? (
                    <Image src={item.image} alt={item.name} fill sizes="120px" className="object-cover" />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-noor-cream/40 text-xs uppercase tracking-[0.3em] text-noor-text/50">
                      Noor Veil
                    </div>
                  )}
                </div>
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <h2 className="font-serif text-xl text-noor-text">{item.name}</h2>
                    <p className="text-sm text-noor-text/70">{item.color}</p>
                    {item.size && <p className="text-sm text-noor-text/70">Talla: {item.size}</p>}
                    <div className="mt-3 flex items-center gap-2 text-sm text-noor-text/60">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-noor-cream text-noor-text transition hover:border-noor-gold disabled:cursor-not-allowed disabled:opacity-60"
                        aria-label="Reducir cantidad"
                      >
                        −
                      </button>
                      <span className="min-w-[2ch] text-center font-medium text-noor-text">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-noor-cream text-noor-text transition hover:border-noor-gold"
                        aria-label="Aumentar cantidad"
                      >
                        +
                      </button>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="ml-3 text-xs uppercase tracking-[0.3em] text-noor-text/60 transition hover:text-noor-gold"
                      >
                        Eliminar
                      </button>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-semibold text-noor-text">€{(item.price * item.quantity).toFixed(2)}</p>
                    {item.compareAtPrice && (
                      <p className="text-xs text-noor-text/50 line-through">€{item.compareAtPrice.toFixed(2)}</p>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
          <div className="rounded-3xl border border-dashed border-noor-cream bg-noor-cream/40 p-6 text-sm text-noor-text/70">
            <p>
              <strong className="text-noor-text">¿Necesitas ayuda?</strong> Escríbenos a <a href="mailto:noorveil@hotmail.com" className="underline">noorveil@hotmail.com</a> o habla con nuestro equipo en Instagram.
            </p>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-noor-text transition hover:text-noor-gold"
          >
            Seguir descubriendo →
          </Link>
          {items.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="text-xs uppercase tracking-[0.35em] text-noor-text/60 transition hover:text-noor-gold"
            >
              Vaciar carrito
            </button>
          )}
        </div>
        <div className="space-y-6 rounded-3xl border border-noor-cream bg-white/80 p-6 shadow-sm backdrop-blur">
          <h2 className="font-serif text-2xl text-noor-text">Resumen</h2>
          <div className="space-y-3 text-sm text-noor-text/70">
            <div className="flex items-center justify-between">
              <span>Subtotal</span>
              <span>€{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Envío</span>
              <span>{shipping === 0 ? "Gratis" : `€${shipping.toFixed(2)}`}</span>
            </div>
            <div className="flex items-center justify-between font-semibold text-noor-text">
              <span>Total</span>
              <span>€{total.toFixed(2)}</span>
            </div>
          </div>
          <Link href="/checkout" className={cn(buttonVariants({ size: "lg" }), "block w-full text-center")}>Ir a checkout</Link>
          <p className="text-xs uppercase tracking-[0.3em] text-noor-text/50">
            Pagos seguros con Stripe, PayPal y Bizum (próximamente).
          </p>
        </div>
      </div>
    </div>
  )
}

export default CartPage
