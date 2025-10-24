import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Error de Autenticación | Noor Veil',
  description: 'Hubo un error al iniciar sesión',
}

export default function AuthCodeErrorPage() {
  return (
    <div className="flex min-h-[80vh] items-center justify-center px-6 py-16">
      <div className="w-full max-w-md space-y-6 text-center">
        <div className="text-6xl">⚠️</div>
        
        <div className="space-y-3">
          <h1 className="font-serif text-4xl text-noor-text">Error de Autenticación</h1>
          <p className="text-noor-text/70">
            Hubo un problema al iniciar sesión con Google. Por favor, inténtalo de nuevo.
          </p>
        </div>

        <div className="rounded-3xl border border-noor-cream bg-white/80 p-6 shadow-sm">
          <h2 className="mb-4 font-serif text-xl text-noor-text">Posibles causas:</h2>
          <ul className="space-y-2 text-left text-sm text-noor-text/70">
            <li className="flex items-start gap-2">
              <span className="text-noor-gold">•</span>
              <span>El código de autenticación expiró</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-noor-gold">•</span>
              <span>Cancelaste el proceso de inicio de sesión</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-noor-gold">•</span>
              <span>Hubo un problema de conexión</span>
            </li>
          </ul>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/login"
            className="rounded-full bg-noor-gold px-6 py-3 text-sm font-medium text-noor-text transition hover:bg-noor-gold/90"
          >
            Intentar de nuevo
          </Link>
          <Link
            href="/"
            className="rounded-full border border-noor-gold px-6 py-3 text-sm font-medium text-noor-text transition hover:bg-noor-gold/10"
          >
            Volver al inicio
          </Link>
        </div>

        <div className="text-sm text-noor-text/70">
          ¿Necesitas ayuda?{' '}
          <Link href="/contact" className="text-noor-gold hover:underline">
            Contáctanos
          </Link>
        </div>
      </div>
    </div>
  )
}
