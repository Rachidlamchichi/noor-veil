"use client"

import { useEffect, useState, useMemo } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, Search, ShoppingBag, User, X } from "lucide-react"

import Navigation from "./Navigation"
import MobileMenu from "./MobileMenu"
import SearchBar from "@/components/shop/SearchBar"
import { selectCount, useCartStore } from "@/store/cart-store"

const SHOP_LINKS = [
  { href: "/shop", label: "Colección" },
  { href: "/shop/hijabs", label: "Hijabs" },
  { href: "/shop/kaftans", label: "Kaftans" },
  { href: "/shop/new-in", label: "New In" },
  { href: "/shop/sale", label: "Sale" },
]

const Header = () => {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const itemCount = useCartStore(selectCount)

  // Memoize cart count to prevent unnecessary re-renders
  const cartCount = useMemo(() => itemCount, [itemCount])

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16)
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })

    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileOpen(false)
    setSearchOpen(false)
  }, [pathname])

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [mobileOpen])

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-noor-bg/95 backdrop-blur border-b border-noor-cream/60 shadow-header"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-8">
          <button
            className="lg:hidden"
            aria-label="Abrir menú"
            onClick={() => setMobileOpen(true)}
          >
            <Menu className="h-6 w-6 text-noor-text" />
          </button>
          <Link href="/" className="font-serif text-2xl tracking-widest text-noor-text">
            Noor Veil
          </Link>
        </div>
        <div className="hidden lg:flex">
          <Navigation activePath={pathname} shopLinks={SHOP_LINKS} />
        </div>
        <div className="flex items-center gap-3">
          {/* Search Button */}
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            aria-label={searchOpen ? "Cerrar búsqueda" : "Abrir búsqueda"}
            aria-expanded={searchOpen}
            className="group rounded-full bg-noor-cream/60 p-2 transition-all hover:bg-noor-gold/20 hover:scale-105 active:scale-95"
          >
            {searchOpen ? (
              <X className="h-5 w-5 text-noor-text transition-transform group-hover:rotate-90" />
            ) : (
              <Search className="h-5 w-5 text-noor-text" />
            )}
          </button>

          {/* Cart Button */}
          <Link
            href="/cart"
            aria-label={`Carrito de compras${cartCount > 0 ? ` con ${cartCount} ${cartCount === 1 ? 'artículo' : 'artículos'}` : ' vacío'}`}
            className="group relative rounded-full bg-noor-cream/60 p-2 transition-all hover:bg-noor-gold/20 hover:scale-105 active:scale-95"
          >
            <ShoppingBag className="h-5 w-5 text-noor-text" />
            {cartCount > 0 && (
              <span
                className="absolute -right-1 -top-1 inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-noor-gold px-1 text-xs font-medium text-noor-text shadow-sm animate-in zoom-in-50 duration-200"
                aria-hidden="true"
              >
                {cartCount > 99 ? '99+' : cartCount}
              </span>
            )}
          </Link>

          {/* Account Button */}
          <Link
            href="/account"
            aria-label="Mi cuenta"
            className="group rounded-full bg-noor-cream/60 p-2 transition-all hover:bg-noor-gold/20 hover:scale-105 active:scale-95"
          >
            <User className="h-5 w-5 text-noor-text" />
          </Link>
        </div>
      </div>

      {/* Search Bar Dropdown */}
      {searchOpen && (
        <div className="border-t border-noor-cream/60 bg-noor-bg/95 backdrop-blur px-6 py-4 shadow-lg animate-in slide-in-from-top-2 duration-200">
          <div className="mx-auto max-w-6xl">
            <SearchBar />
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        activePath={pathname}
        shopLinks={SHOP_LINKS}
      />
    </header>
  )
}

export default Header
