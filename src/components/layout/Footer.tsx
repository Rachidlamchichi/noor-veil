import Link from "next/link"
import { Instagram, Send, Heart } from "lucide-react"

import NewsletterSignup from "../shared/NewsletterSignup"

const currentYear = new Date().getFullYear()

const Footer = () => {
  return (
    <footer className="border-t border-noor-cream bg-noor-bg" role="contentinfo">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-5">
        {/* Brand Section */}
        <div className="lg:col-span-2">
          <Link href="/" className="inline-block group">
            <h3 className="font-serif text-2xl text-noor-text transition-colors group-hover:text-noor-gold">
              Noor Veil
            </h3>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-noor-text/70">
            Elegancia que honra tu esencia. Moda modesta para mujeres musulmanas modernas,
            diseñadas con respeto y excelencia.
          </p>
          <div className="mt-6 flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-noor-text/50">
            <Heart className="h-3 w-3 fill-current text-noor-gold" aria-hidden="true" />
            <span>Diseñado con respeto y amor para la comunidad musulmana</span>
          </div>
          
          {/* Contact Info */}
          <div className="mt-6 space-y-2 text-sm text-noor-text/70">
            <p>
              <a href="mailto:noorveil@hotmail.com" className="hover:text-noor-gold transition-colors">
                noorveil@hotmail.com
              </a>
            </p>
            <p>
              <a href="tel:+34642830973" className="hover:text-noor-gold transition-colors">
                +34 642 830 973
              </a>
            </p>
          </div>
        </div>

        {/* Shop Links */}
        <nav aria-label="Enlaces de tienda">
          <h4 className="text-sm font-medium uppercase tracking-[0.3em] text-noor-text">Shop</h4>
          <ul className="mt-4 space-y-2 text-sm text-noor-text/70">
            <li>
              <Link href="/shop/hijabs" className="hover:text-noor-gold transition-colors hover:underline">
                Hijabs
              </Link>
            </li>
            <li>
              <Link href="/shop/kaftans" className="hover:text-noor-gold transition-colors hover:underline">
                Kaftans
              </Link>
            </li>
            <li>
              <Link href="/shop/accessories" className="hover:text-noor-gold transition-colors hover:underline">
                Accesorios
              </Link>
            </li>
            <li>
              <Link href="/shop/new-in" className="hover:text-noor-gold transition-colors hover:underline">
                New In
              </Link>
            </li>
            <li>
              <Link href="/shop/sale" className="hover:text-noor-gold transition-colors hover:underline">
                Sale
              </Link>
            </li>
          </ul>
        </nav>

        {/* About Links */}
        <nav aria-label="Enlaces sobre nosotros">
          <h4 className="text-sm font-medium uppercase tracking-[0.3em] text-noor-text">About</h4>
          <ul className="mt-4 space-y-2 text-sm text-noor-text/70">
            <li>
              <Link href="/about" className="hover:text-noor-gold transition-colors hover:underline">
                Nuestra historia
              </Link>
            </li>
            <li>
              <Link href="/inspiration" className="hover:text-noor-gold transition-colors hover:underline">
                Inspiration
              </Link>
            </li>
            <li>
              <Link href="/values" className="hover:text-noor-gold transition-colors hover:underline">
                Valores
              </Link>
            </li>
            <li>
              <Link href="/loyalty" className="hover:text-noor-gold transition-colors hover:underline">
                Programa de lealtad
              </Link>
            </li>
          </ul>
        </nav>

        {/* Customer Care Links */}
        <nav aria-label="Enlaces de atención al cliente">
          <h4 className="text-sm font-medium uppercase tracking-[0.3em] text-noor-text">Customer Care</h4>
          <ul className="mt-4 space-y-2 text-sm text-noor-text/70">
            <li>
              <Link href="/shipping" className="hover:text-noor-gold transition-colors hover:underline">
                Envíos
              </Link>
            </li>
            <li>
              <Link href="/returns" className="hover:text-noor-gold transition-colors hover:underline">
                Devoluciones
              </Link>
            </li>
            <li>
              <Link href="/faq" className="hover:text-noor-gold transition-colors hover:underline">
                FAQ
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-noor-gold transition-colors hover:underline">
                Contacto
              </Link>
            </li>
          </ul>
        </nav>

        {/* Newsletter & Social */}
        <div className="lg:col-span-2">
          <NewsletterSignup />
          
          <div className="mt-6 space-y-4 text-sm text-noor-text/70">
            {/* Social Links */}
            <div>
              <h4 className="text-xs uppercase tracking-[0.3em] text-noor-text">Síguenos</h4>
              <div className="mt-3 flex items-center gap-4">
                <a
                  href="https://instagram.com/noorveil"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Síguenos en Instagram"
                  className="group flex items-center gap-2 text-noor-text transition-colors hover:text-noor-gold"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                  <span className="text-sm">Instagram</span>
                </a>
                <a
                  href="https://pinterest.com/noorveil"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Síguenos en Pinterest"
                  className="text-sm text-noor-text transition-colors hover:text-noor-gold"
                >
                  Pinterest
                </a>
                <a
                  href="https://tiktok.com/@noorveil"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Síguenos en TikTok"
                  className="flex items-center gap-2 text-noor-text transition-colors hover:text-noor-gold"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span className="text-sm">TikTok</span>
                </a>
              </div>
            </div>

            {/* Language Selector */}
            <div>
              <h4 className="text-xs uppercase tracking-[0.3em] text-noor-text">Idioma</h4>
              <p className="mt-2 text-noor-text">🇪🇸 Español (ES)</p>
              <p className="text-xs text-noor-text/50">Próximamente: 🇬🇧 EN / 🇸🇦 AR</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-noor-cream/60 bg-noor-cream/20">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-6 text-xs text-noor-text/60 sm:flex-row">
          <p>© {currentYear} Noor Veil. Todos los derechos reservados.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-noor-gold transition-colors">
              Privacidad
            </Link>
            <Link href="/terms" className="hover:text-noor-gold transition-colors">
              Términos
            </Link>
            <Link href="/cookies" className="hover:text-noor-gold transition-colors">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
