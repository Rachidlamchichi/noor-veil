import type { Metadata } from "next"
import Link from "next/link"

import Breadcrumbs from "@/components/shared/Breadcrumbs"

export const metadata: Metadata = {
  title: "Noor Veil Plus | Programa de fidelidad",
  description: "Únete a Noor Veil Plus y disfruta de envío gratuito, acceso anticipado y eventos exclusivos.",
}

const benefits = [
  {
    title: "Envío gratuito siempre",
    description: "Todos tus pedidos sin coste de envío, sin mínimo de compra.",
    icon: "📦",
  },
  {
    title: "Acceso anticipado",
    description: "Descubre y compra nuevos lanzamientos 48h antes que nadie.",
    icon: "⭐",
  },
  {
    title: "Eventos exclusivos",
    description: "Invitaciones a talleres de drapeado, encuentros de comunidad y sesiones de estilismo.",
    icon: "🎉",
  },
  {
    title: "Descuentos especiales",
    description: "Ofertas exclusivas durante Ramadán, Eid y fechas especiales.",
    icon: "💝",
  },
  {
    title: "Asesoría personalizada",
    description: "Consultas de estilismo 1:1 con nuestro equipo sin coste adicional.",
    icon: "💬",
  },
  {
    title: "Regalos sorpresa",
    description: "Muestras de nuevos productos y detalles especiales en tus pedidos.",
    icon: "🎁",
  },
]

const tiers = [
  {
    name: "Noor Veil Plus",
    price: "Gratuito",
    description: "Únete con tu primera compra",
    features: ["Envío gratuito en pedidos +70€", "Newsletter mensual", "Acceso a eventos públicos"],
  },
  {
    name: "Noor Veil Premium",
    price: "29€/año",
    description: "Para clientas frecuentes",
    features: [
      "Todos los beneficios Plus",
      "Envío gratuito sin mínimo",
      "Acceso anticipado 48h",
      "10% descuento en colecciones especiales",
      "Eventos exclusivos",
    ],
    highlighted: true,
  },
  {
    name: "Noor Veil VIP",
    price: "Por invitación",
    description: "Experiencia premium completa",
    features: [
      "Todos los beneficios Premium",
      "Asesoría de estilismo ilimitada",
      "Piezas personalizadas",
      "Acceso a colecciones limitadas",
      "Eventos VIP privados",
    ],
  },
]

const LoyaltyPage = () => {
  const breadcrumbs = [
    { label: "Inicio", href: "/" },
    { label: "Noor Veil Plus" },
  ]

  return (
    <div className="space-y-16 px-6 py-16">
      <Breadcrumbs items={breadcrumbs} />
      <section className="mx-auto max-w-4xl space-y-6 text-center">
        <p className="text-xs uppercase tracking-[0.35em] text-noor-text/60">Programa de fidelidad</p>
        <h1 className="font-serif text-4xl text-noor-text">Noor Veil Plus</h1>
        <p className="mx-auto max-w-2xl text-sm text-noor-text/70">
          Únete a nuestra comunidad de clientas VIP y disfruta de beneficios exclusivos, eventos especiales y una
          experiencia de compra premium.
        </p>
      </section>
      <section className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
        {benefits.map((benefit) => (
          <div key={benefit.title} className="rounded-3xl border border-noor-cream bg-white/80 p-6 shadow-sm">
            <div className="text-3xl">{benefit.icon}</div>
            <h2 className="mt-3 font-serif text-xl text-noor-text">{benefit.title}</h2>
            <p className="mt-2 text-sm text-noor-text/70">{benefit.description}</p>
          </div>
        ))}
      </section>
      <section className="mx-auto max-w-6xl space-y-8">
        <div className="text-center">
          <h2 className="font-serif text-3xl text-noor-text">Elige tu nivel</h2>
          <p className="mt-2 text-sm text-noor-text/70">Selecciona el plan que mejor se adapte a ti</p>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`rounded-3xl border p-8 shadow-sm ${
                tier.highlighted
                  ? "border-noor-gold bg-noor-gold/10"
                  : "border-noor-cream bg-white/80"
              }`}
            >
              <h3 className="font-serif text-2xl text-noor-text">{tier.name}</h3>
              <p className="mt-1 text-sm text-noor-text/70">{tier.description}</p>
              <p className="mt-4 font-serif text-3xl text-noor-text">{tier.price}</p>
              <ul className="mt-6 space-y-3 text-sm text-noor-text/70">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <span className="text-noor-gold">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                href="/account"
                className={`mt-6 block rounded-full px-6 py-3 text-center text-xs uppercase tracking-[0.3em] transition ${
                  tier.highlighted
                    ? "bg-noor-gold text-noor-text hover:bg-noor-taupe/90"
                    : "border border-noor-cream text-noor-text hover:border-noor-gold"
                }`}
              >
                {tier.price === "Por invitación" ? "Más información" : "Unirme ahora"}
              </Link>
            </div>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-4xl rounded-3xl border border-noor-cream bg-noor-cream/40 p-10 text-center shadow-sm">
        <h2 className="font-serif text-3xl text-noor-text">¿Tienes dudas?</h2>
        <p className="mt-3 text-sm text-noor-text/70">
          Escríbenos a{" "}
          <a href="mailto:noorveil@hotmail.com" className="underline">
            noorveil@hotmail.com
          </a>{" "}
          y te ayudaremos a elegir el plan perfecto para ti.
        </p>
      </section>
    </div>
  )
}

export default LoyaltyPage
