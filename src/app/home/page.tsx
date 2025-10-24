import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Sparkles, Heart, Users, TrendingUp } from "lucide-react"

export const metadata: Metadata = {
  title: "Home | Noor Veil - Modest Fashion Premium",
  description: "Descubre las últimas colecciones de hijabs, kaftans y modest wear. Elegancia que honra tu esencia.",
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-noor-bg">
      {/* Hero Section - Video/Image Background */}
      <section className="relative h-[90vh] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=1920"
          alt="Noor Veil Hero"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-noor-bg"></div>
        
        <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-white">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-2 backdrop-blur-sm">
            <Sparkles className="h-4 w-4" />
            <span className="text-sm uppercase tracking-wider">Nueva Colección Otoño 2025</span>
          </div>
          
          <h1 className="font-serif text-6xl leading-tight md:text-8xl">
            Elegancia que<br />honra tu esencia
          </h1>
          
          <p className="mt-6 max-w-2xl text-lg text-white/90 md:text-xl">
            Descubre hijabs de seda premium, kaftans artesanales y modest wear diseñado con inspiración andalusí
          </p>
          
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/collections"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-medium uppercase tracking-wider text-noor-text transition hover:bg-noor-gold"
            >
              Explorar Colecciones
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/lookbook"
              className="inline-flex items-center gap-2 rounded-full border-2 border-white bg-transparent px-8 py-4 text-sm font-medium uppercase tracking-wider text-white backdrop-blur-sm transition hover:bg-white/10"
            >
              Ver Lookbook
            </Link>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="h-12 w-8 rounded-full border-2 border-white/50">
            <div className="mx-auto mt-2 h-2 w-2 rounded-full bg-white/50"></div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-noor-text/60">Nuestras Categorías</p>
            <h2 className="mt-2 font-serif text-4xl text-noor-text md:text-5xl">
              Diseñadas para ti
            </h2>
          </div>
          
          <div className="grid gap-6 md:grid-cols-3">
            {/* Hijabs */}
            <Link href="/shop/hijabs" className="group relative overflow-hidden rounded-3xl">
              <div className="aspect-[3/4] relative">
                <Image
                  src="https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=800"
                  alt="Hijabs Premium"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <h3 className="font-serif text-3xl">Hijabs</h3>
                <p className="mt-2 text-sm text-white/80">Seda, jersey y más</p>
                <div className="mt-4 inline-flex items-center gap-2 text-sm uppercase tracking-wider">
                  Explorar
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>

            {/* Kaftans */}
            <Link href="/shop/kaftans" className="group relative overflow-hidden rounded-3xl">
              <div className="aspect-[3/4] relative">
                <Image
                  src="https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=800"
                  alt="Kaftans Elegantes"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <h3 className="font-serif text-3xl">Kaftans</h3>
                <p className="mt-2 text-sm text-white/80">Elegancia atemporal</p>
                <div className="mt-4 inline-flex items-center gap-2 text-sm uppercase tracking-wider">
                  Explorar
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>

            {/* Accesorios */}
            <Link href="/shop/accessories" className="group relative overflow-hidden rounded-3xl">
              <div className="aspect-[3/4] relative">
                <Image
                  src="https://images.unsplash.com/photo-1591035897819-f4bdf739f446?w=800"
                  alt="Accesorios Premium"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <h3 className="font-serif text-3xl">Accesorios</h3>
                <p className="mt-2 text-sm text-white/80">Detalles que marcan</p>
                <div className="mt-4 inline-flex items-center gap-2 text-sm uppercase tracking-wider">
                  Explorar
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Collection Banner */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-r from-noor-gold/20 to-noor-taupe/20">
          <div className="grid items-center gap-8 p-12 md:grid-cols-2 md:p-16">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-noor-gold/20 px-4 py-2">
                <TrendingUp className="h-4 w-4 text-noor-gold" />
                <span className="text-sm font-medium text-noor-text">Tendencia</span>
              </div>
              
              <h2 className="font-serif text-5xl text-noor-text">
                Colección<br />Luz de Eid
              </h2>
              
              <p className="mt-4 text-lg text-noor-text/70">
                Tejidos nobles, drapeados etéreos y detalles artesanales. Cada pieza cuenta una historia de tradición y modernidad.
              </p>
              
              <Link
                href="/collections/luz-de-eid"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-noor-gold px-8 py-4 text-sm font-medium uppercase tracking-wider text-noor-text transition hover:bg-noor-taupe"
              >
                Descubrir Colección
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            
            <div className="relative aspect-square overflow-hidden rounded-2xl">
              <Image
                src="https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=800"
                alt="Colección Luz de Eid"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-noor-text/60">Por qué Noor Veil</p>
            <h2 className="mt-2 font-serif text-4xl text-noor-text md:text-5xl">
              Nuestros valores
            </h2>
          </div>
          
          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-3xl border border-noor-cream bg-white/80 p-8 text-center shadow-sm">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-noor-gold/20">
                <Heart className="h-8 w-8 text-noor-gold" />
              </div>
              <h3 className="font-serif text-2xl text-noor-text">Diseño Consciente</h3>
              <p className="mt-3 text-sm text-noor-text/70">
                Diseñado por y para la comunidad musulmana, celebrando tu identidad con estilo.
              </p>
            </div>

            <div className="rounded-3xl border border-noor-cream bg-white/80 p-8 text-center shadow-sm">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-noor-gold/20">
                <Sparkles className="h-8 w-8 text-noor-gold" />
              </div>
              <h3 className="font-serif text-2xl text-noor-text">Calidad Premium</h3>
              <p className="mt-3 text-sm text-noor-text/70">
                Tejidos nobles y acabados artesanales que perduran en el tiempo.
              </p>
            </div>

            <div className="rounded-3xl border border-noor-cream bg-white/80 p-8 text-center shadow-sm">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-noor-gold/20">
                <Users className="h-8 w-8 text-noor-gold" />
              </div>
              <h3 className="font-serif text-2xl text-noor-text">Comunidad</h3>
              <p className="mt-3 text-sm text-noor-text/70">
                Más que moda, somos una comunidad que se apoya y celebra junta.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-serif text-5xl text-noor-text md:text-6xl">
            Únete a nuestra comunidad
          </h2>
          <p className="mt-6 text-lg text-noor-text/70">
            Sé la primera en conocer nuevas colecciones, eventos exclusivos y contenido inspirador
          </p>
          
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/community"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-noor-gold px-8 py-4 text-sm font-medium uppercase tracking-wider text-noor-text transition hover:bg-noor-taupe"
            >
              Explorar Comunidad
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/newsletter"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-noor-gold bg-transparent px-8 py-4 text-sm font-medium uppercase tracking-wider text-noor-text transition hover:bg-noor-gold/10"
            >
              Suscribirse al Newsletter
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
