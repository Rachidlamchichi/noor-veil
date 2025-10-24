import Link from "next/link"

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-6 py-24 text-center">
      <div className="space-y-6">
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.35em] text-noor-text/60">Error 404</p>
          <h1 className="font-serif text-6xl text-noor-text">Página no encontrada</h1>
          <p className="text-sm text-noor-text/70">
            La página que buscas no existe o ha sido movida. Explora nuestra colección o vuelve al inicio.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/shop"
            className="inline-flex h-12 items-center justify-center rounded-full bg-noor-gold px-8 text-xs uppercase tracking-[0.4em] text-noor-text transition hover:bg-noor-taupe/90"
          >
            Ver colección
          </Link>
          <Link
            href="/"
            className="inline-flex h-12 items-center justify-center rounded-full border border-noor-cream px-8 text-xs uppercase tracking-[0.4em] text-noor-text transition hover:border-noor-gold hover:text-noor-gold"
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    </div>
  )
}
