import type { Metadata } from "next"

import Breadcrumbs from "@/components/shared/Breadcrumbs"

export const metadata: Metadata = {
  title: "Devoluciones | Noor Veil",
  description: "Política de devoluciones y cambios de Noor Veil. 30 días de garantía de satisfacción.",
}

const ReturnsPage = () => {
  const breadcrumbs = [
    { label: "Inicio", href: "/" },
    { label: "Devoluciones" },
  ]

  return (
    <div className="mx-auto max-w-4xl space-y-10 px-6 py-16">
      <Breadcrumbs items={breadcrumbs} />
      <div className="space-y-3">
        <p className="text-xs uppercase tracking-[0.35em] text-noor-text/60">Política de devoluciones</p>
        <h1 className="font-serif text-4xl text-noor-text">Devoluciones y cambios</h1>
      </div>
      <div className="space-y-8 rounded-3xl border border-noor-cream bg-white/80 p-8 shadow-sm">
        <section className="space-y-3">
          <h2 className="font-serif text-2xl text-noor-text">Garantía de satisfacción 30 días</h2>
          <p className="text-sm text-noor-text/70">
            Si no estás completamente satisfecha con tu compra, puedes devolver o cambiar tus piezas en un plazo de 30 días
            desde la recepción del pedido. Los artículos deben estar sin usar, con etiquetas originales y en su embalaje.
          </p>
        </section>
        <section className="space-y-3">
          <h2 className="font-serif text-2xl text-noor-text">Cómo solicitar una devolución</h2>
          <ol className="list-decimal space-y-2 pl-5 text-sm text-noor-text/70">
            <li>Accede a tu cuenta y selecciona el pedido que deseas devolver</li>
            <li>Indica los artículos y el motivo de la devolución</li>
            <li>Recibirás una etiqueta de devolución por email</li>
            <li>Empaqueta los artículos en su embalaje original</li>
            <li>Deposita el paquete en cualquier punto de recogida</li>
          </ol>
        </section>
        <section className="space-y-3">
          <h2 className="font-serif text-2xl text-noor-text">Reembolsos</h2>
          <p className="text-sm text-noor-text/70">
            Una vez recibamos y verifiquemos tu devolución, procesaremos el reembolso en un plazo de 5-7 días laborables. El
            importe se abonará al método de pago original.
          </p>
        </section>
        <section className="space-y-3">
          <h2 className="font-serif text-2xl text-noor-text">Cambios</h2>
          <p className="text-sm text-noor-text/70">
            Si deseas cambiar una talla o color, puedes solicitarlo desde tu cuenta. Procesaremos el envío del nuevo artículo
            de forma prioritaria sin coste adicional.
          </p>
        </section>
        <section className="space-y-3">
          <h2 className="font-serif text-2xl text-noor-text">¿Necesitas ayuda?</h2>
          <p className="text-sm text-noor-text/70">
            Escríbenos a <a href="mailto:noorveil@hotmail.com" className="underline">noorveil@hotmail.com</a> o contáctanos por
            Instagram. Nuestro equipo te ayudará con cualquier duda sobre devoluciones o cambios.
          </p>
        </section>
      </div>
    </div>
  )
}

export default ReturnsPage
