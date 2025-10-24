/**
 * Context Provider para autenticación
 * Proporciona estado de autenticación global a toda la aplicación
 */

'use client'

import { createContext, useContext, ReactNode } from 'react'
import { useAuth, UseAuthReturn } from '@/hooks/useAuth'

const AuthContext = createContext<UseAuthReturn | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const auth = useAuth()

  return <AuthContext.Provider value={auth}>{children}</AuthContext.Provider>
}

export function useAuthContext() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuthContext must be used within an AuthProvider')
  }
  return context
}
