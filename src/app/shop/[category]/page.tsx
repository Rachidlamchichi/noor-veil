import { notFound } from "next/navigation"

import ShopListing from "@/components/shop/ShopListing"
import Breadcrumbs from "@/components/shared/Breadcrumbs"
import type { FilterState } from "@/components/shop/ProductFilters"
import type { CategoryFilter } from "@/components/shop/ProductFilters"

type CategoryConfig = {
  title: string
  description: string
  category?: Exclude<CategoryFilter, null>
  overrides?: Partial<FilterState>
}

const categoryCopy: Record<string, CategoryConfig> = {
  hijabs: {
    title: "Hijabs esenciales",
    description:
      "Jersey, chiffon, seda y tejidos técnicos para cada momento: desde el día a día hasta celebraciones nocturnas.",
    category: "hijabs",
  },
  kaftans: {
    title: "Kaftans de celebración",
    description:
      "Siluetas fluidas con bordados artesanales y detalles contemporáneos. Diseñados para brillar en tus momentos más especiales.",
    category: "kaftans",
  },
  accessories: {
    title: "Accesorios Noor Veil",
    description:
      "Broches magnéticos, agujas doradas y complementos que elevan y protegen tus estilismos modesto premium.",
    category: "accessories",
  },
  "new-in": {
    title: "Novedades",
    description:
      "Piezas recién llegadas a nuestro atelier en Madrid. Ediciones limitadas con foco en materiales nobles.",
    overrides: { onlyNew: true },
  },
  sale: {
    title: "Selección Sale",
    description: "Encuentra tus favoritos con descuentos especiales y unidades limitadas.",
    overrides: { onlySale: true },
  },
}

interface CategoryPageProps {
  params: { category: string }
}

const CategoryPage = ({ params }: CategoryPageProps) => {
  const config = categoryCopy[params.category]

  if (!config) {
    notFound()
  }

  const breadcrumbItems = [
    { label: "Inicio", href: "/" },
    { label: "Shop", href: "/shop" },
    { label: config.title },
  ]

  return (
    <div className="space-y-10">
      <Breadcrumbs items={breadcrumbItems} />
      <div className="rounded-3xl border border-noor-cream/80 bg-white/70 px-8 py-10 shadow-sm">
        <p className="text-xs uppercase tracking-[0.35em] text-noor-text/60">Colecciones Noor Veil</p>
        <h1 className="mt-3 font-serif text-4xl text-noor-text">{config.title}</h1>
        <p className="mt-3 max-w-2xl text-sm text-noor-text/70">{config.description}</p>
      </div>
      <ShopListing initialCategory={config.category ?? null} initialOverrides={config.overrides} />
    </div>
  )
}

export default CategoryPage
