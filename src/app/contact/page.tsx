"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"

import Breadcrumbs from "@/components/shared/Breadcrumbs"
import { Button } from "@/components/ui/button"

const contactSchema = z.object({
  name: z.string().min(2, "Introduce tu nombre"),
  email: z.string().email("Email inválido"),
  subject: z.string().min(3, "Asunto requerido"),
  message: z.string().min(10, "El mensaje debe tener al menos 10 caracteres"),
})

type ContactFormValues = z.infer<typeof contactSchema>

const ContactPage = () => {
  const [submitted, setSubmitted] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (values: ContactFormValues) => {
    console.log("Contact form:", values)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setSubmitted(true)
    reset()
    setTimeout(() => setSubmitted(false), 5000)
  }

  const breadcrumbs = [
    { label: "Inicio", href: "/" },
    { label: "Contacto" },
  ]

  return (
    <div className="mx-auto max-w-4xl space-y-10 px-6 py-16">
      <Breadcrumbs items={breadcrumbs} />
      <div className="space-y-3 text-center">
        <p className="text-xs uppercase tracking-[0.35em] text-noor-text/60">Contacto</p>
        <h1 className="font-serif text-4xl text-noor-text">Hablemos</h1>
        <p className="mx-auto max-w-2xl text-sm text-noor-text/70">
          ¿Tienes alguna pregunta, sugerencia o quieres colaborar con Noor Veil? Escríbenos y te responderemos en menos de
          24h.
        </p>
      </div>
      <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-6 rounded-3xl border border-noor-cream bg-white/80 p-8 shadow-sm">
          <div>
            <h2 className="font-serif text-2xl text-noor-text">Email</h2>
            <a href="mailto:noorveil@hotmail.com" className="mt-2 block text-sm text-noor-text/70 hover:text-noor-gold">
              noorveil@hotmail.com
            </a>
          </div>
          <div>
            <h2 className="font-serif text-2xl text-noor-text">Redes sociales</h2>
            <div className="mt-2 space-y-2 text-sm text-noor-text/70">
              <a href="https://instagram.com/noorveil" target="_blank" rel="noreferrer" className="block hover:text-noor-gold">
                Instagram: @noorveil
              </a>
              <a href="https://pinterest.com/noorveil" target="_blank" rel="noreferrer" className="block hover:text-noor-gold">
                Pinterest: @noorveil
              </a>
              <a href="https://tiktok.com/@noorveil" target="_blank" rel="noreferrer" className="block hover:text-noor-gold">
                TikTok: @noorveil
              </a>
            </div>
          </div>
          <div>
            <h2 className="font-serif text-2xl text-noor-text">Atelier</h2>
            <p className="mt-2 text-sm text-noor-text/70">
              Madrid, España<br />
              Tel: +34 642 830 973<br />
              Visitas con cita previa
            </p>
          </div>
          <div>
            <h2 className="font-serif text-2xl text-noor-text">Horario de atención</h2>
            <p className="mt-2 text-sm text-noor-text/70">
              Lunes a viernes: 10:00 - 18:00<br />
              Sábados: 11:00 - 15:00
            </p>
          </div>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 rounded-3xl border border-noor-cream bg-white/80 p-8 shadow-sm">
          {submitted && (
            <div className="rounded-2xl bg-noor-gold/20 p-4 text-sm text-noor-text">
              ✓ Mensaje enviado. Te responderemos pronto.
            </div>
          )}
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
          <div className="space-y-2">
            <label className="text-sm text-noor-text/70">
              Asunto
              {errors.subject && <span className="ml-2 text-xs text-red-500">{errors.subject.message}</span>}
            </label>
            <input
              {...register("subject")}
              className="w-full rounded-full border border-noor-cream px-5 py-3 text-noor-text"
              placeholder="¿En qué podemos ayudarte?"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm text-noor-text/70">
              Mensaje
              {errors.message && <span className="ml-2 text-xs text-red-500">{errors.message.message}</span>}
            </label>
            <textarea
              {...register("message")}
              rows={6}
              className="w-full rounded-3xl border border-noor-cream px-5 py-3 text-noor-text"
              placeholder="Cuéntanos más..."
            />
          </div>
          <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Enviando..." : "Enviar mensaje"}
          </Button>
        </form>
      </div>
    </div>
  )
}

export default ContactPage
