'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { createClient } from '@/utils/supabase/client'
import { toast } from 'sonner'

export default function SignUpPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault()

    // Validaciones
    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) {
      toast.error('Por favor completa todos los campos')
      return
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error('Las contraseñas no coinciden')
      return
    }

    if (formData.password.length < 8) {
      toast.error('La contraseña debe tener al menos 8 caracteres')
      return
    }

    setIsSubmitting(true)
    try {
      const supabase = createClient()
      const { data, error } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          data: {
            full_name: formData.name,
            profile_completed: true,
          },
        },
      })

      if (error) {
        toast.error('Error al crear la cuenta', {
          description: error.message,
        })
      } else if (data.user) {
        toast.success('¡Cuenta creada exitosamente!', {
          description: 'Bienvenida a Noor Veil',
        })
        // Redirigir directamente al home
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

  const handleGoogleSignUp = async () => {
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
        toast.error('Error al registrarse con Google', {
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

  return (
    <div className="flex min-h-screen">
      {/* Lado izquierdo - Imagen */}
      <div className="relative hidden w-1/2 lg:block">
        <Image
          src="https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=1200"
          alt="Noor Veil - Join Us"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-noor-bg/20"></div>
        <div className="absolute bottom-12 left-12 max-w-md text-white">
          <h2 className="font-serif text-4xl">Únete a nuestra comunidad</h2>
          <p className="mt-4 text-lg opacity-90">
            Forma parte de una comunidad que celebra la modestia con estilo
          </p>
        </div>
      </div>

      {/* Lado derecho - Formulario de Registro */}
      <div className="flex w-full items-center justify-center bg-noor-bg px-6 lg:w-1/2">
        <div className="w-full max-w-md space-y-8">
          {/* Logo y título */}
          <div className="text-center">
            <h1 className="font-serif text-4xl text-noor-text">Noor Veil</h1>
            <p className="mt-2 text-sm text-noor-text/60">Crea tu cuenta</p>
          </div>

          {/* Formulario */}
          <form onSubmit={handleSignUp} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-noor-text">
                Nombre completo
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                className="mt-1 block w-full rounded-xl border border-noor-cream bg-white px-4 py-3 text-noor-text placeholder-noor-text/40 focus:border-noor-gold focus:outline-none focus:ring-2 focus:ring-noor-gold/20"
                placeholder="Tu nombre"
                disabled={isSubmitting}
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-noor-text">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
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
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                className="mt-1 block w-full rounded-xl border border-noor-cream bg-white px-4 py-3 text-noor-text placeholder-noor-text/40 focus:border-noor-gold focus:outline-none focus:ring-2 focus:ring-noor-gold/20"
                placeholder="Mínimo 8 caracteres"
                disabled={isSubmitting}
              />
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-noor-text">
                Confirmar contraseña
              </label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="mt-1 block w-full rounded-xl border border-noor-cream bg-white px-4 py-3 text-noor-text placeholder-noor-text/40 focus:border-noor-gold focus:outline-none focus:ring-2 focus:ring-noor-gold/20"
                placeholder="Repite tu contraseña"
                disabled={isSubmitting}
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-xl bg-noor-gold px-6 py-3 text-sm font-medium uppercase tracking-wider text-noor-text transition hover:bg-noor-gold/90 disabled:opacity-50"
            >
              {isSubmitting ? 'Creando cuenta...' : 'Crear Cuenta'}
            </button>
          </form>

          {/* Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-noor-cream"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-noor-bg px-2 text-noor-text/60">O regístrate con</span>
            </div>
          </div>

          {/* Google SignUp */}
          <button
            type="button"
            onClick={handleGoogleSignUp}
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

          {/* Link a login */}
          <p className="text-center text-sm text-noor-text/70">
            ¿Ya tienes cuenta?{' '}
            <Link href="/" className="font-medium text-noor-gold hover:underline">
              Inicia sesión aquí
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
