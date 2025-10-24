import { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'
import AuthButton from '@/components/AuthButton'

export const metadata: Metadata = {
  title: 'Mi Perfil | Noor Veil',
  description: 'Gestiona tu perfil y preferencias en Noor Veil',
}

export default async function PerfilPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <div className="space-y-8">
        {/* Header */}
        <div className="space-y-4 text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-noor-text/60">Mi cuenta</p>
          <h1 className="font-serif text-5xl text-noor-text">Mi Perfil</h1>
          <p className="text-sm text-noor-text/70">
            Gestiona tu información personal y preferencias
          </p>
        </div>

        {/* Información del usuario */}
        <div className="rounded-3xl border border-noor-cream bg-white/80 p-8 shadow-sm">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-noor-gold to-noor-taupe text-3xl font-bold text-white">
                {user.email?.charAt(0).toUpperCase()}
              </div>
              <div>
                <h2 className="font-serif text-2xl text-noor-text">
                  {user.user_metadata?.full_name || user.email?.split('@')[0]}
                </h2>
                <p className="text-sm text-noor-text/70">{user.email}</p>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <h3 className="text-sm font-medium uppercase tracking-[0.3em] text-noor-text">
                  Email
                </h3>
                <p className="text-noor-text/70">{user.email}</p>
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-medium uppercase tracking-[0.3em] text-noor-text">
                  Proveedor
                </h3>
                <p className="text-noor-text/70">
                  {user.app_metadata.provider === 'google' ? 'Google' : user.app_metadata.provider}
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-medium uppercase tracking-[0.3em] text-noor-text">
                  ID de usuario
                </h3>
                <p className="text-xs text-noor-text/70 font-mono">{user.id}</p>
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-medium uppercase tracking-[0.3em] text-noor-text">
                  Cuenta creada
                </h3>
                <p className="text-noor-text/70">
                  {new Date(user.created_at).toLocaleDateString('es-ES', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>
            </div>

            {user.user_metadata && Object.keys(user.user_metadata).length > 0 && (
              <div className="space-y-3 border-t border-noor-cream pt-6">
                <h3 className="text-sm font-medium uppercase tracking-[0.3em] text-noor-text">
                  Información adicional
                </h3>
                <div className="rounded-xl bg-noor-cream/30 p-4">
                  <pre className="text-xs text-noor-text/70 overflow-auto">
                    {JSON.stringify(user.user_metadata, null, 2)}
                  </pre>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Acciones rápidas */}
        <div className="grid gap-4 md:grid-cols-3">
          <a
            href="/account"
            className="rounded-2xl border border-noor-cream bg-white p-6 text-center transition hover:border-noor-gold hover:shadow-md"
          >
            <div className="mb-3 text-3xl">📦</div>
            <h3 className="font-serif text-lg text-noor-text">Mis pedidos</h3>
            <p className="mt-2 text-sm text-noor-text/70">Ver historial de compras</p>
          </a>

          <a
            href="/account/wishlist"
            className="rounded-2xl border border-noor-cream bg-white p-6 text-center transition hover:border-noor-gold hover:shadow-md"
          >
            <div className="mb-3 text-3xl">❤️</div>
            <h3 className="font-serif text-lg text-noor-text">Lista de deseos</h3>
            <p className="mt-2 text-sm text-noor-text/70">Productos guardados</p>
          </a>

          <a
            href="/account/preferences"
            className="rounded-2xl border border-noor-cream bg-white p-6 text-center transition hover:border-noor-gold hover:shadow-md"
          >
            <div className="mb-3 text-3xl">⚙️</div>
            <h3 className="font-serif text-lg text-noor-text">Preferencias</h3>
            <p className="mt-2 text-sm text-noor-text/70">Configuración de cuenta</p>
          </a>
        </div>

        {/* Cerrar sesión */}
        <div className="flex justify-center">
          <AuthButton />
        </div>
      </div>
    </div>
  )
}
