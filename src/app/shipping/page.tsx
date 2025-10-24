import type { Metadata } from "next"

import Breadcrumbs from "@/components/shared/Breadcrumbs"

export const metadata: Metadata = {
  title: "Envíos | Noor Veil",
  description: "Información sobre envíos, plazos de entrega y packaging sostenible de Noor Veil.",
}

const ShippingPage = () => {
  const breadcrumbs = [
    { label: "Inicio", href: "/" },
    { label: "Envíos" },
  ]

  return (
    <div className="mx-auto max-w-4xl space-y-10 px-6 py-16">
      <Breadcrumbs items={breadcrumbs} />
      <div className="space-y-3">
        <p className="text-xs uppercase tracking-[0.35em] text-noor-text/60">Información de envío</p>
        <h1 className="font-serif text-4xl text-noor-text">Envíos y entregas</h1>
      </div>
      <div className="space-y-8 rounded-3xl border border-noor-cream bg-white/80 p-8 shadow-sm">
        <section className="space-y-3">
          <h2 className="font-serif text-2xl text-noor-text">Plazos de entrega</h2>
          <p className="text-sm text-noor-text/70">
            <strong>Península:</strong> 24-48h laborables<br />
            <strong>Baleares y Canarias:</strong> 3-5 días laborables<br />
            <strong>Internacional (UE):</strong> 5-7 días laborables
          </p>
        </section>
        <section className="space-y-3">
          <h2 className="font-serif text-2xl text-noor-text">Costes de envío</h2>
          <p className="text-sm text-noor-text/70">
            <strong>Envío estándar:</strong> 4,50€<br />
            <strong>Envío gratuito:</strong> Pedidos superiores a 70€<br />
            <strong>Clientes Noor Veil Plus:</strong> Envío gratuito en todos los pedidos
          </p>
        </section>
        <section className="space-y-3">
          <h2 className="font-serif text-2xl text-noor-text">Packaging sostenible</h2>
          <p className="text-sm text-noor-text/70">
            Todas nuestras piezas se envían en packaging reutilizable y libre de plástico. Utilizamos cajas de cartón
            reciclado y papel de seda compostable. El embalaje está listo para regalo.
          </p>
        </section>
        <section className="space-y-3">
          <h2 className="font-serif text-2xl text-noor-text">Seguimiento</h2>
          <p className="text-sm text-noor-text/70">
            Recibirás un email con el número de seguimiento cuando tu pedido salga de nuestro atelier. Puedes rastrear tu
            envío en tiempo real desde tu cuenta o directamente con la empresa de transporte.
          </p>
        </section>
      </div>
    </div>
  )
}

export default ShippingPage
