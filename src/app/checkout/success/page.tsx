import Link from "next/link"

const CheckoutSuccessPage = () => {
  return (
    <div className="mx-auto max-w-3xl space-y-10 px-6 py-24 text-center">
      <div className="space-y-3">
        <p className="text-xs uppercase tracking-[0.35em] text-noor-text/60">Pedido confirmado</p>
        <h1 className="font-serif text-4xl text-noor-text">Gracias por confiar en Noor Veil</h1>
        <p className="text-sm text-noor-text/70">
          Te enviaremos un email con el detalle de tu compra y el tracking cuando el pedido salga de nuestro atelier. Si
          necesitas modificar algo, responde al correo o escríbenos por Instagram.
        </p>
      </div>
      <div className="rounded-3xl border border-noor-cream bg-white/80 p-10 shadow-sm backdrop-blur">
        <p className="text-sm text-noor-text/70">
          Mientras preparamos tus piezas, explora inspiración para tus próximos looks modest wear o descubre los últimos
          lanzamientos en nuestra tienda.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/inspiration"
            className="inline-flex h-12 items-center justify-center rounded-full bg-noor-gold px-8 text-xs uppercase tracking-[0.4em] text-noor-text transition hover:bg-noor-taupe/90"
          >
            Ver inspiración
          </Link>
          <Link
            href="/shop"
            className="inline-flex h-12 items-center justify-center rounded-full border border-noor-cream px-8 text-xs uppercase tracking-[0.4em] text-noor-text transition hover:border-noor-gold hover:text-noor-gold"
          >
            Seguir comprando
          </Link>
        </div>
      </div>
    </div>
  )
}

export default CheckoutSuccessPage
