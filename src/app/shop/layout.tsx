import type { ReactNode } from "react"

import Navigation from "@/components/layout/Navigation"

const shopLinks = [
  { href: "/shop/hijabs", label: "Hijabs" },
  { href: "/shop/kaftans", label: "Kaftans" },
  { href: "/shop/accessories", label: "Accesorios" },
  { href: "/shop/sale", label: "Sale" },
]

const ShopLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-16">
      <div className="hidden items-center justify-between border-b border-noor-cream pb-8 lg:flex">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-noor-text/60">Shop Noor Veil</p>
          <h1 className="mt-3 font-serif text-4xl text-noor-text">Compra por categoría</h1>
        </div>
        <Navigation activePath="/shop" shopLinks={shopLinks} />
      </div>
      <div className="pt-6 lg:pt-10">{children}</div>
    </div>
  )
}

export default ShopLayout
