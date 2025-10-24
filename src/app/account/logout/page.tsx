"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { createClient } from "@/utils/supabase/client"
import { useCartStore } from "@/store/cart-store"
import { toast } from "sonner"

const LogoutPage = () => {
  const router = useRouter()
  const [isLoggingOut, setIsLoggingOut] = useState(true)
  const supabase = createClient()
  const clearOnLogout = useCartStore((state) => state.clearOnLogout)

  useEffect(() => {
    const handleLogout = async () => {
      try {
        // Limpiar el carrito antes de cerrar sesión
        clearOnLogout()
        
        const { error } = await supabase.auth.signOut()
        
        if (error) {
          toast.error("Error al cerrar sesión", {
            description: error.message
          })
        } else {
          toast.success("Sesión cerrada correctamente")
        }
      } catch (error) {
        console.error("Error:", error)
      } finally {
        setIsLoggingOut(false)
        
        // Redirigir después de 2 segundos
        setTimeout(() => {
          router.push("/auth/signin")
          router.refresh()
        }, 2000)
      }
    }

    handleLogout()
  }, [router, supabase.auth, clearOnLogout])

  return (
    <div className="mx-auto max-w-3xl space-y-10 px-6 py-24 text-center">
      <div className="space-y-3">
        <p className="text-xs uppercase tracking-[0.35em] text-noor-text/60">Cerrando sesión</p>
        <h1 className="font-serif text-4xl text-noor-text">Hasta pronto</h1>
        <p className="text-sm text-noor-text/70">
          Has cerrado sesión correctamente. Gracias por confiar en Noor Veil.
        </p>
      </div>
      <div className="rounded-3xl border border-noor-cream bg-white/80 p-10 shadow-sm backdrop-blur">
        <p className="text-sm text-noor-text/70">
          Serás redirigida a la página de inicio de sesión en unos segundos.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/auth/signin"
            className="inline-flex h-12 items-center justify-center rounded-full bg-noor-gold px-8 text-xs uppercase tracking-[0.4em] text-noor-text transition hover:bg-noor-taupe/90"
          >
            Iniciar sesión
          </Link>
        </div>
      </div>
    </div>
  )
}

export default LogoutPage
