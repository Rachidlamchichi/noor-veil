import { Metadata } from "next"
import { redirect } from "next/navigation"

export const metadata: Metadata = {
  title: "Kaftans | Noor Veil",
  description: "Explora nuestra elegante colección de kaftans",
}

export default function ShopKaftansPage() {
  redirect("/shop?category=kaftans")
}
