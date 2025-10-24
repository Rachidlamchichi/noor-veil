"use client"

import { useEffect } from "react"
import Link from "next/link"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-6 py-24 text-center">
      <div className="space-y-6">
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.35em] text-noor-text/60">Error</p>
          <h1 className="font-serif text-4xl text-noor-text">Algo salió mal</h1>
          <p className="text-sm text-noor-text/70">
            Lo sentimos, ha ocurrido un error inesperado. Nuestro equipo ha sido notificado.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            onClick={reset}
            className="inline-flex h-12 items-center justify-center rounded-full bg-noor-gold px-8 text-xs uppercase tracking-[0.4em] text-noor-text transition hover:bg-noor-taupe/90"
          >
            Intentar de nuevo
          </button>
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
