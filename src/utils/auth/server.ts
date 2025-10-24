/**
 * Utilidades de autenticación para el servidor
 * Funciones helper para verificar autenticación en Server Components y API Routes
 */

import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import { User } from '@supabase/supabase-js'

/**
 * Obtiene el usuario actual del servidor
 * @returns Usuario o null si no está autenticado
 */
export async function getCurrentUser(): Promise<User | null> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  return user
}

/**
 * Requiere autenticación en Server Components
 * Redirige a signin si no está autenticado
 * @param redirectTo - URL a la que redirigir si no está autenticado
 * @returns Usuario autenticado
 */
export async function requireAuth(redirectTo: string = '/auth/signin'): Promise<User> {
  const user = await getCurrentUser()

  if (!user) {
    redirect(redirectTo)
  }

  return user
}

/**
 * Verifica si el usuario está autenticado
 * @returns true si está autenticado, false si no
 */
export async function isAuthenticated(): Promise<boolean> {
  const user = await getCurrentUser()
  return !!user
}

/**
 * Obtiene la sesión actual del servidor
 */
export async function getCurrentSession() {
  const supabase = await createClient()
  const {
    data: { session },
  } = await supabase.auth.getSession()
  return session
}

/**
 * Verifica si el usuario tiene un rol específico
 * @param role - Rol a verificar
 * @returns true si el usuario tiene el rol
 */
export async function hasRole(role: string): Promise<boolean> {
  const user = await getCurrentUser()
  if (!user) return false

  const userRole = user.user_metadata?.role || user.app_metadata?.role
  return userRole === role
}

/**
 * Verifica si el usuario es admin
 */
export async function isAdmin(): Promise<boolean> {
  return hasRole('admin')
}
