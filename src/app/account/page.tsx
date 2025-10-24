import Link from "next/link"
import Image from "next/image"
import { redirect } from "next/navigation"

import Breadcrumbs from "@/components/shared/Breadcrumbs"
import { cn } from "@/lib/utils"
import { createClient } from "@/utils/supabase/server"

// Los pedidos se cargarán desde la base de datos
const orders: any[] = []

const AccountPage = async () => {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const breadcrumbs = [
    { label: "Inicio", href: "/" },
    { label: "Mi cuenta" },
  ]

  const userName = user.user_metadata?.full_name || user.email?.split('@')[0] || 'Usuario'
  const userEmail = user.email || ''
  const userPhone = user.user_metadata?.phone || 'No especificado'
  const userAddress = user.user_metadata?.address || 'No especificada'
  const userCity = user.user_metadata?.city || ''
  const memberSince = new Date(user.created_at).toLocaleDateString('es-ES', { year: 'numeric', month: 'long' })

  return (
    <div className="space-y-16 px-6 py-16">
      <Breadcrumbs items={breadcrumbs} />
      <section className="mx-auto max-w-6xl rounded-3xl border border-noor-cream bg-white/80 p-10 shadow-sm backdrop-blur">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-5">
            <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-noor-cream bg-gradient-to-br from-noor-gold to-noor-taupe text-3xl font-bold text-white">
              {userName.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-noor-text/60">Mi perfil</p>
              <h1 className="font-serif text-3xl text-noor-text">{userName}</h1>
              <p className="text-sm text-noor-text/70">Miembro desde {memberSince}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 text-xs uppercase tracking-[0.3em] text-noor-text/60">
            <Link href="/account/preferences" className="rounded-full border border-noor-cream px-6 py-3 transition hover:border-noor-gold hover:text-noor-gold">
              Preferencias
            </Link>
            <Link href="/account/subscriptions" className="rounded-full border border-noor-cream px-6 py-3 transition hover:border-noor-gold hover:text-noor-gold">
              Suscripciones
            </Link>
            <Link href="/account/logout" className="rounded-full bg-noor-gold px-6 py-3 text-noor-text transition hover:bg-noor-taupe/90">
              Cerrar sesión
            </Link>
          </div>
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-noor-text/60">Historial de pedidos</p>
              <h2 className="font-serif text-2xl text-noor-text">Últimos movimientos</h2>
            </div>
            <Link
              href="/account/orders"
              className="text-xs uppercase tracking-[0.3em] text-noor-text transition hover:text-noor-gold"
            >
              Ver todo →
            </Link>
          </div>
          <div className="space-y-6">
            {orders.length === 0 ? (
              <div className="rounded-3xl border border-noor-cream bg-white/80 p-12 text-center shadow-sm">
                <div className="mx-auto max-w-md space-y-4">
                  <div className="text-6xl">📦</div>
                  <h3 className="font-serif text-2xl text-noor-text">Aún no tienes pedidos</h3>
                  <p className="text-sm text-noor-text/70">
                    Cuando realices tu primera compra, tus pedidos aparecerán aquí
                  </p>
                  <Link
                    href="/shop"
                    className="inline-flex items-center justify-center rounded-full bg-noor-gold px-8 py-3 text-xs uppercase tracking-[0.3em] text-noor-text transition hover:bg-noor-taupe/90"
                  >
                    Explorar colección
                  </Link>
                </div>
              </div>
            ) : (
              orders.map((order) => (
                <article key={order.id} className="space-y-4 rounded-3xl border border-noor-cream bg-white/80 p-6 shadow-sm">
                  <header className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.3em] text-noor-text/60">
                    <span className="font-semibold text-noor-text">#{order.id}</span>
                    <span>{order.date}</span>
                    <span className="rounded-full bg-noor-cream/80 px-3 py-1 text-xs uppercase tracking-[0.3em] text-noor-text">{order.status}</span>
                    <span className="text-noor-text">€{order.total.toFixed(2)}</span>
                  </header>
                  <div className="flex gap-3">
                    {order.items.map((item: any) => (
                      <div key={item.name} className="relative h-24 w-24 overflow-hidden rounded-2xl border border-noor-cream">
                        <Image src={item.image} alt={item.name} fill className="object-cover" />
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 text-xs uppercase tracking-[0.3em] text-noor-text/60">
                    <Link href={`/account/orders/${order.id}`} className="transition hover:text-noor-gold">
                      Ver detalles →
                    </Link>
                    <Link href="/support" className="transition hover:text-noor-gold">
                      Necesito ayuda con este pedido
                    </Link>
                  </div>
                </article>
              ))
            )}
          </div>
        </div>
        <aside className="space-y-8">
          <div className="rounded-3xl border border-noor-cream bg-white/80 p-6 shadow-sm">
            <h2 className="font-serif text-2xl text-noor-text">Información de contacto</h2>
            <div className="mt-4 space-y-4 text-sm text-noor-text/70">
              <div className="rounded-2xl border border-noor-cream p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-noor-text/60">Email</p>
                <p className="mt-2 font-semibold text-noor-text">{userEmail}</p>
              </div>
              
              <div className="rounded-2xl border border-noor-cream p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-noor-text/60">Teléfono</p>
                <p className="mt-2 font-semibold text-noor-text">{userPhone}</p>
              </div>
              
              {userAddress && (
                <div className="rounded-2xl border border-noor-cream p-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-noor-text/60">Dirección</p>
                  <p className="mt-2 font-semibold text-noor-text">{userAddress}</p>
                  {userCity && <p className="text-noor-text/70">{userCity}</p>}
                </div>
              )}
              
              <div className="mt-3 flex gap-3 text-xs uppercase tracking-[0.3em] text-noor-text/60">
                <Link href="/perfil" className="transition hover:text-noor-gold">
                  Editar perfil
                </Link>
              </div>
            </div>
          </div>
          <div className="rounded-3xl border border-noor-cream bg-noor-cream/40 p-6 text-sm text-noor-text/70">
            <h3 className="font-serif text-xl text-noor-text">Beneficios Noor Veil Plus</h3>
            <ul className="mt-3 space-y-2">
              <li>Envío gratuito a partir de 70€</li>
              <li>Acceso anticipado a lanzamientos Eid</li>
              <li>Eventos privados de estilismo y comunidad</li>
            </ul>
            <Link
              href="/loyalty"
              className={cn(
                "inline-flex items-center justify-center rounded-full border border-noor-cream px-6 py-3 text-xs uppercase tracking-[0.3em] text-noor-text transition hover:border-noor-gold hover:text-noor-gold",
                "mt-4"
              )}
            >
              Ver programa completo
            </Link>
          </div>
          <div className="rounded-3xl border border-noor-cream bg-white/80 p-6 shadow-sm">
            <h3 className="font-serif text-xl text-noor-text">Preferencias de comunicación</h3>
            <p className="mt-2 text-sm text-noor-text/70">
              Gestiona newsletters, avisos de reposición y recordatorios de eventos Noor Veil.
            </p>
            <Link
              href="/account/preferences"
              className="mt-4 inline-flex items-center justify-center rounded-full bg-noor-gold px-6 py-3 text-xs uppercase tracking-[0.3em] text-noor-text transition hover:bg-noor-taupe/90"
            >
              Actualizar preferencias
            </Link>
          </div>
        </aside>
      </section>
    </div>
  )
}

export default AccountPage
