'use client'

import { useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { createClient } from '@/utils/supabase/client'
import AuthButton from '@/components/AuthButton'

const signinSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
})

type SigninFormData = z.infer<typeof signinSchema>

export default function LoginPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const callbackUrl = searchParams.get('callbackUrl') || '/'
  const [isLoading, setIsLoading] = useState(false)
  const supabase = createClient()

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
      const { data: authData, error } = await supabase.auth.signInWithPassword({
        email: data.email,
        password: data.password,
      })

      if (error) {
        toast.error('Error al iniciar sesión', {
          description: error.message || 'Email o contraseña incorrectos',
        })
      } else if (authData?.user) {
        toast.success('¡Bienvenida de nuevo!')
        
        // Verificar si necesita completar perfil
        if (!authData.user.user_metadata?.profile_completed) {
          router.push('/complete-profile')
        } else {
          router.push(callbackUrl)
        }
        router.refresh()
      }
    } catch (error: any) {
      toast.error('Error inesperado', {
        description: 'Por favor, inténtalo de nuevo',
      })
    } finally {
      setIsLoading(false)
    }
  }
  return (
    <div className="flex min-h-[80vh] items-center justify-center px-6 py-16">
      <div className="w-full max-w-md space-y-8">
        <div className="space-y-4 text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-noor-text/60">Bienvenida</p>
          <h1 className="font-serif text-5xl text-noor-text">Iniciar sesión en Noor Veil</h1>
          <p className="text-sm text-noor-text/70">
            Accede a tu cuenta para disfrutar de una experiencia personalizada
          </p>
        </div>

        <div className="rounded-3xl border border-noor-cream bg-white/80 p-8 shadow-sm">
          <div className="space-y-6">
            {/* Login con Email */}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-noor-text">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  {...register('email')}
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
                  {...register('password')}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-noor-cream bg-white px-4 py-3 text-sm text-noor-text placeholder:text-noor-text/40 focus:border-noor-gold focus:outline-none focus:ring-1 focus:ring-noor-gold"
                />
                {errors.password && <p className="text-xs text-red-500">{errors.password.message}</p>}
              </div>

              <Button type="submit" size="lg" className="w-full" disabled={isLoading}>
                {isLoading ? 'Iniciando sesión...' : 'Iniciar sesión'}
              </Button>
            </form>

            {/* Divider */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-noor-cream"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-2 text-noor-text/60">O continúa con</span>
              </div>
            </div>

            {/* Login con Google */}
            <div className="flex justify-center">
              <AuthButton />
            </div>

            <div className="space-y-2 rounded-xl bg-noor-cream/30 p-4 text-center text-xs text-noor-text/70">
              <p>
                Al iniciar sesión, aceptas nuestros{' '}
                <a href="/terms" className="text-noor-gold hover:underline">
                  términos y condiciones
                </a>{' '}
                y{' '}
                <a href="/privacy" className="text-noor-gold hover:underline">
                  política de privacidad
                </a>
              </p>
            </div>
          </div>
        </div>

        <p className="text-center text-sm text-noor-text/70">
          ¿No tienes cuenta?{' '}
          <Link href="/auth/signup" className="font-medium text-noor-gold hover:underline">
            Regístrate
          </Link>
        </p>
      </div>
    </div>
  )
}
