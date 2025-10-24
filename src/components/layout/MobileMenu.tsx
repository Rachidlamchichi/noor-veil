"use client"

import Link from "next/link"
import { X } from "lucide-react"

interface LinkItem {
  href: string
  label: string
}

interface MobileMenuProps {
  open: boolean
  onClose: () => void
  activePath: string
  shopLinks: LinkItem[]
}

const MobileMenu = ({ open, onClose, activePath, shopLinks }: MobileMenuProps) => {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm lg:hidden">
      <div className="absolute left-0 top-0 flex h-full w-80 flex-col gap-6 bg-noor-bg p-6 shadow-header">
        <div className="flex items-center justify-between">
          <span className="font-serif text-xl text-noor-text">Noor Veil</span>
          <button aria-label="Cerrar menú" onClick={onClose}>
            <X className="h-6 w-6 text-noor-text" />
          </button>
        </div>
        <nav className="flex flex-col gap-4 text-sm uppercase tracking-[0.3em] text-noor-text/80">
          <div>
            <span className="block text-noor-text">Shop</span>
            <div className="mt-2 flex flex-col gap-2">
              {shopLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={`rounded-md px-2 py-2 text-xs capitalize tracking-wide transition-colors ${
                    activePath === item.href
                      ? "bg-noor-cream text-noor-text"
                      : "hover:bg-noor-cream hover:text-noor-text"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
          <Link
            href="/inspiration"
            className={activePath === "/inspiration" ? "text-noor-gold" : "hover:text-noor-text"}
            onClick={onClose}
          >
            Inspiration
          </Link>
          <Link
            href="/about"
            className={activePath === "/about" ? "text-noor-gold" : "hover:text-noor-text"}
            onClick={onClose}
          >
            About
          </Link>
        </nav>
        <div className="mt-auto space-y-2 text-xs text-noor-text/60">
          <p>Diseñado con respeto y amor para la comunidad musulmana.</p>
          <div className="flex gap-3 text-noor-text">
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a href="https://pinterest.com" target="_blank" rel="noreferrer">
              Pinterest
            </a>
            <a href="https://tiktok.com" target="_blank" rel="noreferrer">
              TikTok
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MobileMenu
