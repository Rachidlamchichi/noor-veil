'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { createClient } from '@/utils/supabase/client'
import { toast } from 'sonner'

export default function LandingPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    // Verificar si ya hay sesión activa
    const checkSession = async () => {
      const supabase = createClient()
      const { data: { session } } = await supabase.auth.getSession()
      
      if (session) {
        // Si hay sesión, redirigir al home
        router.push('/home')
      } else {
        setIsLoading(false)
      }
    }

    checkSession()
  }, [router])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!email || !password) {
      toast.error('Por favor completa todos los campos')
      return
    }

    setIsSubmitting(true)
    try {
      const supabase = createClient()
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      if (error) {
        toast.error('Error al iniciar sesión', {
          description: error.message,
        })
      } else if (data.session) {
        toast.success('¡Bienvenida de nuevo!')
        router.push('/home')
        router.refresh()
      }
    } catch (error: any) {
      toast.error('Error inesperado', {
        description: error.message,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleGoogleLogin = async () => {
    setIsSubmitting(true)
    try {
      const supabase = createClient()
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback?next=/home`,
        },
      })

      if (error) {
        toast.error('Error al iniciar sesión con Google', {
          description: error.message,
        })
        setIsSubmitting(false)
      }
    } catch (error: any) {
      toast.error('Error inesperado', {
        description: error.message,
      })
      setIsSubmitting(false)
    }
  }

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-noor-bg">
        <div className="flex flex-col items-center gap-4">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-noor-gold border-t-transparent"></div>
          <p className="text-sm text-noor-text/70">Cargando...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen">
      {/* Lado izquierdo - Imagen */}
      <div className="relative hidden w-1/2 lg:block">
        <Image
          src="https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=1200"
          alt="Noor Veil - Modest Fashion"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-noor-bg/20"></div>
        <div className="absolute bottom-12 left-12 max-w-md text-white">
          <h2 className="font-serif text-4xl">Elegancia que honra tu esencia</h2>
          <p className="mt-4 text-lg opacity-90">
            Descubre hijabs, kaftans y modest wear diseñados con inspiración andalusí
          </p>
        </div>
      </div>

      {/* Lado derecho - Formulario de Login */}
      <div className="flex w-full items-center justify-center bg-noor-bg px-6 lg:w-1/2">
        <div className="w-full max-w-md space-y-8">
          {/* Logo y título */}
          <div className="text-center">
            <h1 className="font-serif text-4xl text-noor-text">Noor Veil</h1>
            <p className="mt-2 text-sm text-noor-text/60">Bienvenida de vuelta</p>
          </div>

          {/* Formulario */}
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-noor-text">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 block w-full rounded-xl border border-noor-cream bg-white px-4 py-3 text-noor-text placeholder-noor-text/40 focus:border-noor-gold focus:outline-none focus:ring-2 focus:ring-noor-gold/20"
                placeholder="tu@email.com"
                disabled={isSubmitting}
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-noor-text">
                Contraseña
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 block w-full rounded-xl border border-noor-cream bg-white px-4 py-3 text-noor-text placeholder-noor-text/40 focus:border-noor-gold focus:outline-none focus:ring-2 focus:ring-noor-gold/20"
                placeholder="••••••••"
                disabled={isSubmitting}
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-xl bg-noor-gold px-6 py-3 text-sm font-medium uppercase tracking-wider text-noor-text transition hover:bg-noor-gold/90 disabled:opacity-50"
            >
              {isSubmitting ? 'Iniciando sesión...' : 'Iniciar Sesión'}
            </button>
          </form>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-noor-cream"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-noor-bg px-2 text-noor-text/60">O continúa con</span>
            </div>
          </div>

          {/* Google Login */}
          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={isSubmitting}
            className="flex w-full items-center justify-center gap-3 rounded-xl border border-noor-cream bg-white px-6 py-3 text-sm font-medium text-noor-text transition hover:bg-noor-cream/40 disabled:opacity-50"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            Google
          </button>

          {/* Link a registro */}
          <p className="text-center text-sm text-noor-text/70">
            ¿No tienes cuenta?{' '}
            <Link href="/signup" className="font-medium text-noor-gold hover:underline">
              Regístrate aquí
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
