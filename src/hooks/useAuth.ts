/**
 * Hook personalizado para gestión de autenticación
 * Proporciona acceso al usuario actual y funciones de auth
 */

'use client'

import { useEffect, useState, useCallback } from 'react'
import { User } from '@supabase/supabase-js'
import { createClient } from '@/utils/supabase/client'
import { useRouter } from 'next/navigation'
import { toast } from 'sonner'
import { useCartStore } from '@/store/cart-store'

export interface UseAuthReturn {
  user: User | null
  loading: boolean
  signOut: () => Promise<void>
  refreshUser: () => Promise<void>
}

export function useAuth(): UseAuthReturn {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()
  const supabase = createClient()
  const clearOnLogout = useCartStore((state) => state.clearOnLogout)

  // Obtener usuario inicial
  const getUser = useCallback(async () => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser()
      setUser(user)
    } catch (error) {
      console.error('Error getting user:', error)
      setUser(null)
    } finally {
      setLoading(false)
    }
  }, [supabase.auth])

  // Refrescar usuario manualmente
  const refreshUser = useCallback(async () => {
    setLoading(true)
    await getUser()
  }, [getUser])

  // Cerrar sesión
  const signOut = useCallback(async () => {
    try {
      // Limpiar carrito antes de cerrar sesión
      clearOnLogout()

      const { error } = await supabase.auth.signOut()

      if (error) {
        toast.error('Error al cerrar sesión', {
          description: error.message,
        })
        throw error
      }

      toast.success('Sesión cerrada correctamente')
      setUser(null)
      router.push('/auth/signin')
      router.refresh()
    } catch (error: any) {
      console.error('Sign out error:', error)
      toast.error('Error inesperado', {
        description: error.message || 'No se pudo cerrar sesión',
      })
    }
  }, [supabase.auth, clearOnLogout, router])

  // Efecto para cargar usuario y escuchar cambios
  useEffect(() => {
    getUser()

    // Escuchar cambios de autenticación
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
      setLoading(false)
    })

    return () => {
      subscription.unsubscribe()
    }
  }, [supabase.auth, getUser])

  return {
    user,
    loading,
    signOut,
    refreshUser,
  }
}
