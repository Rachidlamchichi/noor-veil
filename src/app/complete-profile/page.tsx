'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { createClient } from '@/utils/supabase/client'

const profileSchema = z.object({
  full_name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
  phone: z.string().min(9, 'Teléfono inválido').optional().or(z.literal('')),
  address: z.string().optional(),
  city: z.string().optional(),
  postal_code: z.string().optional(),
  newsletter: z.boolean().optional(),
})

type ProfileFormData = z.infer<typeof profileSchema>

export default function CompleteProfilePage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [user, setUser] = useState<any>(null)
  const supabase = createClient()

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
  })

  useEffect(() => {
    const getUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser()

      if (!user) {
        router.push('/login')
        return
      }

      setUser(user)

      // Si ya completó el perfil, redirigir a account
      if (user.user_metadata?.profile_completed === true) {
        router.push('/account')
        return
      }

      // Pre-llenar con datos de Google si existen
      if (user.user_metadata?.full_name) {
        setValue('full_name', user.user_metadata.full_name)
      } else if (user.email) {
        setValue('full_name', user.email.split('@')[0])
      }
    }

    getUser()
  }, [router, supabase.auth, setValue])

  const onSubmit = async (data: ProfileFormData) => {
    setIsLoading(true)
    try {
      const { error } = await supabase.auth.updateUser({
        data: {
          full_name: data.full_name,
          phone: data.phone || '',
          address: data.address || '',
          city: data.city || '',
          postal_code: data.postal_code || '',
          newsletter: data.newsletter || false,
          profile_completed: true,
        },
      })

      if (error) {
        toast.error('Error al guardar perfil', {
          description: error.message,
        })
      } else {
        toast.success('¡Perfil completado!', {
          description: 'Bienvenida a Noor Veil',
        })
        router.push('/account')
        router.refresh()
      }
    } catch (error: any) {
      toast.error('Error inesperado', {
        description: error.message,
      })
    } finally {
      setIsLoading(false)
    }
  }

  if (!user) {
    return (
      <div className="flex min-h-[80vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-noor-gold border-t-transparent"></div>
      </div>
    )
  }

  return (
    <div className="mx-auto flex min-h-[80vh] max-w-2xl flex-col justify-center px-6 py-16">
      <div className="space-y-8">
        <div className="space-y-4 text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-noor-gold to-noor-taupe text-3xl font-bold text-white">
            {user.email?.charAt(0).toUpperCase()}
          </div>
          <p className="text-xs uppercase tracking-[0.35em] text-noor-text/60">Bienvenida</p>
          <h1 className="font-serif text-4xl text-noor-text">Completa tu perfil</h1>
          <p className="text-sm text-noor-text/70">
            Ayúdanos a personalizar tu experiencia en Noor Veil
          </p>
        </div>

        <div className="rounded-3xl border border-noor-cream bg-white/80 p-8 shadow-sm">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Nombre completo */}
            <div className="space-y-2">
              <label htmlFor="full_name" className="text-sm font-medium text-noor-text">
                Nombre completo <span className="text-red-500">*</span>
              </label>
              <input
                id="full_name"
                type="text"
                {...register('full_name')}
                placeholder="Tu nombre completo"
                className="w-full rounded-xl border border-noor-cream bg-white px-4 py-3 text-sm text-noor-text placeholder:text-noor-text/40 focus:border-noor-gold focus:outline-none focus:ring-1 focus:ring-noor-gold"
              />
              {errors.full_name && (
                <p className="text-xs text-red-500">{errors.full_name.message}</p>
              )}
            </div>

            {/* Teléfono */}
            <div className="space-y-2">
              <label htmlFor="phone" className="text-sm font-medium text-noor-text/70">
                Teléfono <span className="text-xs">(opcional)</span>
              </label>
              <input
                id="phone"
                type="tel"
                {...register('phone')}
                placeholder="+34 600 000 000"
                className="w-full rounded-xl border border-noor-cream bg-white px-4 py-3 text-sm text-noor-text placeholder:text-noor-text/40 focus:border-noor-gold focus:outline-none focus:ring-1 focus:ring-noor-gold"
              />
              {errors.phone && <p className="text-xs text-red-500">{errors.phone.message}</p>}
            </div>

            {/* Dirección */}
            <div className="space-y-2">
              <label htmlFor="address" className="text-sm font-medium text-noor-text/70">
                Dirección <span className="text-xs">(opcional)</span>
              </label>
              <input
                id="address"
                type="text"
                {...register('address')}
                placeholder="Calle, número, piso"
                className="w-full rounded-xl border border-noor-cream bg-white px-4 py-3 text-sm text-noor-text placeholder:text-noor-text/40 focus:border-noor-gold focus:outline-none focus:ring-1 focus:ring-noor-gold"
              />
            </div>

            {/* Ciudad y Código Postal */}
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label htmlFor="city" className="text-sm font-medium text-noor-text/70">
                  Ciudad <span className="text-xs">(opcional)</span>
                </label>
                <input
                  id="city"
                  type="text"
                  {...register('city')}
                  placeholder="Madrid"
                  className="w-full rounded-xl border border-noor-cream bg-white px-4 py-3 text-sm text-noor-text placeholder:text-noor-text/40 focus:border-noor-gold focus:outline-none focus:ring-1 focus:ring-noor-gold"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="postal_code" className="text-sm font-medium text-noor-text/70">
                  Código Postal <span className="text-xs">(opcional)</span>
                </label>
                <input
                  id="postal_code"
                  type="text"
                  {...register('postal_code')}
                  placeholder="28001"
                  className="w-full rounded-xl border border-noor-cream bg-white px-4 py-3 text-sm text-noor-text placeholder:text-noor-text/40 focus:border-noor-gold focus:outline-none focus:ring-1 focus:ring-noor-gold"
                />
              </div>
            </div>

            {/* Newsletter */}
            <div className="space-y-3 border-t border-noor-cream pt-6">
              <label className="flex items-start gap-3">
                <input
                  type="checkbox"
                  {...register('newsletter')}
                  className="mt-1 rounded border-noor-cream text-noor-gold focus:ring-noor-gold"
                />
                <span className="text-sm text-noor-text/70">
                  <strong className="text-noor-text">Únete a nuestra comunidad</strong>
                  <br />
                  Suscríbete para recibir ofertas exclusivas, acceso anticipado a nuevas
                  colecciones y formar parte de la familia Noor Veil
                </span>
              </label>
            </div>

            {/* Botones */}
            <div className="flex gap-3">
              <Button type="submit" size="lg" className="flex-1" disabled={isLoading}>
                {isLoading ? 'Guardando...' : 'Completar perfil'}
              </Button>
              <button
                type="button"
                onClick={() => {
                  // Marcar como completado aunque omita
                  supabase.auth.updateUser({
                    data: { profile_completed: true }
                  })
                  router.push('/account')
                }}
                className="rounded-xl border border-noor-cream px-6 py-3 text-sm font-medium text-noor-text transition hover:border-noor-gold"
              >
                Omitir
              </button>
            </div>
          </form>
        </div>

        <div className="rounded-xl bg-noor-cream/30 p-4 text-center text-xs text-noor-text/70">
          <p>
            💡 <strong>Tip:</strong> Completar tu perfil te ayudará a tener una experiencia más
            personalizada y agilizar tus compras futuras.
          </p>
        </div>
      </div>
    </div>
  )
}
