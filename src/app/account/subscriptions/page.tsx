import type { Metadata } from "next"
import Link from "next/link"

import Breadcrumbs from "@/components/shared/Breadcrumbs"

export const metadata: Metadata = {
  title: "Suscripciones | Noor Veil",
  description: "Gestiona tus suscripciones y membresías de Noor Veil.",
}

const subscriptions = [
  {
    name: "Noor Veil Plus",
    status: "Activa",
    renewalDate: "15 de enero de 2025",
    price: "Gratuito",
    benefits: ["Envío gratuito en pedidos +70€", "Newsletter mensual", "Acceso a eventos públicos"],
  },
]

const SubscriptionsPage = () => {
  const breadcrumbs = [
    { label: "Inicio", href: "/" },
    { label: "Mi cuenta", href: "/account" },
    { label: "Suscripciones" },
  ]

  return (
    <div className="mx-auto max-w-4xl space-y-10 px-6 py-16">
      <Breadcrumbs items={breadcrumbs} />
      <div className="space-y-3">
        <p className="text-xs uppercase tracking-[0.35em] text-noor-text/60">Suscripciones</p>
        <h1 className="font-serif text-4xl text-noor-text">Tus membresías</h1>
        <p className="text-sm text-noor-text/70">
          Gestiona tus suscripciones activas y descubre nuevos beneficios exclusivos.
        </p>
      </div>
      <div className="space-y-6">
        {subscriptions.map((sub) => (
          <div key={sub.name} className="rounded-3xl border border-noor-cream bg-white/80 p-8 shadow-sm">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="font-serif text-2xl text-noor-text">{sub.name}</h2>
                <p className="mt-1 text-sm text-noor-text/70">
                  Estado: <span className="font-medium text-noor-gold">{sub.status}</span>
                </p>
                <p className="text-sm text-noor-text/70">Renovación: {sub.renewalDate}</p>
              </div>
              <div className="text-right">
                <p className="font-serif text-2xl text-noor-text">{sub.price}</p>
              </div>
            </div>
            <div className="mt-6 space-y-2">
              <h3 className="text-xs uppercase tracking-[0.3em] text-noor-text/80">Beneficios incluidos</h3>
              <ul className="space-y-1 text-sm text-noor-text/70">
                {sub.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2">
                    <span className="text-noor-gold">✓</span>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-6 flex gap-3">
              <Link
                href="/loyalty"
                className="rounded-full border border-noor-cream px-6 py-3 text-xs uppercase tracking-[0.3em] text-noor-text transition hover:border-noor-gold"
              >
                Mejorar plan
              </Link>
            </div>
          </div>
        ))}
      </div>
      <div className="rounded-3xl border border-noor-cream bg-noor-cream/40 p-8 text-center">
        <h2 className="font-serif text-2xl text-noor-text">¿Quieres más beneficios?</h2>
        <p className="mt-2 text-sm text-noor-text/70">
          Descubre Noor Veil Premium y VIP con envío gratuito sin mínimo, acceso anticipado y eventos exclusivos.
        </p>
        <Link
          href="/loyalty"
          className="mt-4 inline-flex rounded-full bg-noor-gold px-6 py-3 text-xs uppercase tracking-[0.3em] text-noor-text transition hover:bg-noor-taupe/90"
        >
          Ver planes
        </Link>
      </div>
    </div>
  )
}

export default SubscriptionsPage
