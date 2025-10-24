"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import Link from "next/link"

import Breadcrumbs from "@/components/shared/Breadcrumbs"
import { Button } from "@/components/ui/button"

const newsletterSchema = z.object({
  email: z.string().email("Email inválido"),
  name: z.string().min(2, "Introduce tu nombre"),
  interests: z.array(z.string()).optional(),
})

type NewsletterFormValues = z.infer<typeof newsletterSchema>

const interests = [
  "Nuevos lanzamientos",
  "Eventos y talleres",
  "Guías de estilismo",
  "Ofertas exclusivas",
  "Historias de comunidad",
]

const NewsletterPage = () => {
  const [submitted, setSubmitted] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<NewsletterFormValues>({
    resolver: zodResolver(newsletterSchema),
  })

  const onSubmit = async (values: NewsletterFormValues) => {
    console.log("Newsletter signup:", values)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setSubmitted(true)
    reset()
  }

  const breadcrumbs = [
    { label: "Inicio", href: "/" },
    { label: "Newsletter" },
  ]

  if (submitted) {
    return (
      <div className="mx-auto max-w-3xl space-y-10 px-6 py-24 text-center">
        <div className="space-y-3">
          <p className="text-xs uppercase tracking-[0.35em] text-noor-text/60">¡Bienvenida!</p>
          <h1 className="font-serif text-4xl text-noor-text">Ya formas parte de Noor Veil</h1>
          <p className="text-sm text-noor-text/70">
            Recibirás nuestro primer email muy pronto con contenido exclusivo, guías y novedades de la comunidad.
          </p>
        </div>
        <div className="rounded-3xl border border-noor-cream bg-white/80 p-10 shadow-sm backdrop-blur">
          <p className="text-sm text-noor-text/70">
            Mientras tanto, explora nuestra colección o descubre historias inspiradoras en el blog.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/shop"
              className="inline-flex h-12 items-center justify-center rounded-full bg-noor-gold px-8 text-xs uppercase tracking-[0.4em] text-noor-text transition hover:bg-noor-taupe/90"
            >
              Ver colección
            </Link>
            <Link
              href="/inspiration"
              className="inline-flex h-12 items-center justify-center rounded-full border border-noor-cream px-8 text-xs uppercase tracking-[0.4em] text-noor-text transition hover:border-noor-gold hover:text-noor-gold"
            >
              Leer blog
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-4xl space-y-10 px-6 py-16">
      <Breadcrumbs items={breadcrumbs} />
      <div className="space-y-3 text-center">
        <p className="text-xs uppercase tracking-[0.35em] text-noor-text/60">Newsletter Noor Veil</p>
        <h1 className="font-serif text-4xl text-noor-text">Únete a nuestra comunidad</h1>
        <p className="mx-auto max-w-2xl text-sm text-noor-text/70">
          Recibe guías exclusivas de estilismo modest wear, acceso anticipado a lanzamientos, invitaciones a eventos
          privados y contenido inspirador cada mes.
        </p>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="mx-auto max-w-2xl space-y-6 rounded-3xl border border-noor-cream bg-white/80 p-8 shadow-sm">
        <div className="space-y-2">
          <label className="text-sm text-noor-text/70">
            Nombre
            {errors.name && <span className="ml-2 text-xs text-red-500">{errors.name.message}</span>}
          </label>
          <input
            {...register("name")}
            className="w-full rounded-full border border-noor-cream px-5 py-3 text-noor-text"
            placeholder="Tu nombre"
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm text-noor-text/70">
            Email
            {errors.email && <span className="ml-2 text-xs text-red-500">{errors.email.message}</span>}
          </label>
          <input
            {...register("email")}
            type="email"
            className="w-full rounded-full border border-noor-cream px-5 py-3 text-noor-text"
            placeholder="tu@email.com"
          />
        </div>
        <div className="space-y-3">
          <label className="text-sm text-noor-text/70">Me interesa recibir contenido sobre:</label>
          <div className="space-y-2">
            {interests.map((interest) => (
              <label key={interest} className="flex items-center gap-3 text-sm text-noor-text/70">
                <input
                  type="checkbox"
                  value={interest}
                  {...register("interests")}
                  className="h-4 w-4 rounded border-noor-cream text-noor-gold focus:ring-noor-gold"
                />
                {interest}
              </label>
            ))}
          </div>
        </div>
        <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? "Suscribiendo..." : "Suscribirme"}
        </Button>
        <p className="text-center text-xs text-noor-text/60">
          Al suscribirte aceptas recibir emails de Noor Veil. Puedes darte de baja en cualquier momento.
        </p>
      </form>
    </div>
  )
}

export default NewsletterPage
