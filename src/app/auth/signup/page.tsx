"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { createClient } from "@/utils/supabase/client"

const signupSchema = z.object({
  name: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  email: z.string().email("Email inválido"),
  phone: z.string().optional(),
  address: z.string().optional(),
  password: z.string().min(8, "La contraseña debe tener al menos 8 caracteres"),
  confirmPassword: z.string(),
  newsletter: z.boolean().optional(),
  terms: z.boolean().refine((val) => val === true, "Debes aceptar los términos y condiciones"),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Las contraseñas no coinciden",
  path: ["confirmPassword"],
})

type SignupFormData = z.infer<typeof signupSchema>

export default function SignUpPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [isGoogleLoading, setIsGoogleLoading] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
  })

  const onSubmit = async (data: SignupFormData) => {
    setIsLoading(true)
    try {
      const supabase = createClient()
      const { data: authData, error } = await supabase.auth.signUp({
        email: data.email,
        password: data.password,
        options: {
          data: {
            full_name: data.name,
            phone: data.phone || '',
            address: data.address || '',
            newsletter: data.newsletter || false,
          },
        },
      })

      if (error) {
        throw new Error(error.message || "Error al crear la cuenta")
      }

      if (authData?.user) {
        toast.success("¡Cuenta creada exitosamente!", {
          description: data.newsletter 
            ? "¡Bienvenida a la comunidad Noor Veil! Revisa tu email." 
            : "Revisa tu email para confirmar tu cuenta",
        })

        setTimeout(() => {
          router.push("/auth/signin")
        }, 2000)
      }
    } catch (error: any) {
      toast.error("Error al crear la cuenta", {
        description: error.message || "Por favor, inténtalo de nuevo",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleGoogleSignUp = async () => {
    setIsGoogleLoading(true)
    try {
      const supabase = createClient()
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback?next=/complete-profile`,
        },
      })

      if (error) {
        toast.error("Error al registrarse con Google", {
          description: error.message,
        })
        setIsGoogleLoading(false)
      }
      // No desactivamos isGoogleLoading aquí porque se redirigirá a Google
    } catch (error) {
      toast.error("Error inesperado", {
        description: "Por favor, inténtalo de nuevo",
      })
      setIsGoogleLoading(false)
    }
  }

  return (
    <div className="mx-auto flex min-h-[80vh] max-w-md flex-col justify-center px-6 py-16">
      <div className="space-y-6">
        <div className="space-y-3 text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-noor-text/60">Crear cuenta</p>
          <h1 className="font-serif text-4xl text-noor-text">Únete a Noor Veil</h1>
          <p className="text-sm text-noor-text/70">Crea tu cuenta y disfruta de beneficios exclusivos</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 rounded-3xl border border-noor-cream bg-white/80 p-8">
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-medium text-noor-text">
              Nombre completo
            </label>
            <input
              id="name"
              type="text"
              {...register("name")}
              placeholder="Tu nombre"
              className="w-full rounded-xl border border-noor-cream bg-white px-4 py-3 text-sm text-noor-text placeholder:text-noor-text/40 focus:border-noor-gold focus:outline-none focus:ring-1 focus:ring-noor-gold"
            />
            {errors.name && <p className="text-xs text-red-500">{errors.name.message}</p>}
          </div>

          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium text-noor-text">
              Email
            </label>
            <input
              id="email"
              type="email"
              {...register("email")}
              placeholder="tu@email.com"
              className="w-full rounded-xl border border-noor-cream bg-white px-4 py-3 text-sm text-noor-text placeholder:text-noor-text/40 focus:border-noor-gold focus:outline-none focus:ring-1 focus:ring-noor-gold"
            />
            {errors.email && <p className="text-xs text-red-500">{errors.email.message}</p>}
          </div>

          <div className="space-y-2">
            <label htmlFor="password" className="text-sm font-medium text-noor-text">
              Contraseña
            </label>
            <input
              id="password"
              type="password"
              {...register("password")}
              placeholder="Mínimo 8 caracteres"
              className="w-full rounded-xl border border-noor-cream bg-white px-4 py-3 text-sm text-noor-text placeholder:text-noor-text/40 focus:border-noor-gold focus:outline-none focus:ring-1 focus:ring-noor-gold"
            />
            {errors.password && <p className="text-xs text-red-500">{errors.password.message}</p>}
          </div>

          <div className="space-y-2">
            <label htmlFor="confirmPassword" className="text-sm font-medium text-noor-text">
              Confirmar contraseña
            </label>
            <input
              id="confirmPassword"
              type="password"
              {...register("confirmPassword")}
              placeholder="Repite tu contraseña"
              className="w-full rounded-xl border border-noor-cream bg-white px-4 py-3 text-sm text-noor-text placeholder:text-noor-text/40 focus:border-noor-gold focus:outline-none focus:ring-1 focus:ring-noor-gold"
            />
            {errors.confirmPassword && <p className="text-xs text-red-500">{errors.confirmPassword.message}</p>}
          </div>

          <div className="space-y-2">
            <label htmlFor="phone" className="text-sm font-medium text-noor-text/70">
              Teléfono <span className="text-xs">(opcional)</span>
            </label>
            <input
              id="phone"
              type="tel"
              {...register("phone")}
              placeholder="+34 600 000 000"
              className="w-full rounded-xl border border-noor-cream bg-white px-4 py-3 text-sm text-noor-text placeholder:text-noor-text/40 focus:border-noor-gold focus:outline-none focus:ring-1 focus:ring-noor-gold"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="address" className="text-sm font-medium text-noor-text/70">
              Dirección <span className="text-xs">(opcional)</span>
            </label>
            <input
              id="address"
              type="text"
              {...register("address")}
              placeholder="Calle, Ciudad, Código Postal"
              className="w-full rounded-xl border border-noor-cream bg-white px-4 py-3 text-sm text-noor-text placeholder:text-noor-text/40 focus:border-noor-gold focus:outline-none focus:ring-1 focus:ring-noor-gold"
            />
          </div>

          <div className="space-y-3 border-t border-noor-cream pt-4">
            <label className="flex items-start gap-2">
              <input
                type="checkbox"
                {...register("newsletter")}
                className="mt-0.5 rounded border-noor-cream text-noor-gold focus:ring-noor-gold"
              />
              <span className="text-sm text-noor-text/70">
                <strong className="text-noor-text">Únete a nuestra comunidad</strong>
                <br />
                Suscríbete para recibir ofertas exclusivas, acceso anticipado a nuevas colecciones y formar parte de la familia Noor Veil
              </span>
            </label>
          </div>

          <div className="space-y-2">
            <label className="flex items-start gap-2">
              <input
                type="checkbox"
                {...register("terms")}
                className="mt-0.5 rounded border-noor-cream text-noor-gold focus:ring-noor-gold"
              />
              <span className="text-sm text-noor-text/70">
                Acepto los{" "}
                <Link href="/terms" className="text-noor-gold hover:underline">
                  términos y condiciones
                </Link>{" "}
                y la{" "}
                <Link href="/privacy" className="text-noor-gold hover:underline">
                  política de privacidad
                </Link>
              </span>
            </label>
            {errors.terms && <p className="text-xs text-red-500">{errors.terms.message}</p>}
          </div>

          <Button type="submit" size="lg" className="w-full" disabled={isLoading || isGoogleLoading}>
            {isLoading ? "Creando cuenta..." : "Crear cuenta"}
          </Button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-noor-cream"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-2 text-noor-text/60">O regístrate con</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleGoogleSignUp}
            disabled={isLoading || isGoogleLoading}
            className="flex w-full items-center justify-center gap-3 rounded-xl border border-noor-cream bg-white px-4 py-3 text-sm font-medium text-noor-text transition hover:bg-noor-cream/40 disabled:opacity-50"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="currentColor"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="currentColor"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="currentColor"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            {isGoogleLoading ? "Redirigiendo..." : "Google"}
          </button>
        </form>

        <p className="text-center text-sm text-noor-text/70">
          ¿Ya tienes cuenta?{" "}
          <Link href="/auth/signin" className="font-medium text-noor-gold hover:underline">
            Inicia sesión
          </Link>
        </p>
      </div>
    </div>
  )
}
