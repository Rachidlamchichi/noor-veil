'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/utils/supabase/client'
import { User } from '@supabase/supabase-js'
import { useRouter } from 'next/navigation'
import { useCartStore } from '@/store/cart-store'
import { toast } from 'sonner'

export default function AuthButton() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const supabase = createClient()
  const clearOnLogout = useCartStore((state) => state.clearOnLogout)

  useEffect(() => {
    // Obtener usuario actual
    const getUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      setUser(user)
      setLoading(false)
    }

    getUser()

    // Escuchar cambios de autenticación
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })

    return () => subscription.unsubscribe()
  }, [supabase.auth])

  const handleSignInWithGoogle = async () => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      })

      if (error) {
        toast.error('Error al iniciar sesión', {
          description: error.message,
        })
      }
    } catch (error: any) {
      toast.error('Error inesperado', {
        description: error.message,
      })
    }
  }

  const handleSignOut = async () => {
    try {
      // Limpiar el carrito antes de cerrar sesión
      clearOnLogout()
      
      const { error } = await supabase.auth.signOut()

      if (error) {
        toast.error('Error al cerrar sesión', {
          description: error.message,
        })
      } else {
        toast.success('Sesión cerrada correctamente')
        router.push('/auth/signin')
        router.refresh()
      }
    } catch (error: any) {
      toast.error('Error inesperado', {
        description: error.message,
      })
    }
  }

  if (loading) {
    return (
      <div className="flex items-center gap-2 rounded-xl border border-noor-cream bg-white px-4 py-2">
        <div className="h-4 w-4 animate-spin rounded-full border-2 border-noor-gold border-t-transparent"></div>
        <span className="text-sm text-noor-text/70">Cargando...</span>
      </div>
    )
  }

  if (user) {
    return (
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2 rounded-xl border border-noor-cream bg-white px-4 py-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-noor-gold/20 text-sm font-medium text-noor-gold">
            {user.email?.charAt(0).toUpperCase()}
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-noor-text">{user.email}</span>
            <span className="text-xs text-noor-text/60">Autenticado con Google</span>
          </div>
        </div>
        <button
          onClick={handleSignOut}
          className="rounded-xl border border-noor-cream bg-white px-4 py-2 text-sm font-medium text-noor-text transition hover:border-noor-gold hover:text-noor-gold"
        >
          Cerrar sesión
        </button>
      </div>
    )
  }

  return (
    <button
      onClick={handleSignInWithGoogle}
      className="flex items-center gap-3 rounded-xl border border-noor-cream bg-white px-6 py-3 text-sm font-medium text-noor-text transition hover:border-noor-gold hover:shadow-md"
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
      Iniciar sesión con Google
    </button>
  )
}
