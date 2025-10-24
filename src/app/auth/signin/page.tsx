"use client"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { createClient } from "@/utils/supabase/client"

const signinSchema = z.object({
  email: z.string().email("Email inválido"),
  password: z.string().min(6, "La contraseña debe tener al menos 6 caracteres"),
})

type SigninFormData = z.infer<typeof signinSchema>

export default function SignInPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const callbackUrl = searchParams.get("callbackUrl") || "/account"
  const [isLoading, setIsLoading] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SigninFormData>({
    resolver: zodResolver(signinSchema),
  })

  const onSubmit = async (data: SigninFormData) => {
    setIsLoading(true)
    try {
      const supabase = createClient()
      const { data: authData, error } = await supabase.auth.signInWithPassword({
        email: data.email,
        password: data.password,
      })

      if (error) {
        toast.error("Error al iniciar sesión", {
          description: error.message || "Email o contraseña incorrectos",
        })
      } else if (authData?.user) {
        toast.success("¡Bienvenida de nuevo!")
        router.push(callbackUrl)
        router.refresh()
      }
    } catch (error) {
      toast.error("Error inesperado", {
        description: "Por favor, inténtalo de nuevo",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleGoogleSignIn = async () => {
    setIsLoading(true)
    try {
      const supabase = createClient()
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback?next=${callbackUrl}`,
        },
      })

      if (error) {
        toast.error("Error al iniciar sesión con Google", {
          description: error.message,
        })
        setIsLoading(false)
      }
      // No desactivamos isLoading aquí porque se redirigirá a Google
    } catch (error) {
      toast.error("Error inesperado", {
        description: "Por favor, inténtalo de nuevo",
      })
      setIsLoading(false)
    }
  }

  return (
    <div className="mx-auto flex min-h-[80vh] max-w-md flex-col justify-center px-6 py-16">
      <div className="space-y-6">
        <div className="space-y-3 text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-noor-text/60">Iniciar sesión</p>
          <h1 className="font-serif text-4xl text-noor-text">Bienvenida</h1>
          <p className="text-sm text-noor-text/70">Accede a tu cuenta de Noor Veil</p>
        </div>

        <div className="space-y-4 rounded-3xl border border-noor-cream bg-white/80 p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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
                placeholder="••••••••"
                className="w-full rounded-xl border border-noor-cream bg-white px-4 py-3 text-sm text-noor-text placeholder:text-noor-text/40 focus:border-noor-gold focus:outline-none focus:ring-1 focus:ring-noor-gold"
              />
              {errors.password && <p className="text-xs text-red-500">{errors.password.message}</p>}
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded border-noor-cream text-noor-gold focus:ring-noor-gold" />
                <span className="text-noor-text/70">Recordarme</span>
              </label>
              <Link href="/auth/forgot-password" className="text-noor-text/70 hover:text-noor-gold">
                ¿Olvidaste tu contraseña?
              </Link>
            </div>

            <Button type="submit" size="lg" className="w-full" disabled={isLoading}>
              {isLoading ? "Iniciando sesión..." : "Iniciar sesión"}
            </Button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-noor-cream"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-2 text-noor-text/60">O continúa con</span>
            </div>
          </div>

          <button
            onClick={handleGoogleSignIn}
            disabled={isLoading}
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
            Google
          </button>
        </div>

        <p className="text-center text-sm text-noor-text/70">
          ¿No tienes cuenta?{" "}
          <Link href="/auth/signup" className="font-medium text-noor-gold hover:underline">
            Regístrate
          </Link>
        </p>
      </div>
    </div>
  )
}
