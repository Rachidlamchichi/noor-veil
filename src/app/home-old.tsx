import type { Metadata } from "next"
import dynamic from "next/dynamic"

import HeroSection from "@/components/home/HeroSection"
import FeaturedCollection from "@/components/home/FeaturedCollection"
import AuthButton from "@/components/AuthButton"
import { createClient } from "@/utils/supabase/server"

// Lazy load non-critical sections
const CategoryShowcase = dynamic(() => import("@/components/home/CategoryShowcase"))
const ValuesSection = dynamic(() => import("@/components/home/ValuesSection"))
const InspirationTeaser = dynamic(() => import("@/components/home/InspirationTeaser"))
const InstagramFeed = dynamic(() => import("@/components/home/InstagramFeed"))

export const metadata: Metadata = {
  title: "Noor Veil | Hijabs y Kaftans Premium para Mujeres Musulmanas Modernas",
  description:
    "Descubre nuestra colección de hijabs de seda, jersey y deporte, kaftans elegantes y accesorios premium. Moda modesta consciente con envío 24-48h.",
  openGraph: {
    title: "Noor Veil | Moda Modesta Premium",
    description: "Hijabs, kaftans y accesorios para mujeres musulmanas modernas. Calidad premium, diseño contemporáneo.",
    type: "website",
    locale: "es_ES",
    siteName: "Noor Veil",
  },
  twitter: {
    card: "summary_large_image",
    title: "Noor Veil | Moda Modesta Premium",
    description: "Hijabs, kaftans y accesorios para mujeres musulmanas modernas.",
  },
}

const MarketingHomePage = async () => {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  return (
    <>
      <HeroSection />
      
      {/* Sección de bienvenida con autenticación */}
      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="rounded-3xl border border-noor-cream bg-gradient-to-br from-noor-cream/30 to-white p-8 text-center shadow-sm">
          {user ? (
            <div className="space-y-4">
              <h2 className="font-serif text-3xl text-noor-text">
                ¡Bienvenida de nuevo, {user.email?.split('@')[0]}!
              </h2>
              <p className="text-noor-text/70">
                Nos alegra verte de nuevo. Explora nuestras nuevas colecciones o visita tu perfil.
              </p>
              <div className="flex justify-center gap-4">
                <a
                  href="/shop"
                  className="rounded-full bg-noor-gold px-6 py-3 text-sm font-medium text-noor-text transition hover:bg-noor-gold/90"
                >
                  Ver colecciones
                </a>
                <a
                  href="/perfil"
                  className="rounded-full border border-noor-gold px-6 py-3 text-sm font-medium text-noor-text transition hover:bg-noor-gold/10"
                >
                  Mi perfil
                </a>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <h2 className="font-serif text-3xl text-noor-text">
                Únete a la comunidad Noor Veil
              </h2>
              <p className="text-noor-text/70">
                Inicia sesión para acceder a ofertas exclusivas, guardar tus favoritos y mucho más
              </p>
              <div className="flex justify-center">
                <AuthButton />
              </div>
            </div>
          )}
        </div>
      </section>

      <FeaturedCollection />
      <CategoryShowcase />
      <ValuesSection />
      <InspirationTeaser />
      <InstagramFeed />
    </>
  )
}

export default MarketingHomePage
