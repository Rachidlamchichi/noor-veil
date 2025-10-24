import { Metadata } from "next"
import { redirect } from "next/navigation"

export const metadata: Metadata = {
  title: "Ofertas | Noor Veil",
  description: "Aprovecha nuestras ofertas especiales en moda modesta",
}

export default function SalePage() {
  redirect("/shop?sale=true")
}
