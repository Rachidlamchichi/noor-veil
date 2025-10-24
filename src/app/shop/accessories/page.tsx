import { Metadata } from "next"
import { redirect } from "next/navigation"

export const metadata: Metadata = {
  title: "Accesorios | Noor Veil",
  description: "Complementa tu estilo con nuestros accesorios elegantes",
}

export default function ShopAccessoriesPage() {
  redirect("/shop?category=accesorios")
}
