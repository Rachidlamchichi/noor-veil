"use client"

import { useWishlistStore } from "@/store/wishlist-store"
import Breadcrumbs from "@/components/shared/Breadcrumbs"
import ProductCard from "@/components/shop/ProductCard"
import Link from "next/link"

const WishlistPage = () => {
  const items = useWishlistStore((state) => state.items)
  const clearWishlist = useWishlistStore((state) => state.clearWishlist)

  const breadcrumbs = [
    { label: "Inicio", href: "/" },
    { label: "Mi cuenta", href: "/account" },
    { label: "Favoritos" },
  ]

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-6 py-16">
      <Breadcrumbs items={breadcrumbs} />
      <div className="flex items-center justify-between">
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.35em] text-noor-text/60">Lista de deseos</p>
          <h1 className="font-serif text-4xl text-noor-text">Mis Favoritos</h1>
          <p className="text-sm text-noor-text/70">
            {items.length === 0 ? "Aún no tienes favoritos" : `${items.length} ${items.length === 1 ? "producto" : "productos"} guardados`}
          </p>
        </div>
        {items.length > 0 && (
          <button
            onClick={clearWishlist}
            className="text-xs uppercase tracking-[0.3em] text-noor-text/60 transition hover:text-noor-text"
          >
            Limpiar todo
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="flex min-h-[40vh] flex-col items-center justify-center space-y-6 text-center">
          <div className="space-y-3">
            <h2 className="font-serif text-2xl text-noor-text">Tu lista de deseos está vacía</h2>
            <p className="text-sm text-noor-text/70">
              Explora nuestra colección y guarda tus piezas favoritas para más tarde
            </p>
          </div>
          <Link
            href="/shop"
            className="inline-flex h-12 items-center justify-center rounded-full bg-noor-gold px-8 text-xs uppercase tracking-[0.4em] text-noor-text transition hover:bg-noor-taupe/90"
          >
            Explorar colección
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  )
}

export default WishlistPage
