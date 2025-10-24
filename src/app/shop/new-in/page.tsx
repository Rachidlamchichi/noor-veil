import { Metadata } from "next"
import { redirect } from "next/navigation"

export const metadata: Metadata = {
  title: "Novedades | Noor Veil",
  description: "Descubre las últimas incorporaciones a nuestra colección",
}

export default function NewInPage() {
  redirect("/shop?sort=newest")
}
