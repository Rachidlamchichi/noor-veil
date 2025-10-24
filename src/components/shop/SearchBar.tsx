"use client"

import { useState, useEffect, useRef } from "react"
import { Search, X } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { products } from "@/lib/products"
import type { Product } from "@/types/product"

export default function SearchBar() {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<Product[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const searchRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (query.length < 2) {
      setResults([])
      setIsOpen(false)
      return
    }

    const searchQuery = query.toLowerCase()
    const filtered = products.filter(
      (product) =>
        product.name.toLowerCase().includes(searchQuery) ||
        product.description.toLowerCase().includes(searchQuery) ||
        product.category.toLowerCase().includes(searchQuery) ||
        product.material.toLowerCase().includes(searchQuery)
    )

    setResults(filtered.slice(0, 6))
    setIsOpen(true)
  }, [query])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const handleClear = () => {
    setQuery("")
    setResults([])
    setIsOpen(false)
  }

  return (
    <div ref={searchRef} className="relative w-full max-w-md">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-noor-text/40" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar productos..."
          className="h-11 w-full rounded-full border border-noor-cream bg-white/80 pl-11 pr-10 text-sm text-noor-text placeholder:text-noor-text/40 focus:border-noor-gold focus:outline-none focus:ring-1 focus:ring-noor-gold"
        />
        {query && (
          <button
            onClick={handleClear}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-noor-text/40 hover:text-noor-text"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {isOpen && results.length > 0 && (
        <div className="absolute top-full z-50 mt-2 w-full rounded-2xl border border-noor-cream bg-white shadow-lg">
          <div className="p-2">
            {results.map((product) => (
              <Link
                key={product.id}
                href={`/shop/product/${product.slug}`}
                onClick={() => setIsOpen(false)}
                className="flex items-center gap-3 rounded-xl p-3 transition hover:bg-noor-cream/40"
              >
                <div className="relative h-12 w-12 flex-shrink-0 overflow-hidden rounded-lg">
                  <Image src={product.images[0]} alt={product.name} fill className="object-cover" />
                </div>
                <div className="flex-1 overflow-hidden">
                  <p className="truncate text-sm font-medium text-noor-text">{product.name}</p>
                  <p className="text-xs text-noor-text/60">{product.category}</p>
                </div>
                <p className="text-sm font-medium text-noor-text">€{product.price.toFixed(2)}</p>
              </Link>
            ))}
          </div>
          {results.length === 6 && (
            <div className="border-t border-noor-cream p-3 text-center">
              <Link
                href={`/shop?q=${encodeURIComponent(query)}`}
                onClick={() => setIsOpen(false)}
                className="text-xs uppercase tracking-[0.3em] text-noor-text/60 transition hover:text-noor-gold"
              >
                Ver todos los resultados →
              </Link>
            </div>
          )}
        </div>
      )}

      {isOpen && query.length >= 2 && results.length === 0 && (
        <div className="absolute top-full z-50 mt-2 w-full rounded-2xl border border-noor-cream bg-white p-6 text-center shadow-lg">
          <p className="text-sm text-noor-text/70">No se encontraron productos para "{query}"</p>
        </div>
      )}
    </div>
  )
}
