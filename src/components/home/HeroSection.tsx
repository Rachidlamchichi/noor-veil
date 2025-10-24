"use client"

import Image from "next/image"
import Link from "next/link"
import Balancer from "react-wrap-balancer"

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-noor-bg">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-24 lg:grid-cols-[1.1fr_0.9fr] lg:py-32">
        <div className="space-y-6">
          <p className="text-xs uppercase tracking-[0.35em] text-noor-text/60">Nueva Colección Ramadán 2025</p>
          <h1 className="font-serif text-4xl leading-tight text-noor-text sm:text-5xl">
            <Balancer>Elegancia que honra tu esencia</Balancer>
          </h1>
          <p className="max-w-xl text-base text-noor-text/70">
            <Balancer>
              Descubre hijabs, kaftans y modest wear diseñados para acompañarte desde las rutinas diarias hasta las celebraciones
              más especiales. Inspiración andalusí, materiales premium y confección consciente.
            </Balancer>
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/shop"
              className="rounded-full bg-noor-gold px-8 py-3 text-center text-xs font-medium uppercase tracking-[0.35em] text-noor-text transition hover:bg-noor-taupe/90"
            >
              Descubre la colección
            </Link>
            <Link
              href="/inspiration"
              className="rounded-full border border-noor-cream px-8 py-3 text-center text-xs font-medium uppercase tracking-[0.35em] text-noor-text transition hover:border-noor-gold hover:text-noor-gold"
            >
              Leer inspiración
            </Link>
          </div>
          <div className="grid gap-4 pt-6 text-sm text-noor-text/70 sm:grid-cols-3">
            <div>
              <p className="font-semibold text-noor-text">Envío 24-48h</p>
              <p>En Península con packaging reutilizable.</p>
            </div>
            <div>
              <p className="font-semibold text-noor-text">Pagos Seguros</p>
              <p>Stripe, PayPal y Bizum próximamente.</p>
            </div>
            <div>
              <p className="font-semibold text-noor-text">Diseño Consciente</p>
              <p>Diseñado por y para la comunidad musulmana.</p>
            </div>
          </div>
        </div>
        <div className="relative flex justify-end">
          <div className="relative h-[520px] w-full max-w-[420px] overflow-hidden rounded-[2.5rem] border border-noor-cream/70 shadow-2xl">
            <Image
              src="https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=1200"
              alt="Mujer con hijab elegante de Noor Veil"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 40vw"
              className="object-cover"
            />
            <div className="absolute inset-x-6 bottom-6 rounded-2xl bg-white/85 p-5 text-sm text-noor-text shadow-lg backdrop-blur">
              <p className="text-xs uppercase tracking-[0.3em] text-noor-text/60">Colección destacada</p>
              <p className="mt-2 font-serif text-xl">Luz de Eid</p>
              <p className="mt-1 text-noor-text/70">Tejidos nobles, drapeados etéreos y detalles artesanales.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute -left-32 top-1/3 hidden h-72 w-72 rounded-full bg-noor-gold/20 blur-3xl lg:block" />
      <div className="absolute -right-32 bottom-12 hidden h-72 w-72 rounded-full bg-noor-taupe/10 blur-3xl lg:block" />
    </section>
  )
}

export default HeroSection
