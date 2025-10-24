import { Metadata } from "next"
import { redirect } from "next/navigation"

export const metadata: Metadata = {
  title: "Accesorios | Noor Veil",
  description: "Complementa tu estilo con nuestros accesorios",
}

export default function AccesoriosPage() {
  redirect("/shop?category=accesorios")
}
