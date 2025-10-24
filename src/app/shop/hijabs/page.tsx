import { Metadata } from "next"
import { redirect } from "next/navigation"

export const metadata: Metadata = {
  title: "Hijabs | Noor Veil",
  description: "Descubre nuestra colección de hijabs de alta calidad",
}

export default function ShopHijabsPage() {
  redirect("/shop?category=hijabs")
}
