"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"

import { cn } from "@/lib/utils"

type NewsletterForm = {
  email: string
}

const NewsletterSignup = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<NewsletterForm>()
  const [isSuccess, setIsSuccess] = useState(false)

  const onSubmit = async () => {
    setIsSuccess(false)
    await new Promise((resolve) => setTimeout(resolve, 600))
    setIsSuccess(true)
    reset()
  }

  return (
    <div className="rounded-3xl border border-noor-cream bg-white/70 p-6 shadow-sm backdrop-blur">
      <h4 className="font-serif text-2xl text-noor-text">Únete a Noor Veil</h4>
      <p className="mt-2 text-sm text-noor-text/70">
        Recibe inspiración, lanzamientos exclusivos y guías de estilo directamente en tu inbox.
      </p>
      <form className="mt-4 flex flex-col gap-3 sm:flex-row" onSubmit={handleSubmit(onSubmit)}>
        <div className="relative flex-1">
          <input
            type="email"
            autoComplete="email"
            className={cn(
              "w-full rounded-full border border-noor-cream bg-white px-5 py-3 text-sm text-noor-text shadow-inner placeholder:text-noor-text/40 focus:border-noor-gold focus:outline-none",
              errors.email && "border-red-400"
            )}
            placeholder="tu@email.com"
            {...register("email", {
              required: "Introduce tu email",
              pattern: {
                value: /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/,
                message: "Introduce un email válido",
              },
            })}
          />
          {errors.email && (
            <span className="mt-1 block text-xs text-red-500">{errors.email.message}</span>
          )}
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-full bg-noor-gold px-6 py-3 text-sm font-medium uppercase tracking-[0.3em] text-noor-text transition hover:bg-noor-taupe/90 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? "Enviando..." : "Suscribirme"}
        </button>
      </form>
      {isSuccess && (
        <p className="mt-3 text-xs uppercase tracking-[0.3em] text-noor-text">
          ¡Gracias por unirte a la familia Noor Veil!
        </p>
      )}
    </div>
  )
}

export default NewsletterSignup
