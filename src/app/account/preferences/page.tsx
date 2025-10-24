"use client"

import { useState } from "react"
import Link from "next/link"

import Breadcrumbs from "@/components/shared/Breadcrumbs"
import { Button } from "@/components/ui/button"

const PreferencesPage = () => {
  const [emailNotifications, setEmailNotifications] = useState(true)
  const [smsNotifications, setSmsNotifications] = useState(false)
  const [newsletter, setNewsletter] = useState(true)
  const [productUpdates, setProductUpdates] = useState(true)
  const [events, setEvents] = useState(true)
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    // Save preferences logic here
    console.log("Preferences saved:", {
      emailNotifications,
      smsNotifications,
      newsletter,
      productUpdates,
      events,
    })
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const breadcrumbs = [
    { label: "Inicio", href: "/" },
    { label: "Mi cuenta", href: "/account" },
    { label: "Preferencias" },
  ]

  return (
    <div className="mx-auto max-w-4xl space-y-10 px-6 py-16">
      <Breadcrumbs items={breadcrumbs} />
      <div className="space-y-3">
        <p className="text-xs uppercase tracking-[0.35em] text-noor-text/60">Preferencias</p>
        <h1 className="font-serif text-4xl text-noor-text">Gestiona tus preferencias</h1>
        <p className="text-sm text-noor-text/70">
          Personaliza cómo y cuándo quieres recibir comunicaciones de Noor Veil.
        </p>
      </div>
      {saved && (
        <div className="rounded-2xl bg-noor-gold/20 p-4 text-sm text-noor-text">
          ✓ Preferencias guardadas correctamente
        </div>
      )}
      <div className="space-y-6 rounded-3xl border border-noor-cream bg-white/80 p-8 shadow-sm">
        <section className="space-y-4">
          <h2 className="font-serif text-2xl text-noor-text">Notificaciones</h2>
          <label className="flex items-center justify-between">
            <span className="text-sm text-noor-text/70">Notificaciones por email</span>
            <input
              type="checkbox"
              checked={emailNotifications}
              onChange={(e) => setEmailNotifications(e.target.checked)}
              className="h-5 w-5 rounded border-noor-cream text-noor-gold focus:ring-noor-gold"
            />
          </label>
          <label className="flex items-center justify-between">
            <span className="text-sm text-noor-text/70">Notificaciones por SMS</span>
            <input
              type="checkbox"
              checked={smsNotifications}
              onChange={(e) => setSmsNotifications(e.target.checked)}
              className="h-5 w-5 rounded border-noor-cream text-noor-gold focus:ring-noor-gold"
            />
          </label>
        </section>
        <section className="space-y-4 border-t border-noor-cream pt-6">
          <h2 className="font-serif text-2xl text-noor-text">Contenido</h2>
          <label className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-noor-text">Newsletter mensual</p>
              <p className="text-xs text-noor-text/60">Guías de estilismo, historias de comunidad y novedades</p>
            </div>
            <input
              type="checkbox"
              checked={newsletter}
              onChange={(e) => setNewsletter(e.target.checked)}
              className="h-5 w-5 rounded border-noor-cream text-noor-gold focus:ring-noor-gold"
            />
          </label>
          <label className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-noor-text">Actualizaciones de productos</p>
              <p className="text-xs text-noor-text/60">Nuevos lanzamientos y reposiciones de stock</p>
            </div>
            <input
              type="checkbox"
              checked={productUpdates}
              onChange={(e) => setProductUpdates(e.target.checked)}
              className="h-5 w-5 rounded border-noor-cream text-noor-gold focus:ring-noor-gold"
            />
          </label>
          <label className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-noor-text">Eventos y talleres</p>
              <p className="text-xs text-noor-text/60">Invitaciones a encuentros de comunidad y sesiones de estilismo</p>
            </div>
            <input
              type="checkbox"
              checked={events}
              onChange={(e) => setEvents(e.target.checked)}
              className="h-5 w-5 rounded border-noor-cream text-noor-gold focus:ring-noor-gold"
            />
          </label>
        </section>
        <div className="flex gap-3 border-t border-noor-cream pt-6">
          <Button size="lg" onClick={handleSave}>
            Guardar cambios
          </Button>
          <Link
            href="/account"
            className="inline-flex h-12 items-center justify-center rounded-full border border-noor-cream px-6 text-xs uppercase tracking-[0.4em] text-noor-text transition hover:border-noor-gold"
          >
            Cancelar
          </Link>
        </div>
      </div>
    </div>
  )
}

export default PreferencesPage
