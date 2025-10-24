import type { Metadata } from "next"
import { notFound } from "next/navigation"

import ProductSummary from "@/components/shop/ProductSummary"
import RelatedProducts from "@/components/shop/RelatedProducts"
import Breadcrumbs from "@/components/shared/Breadcrumbs"
import { getProductBySlug, products } from "@/lib/products"

const OCCASION_COPY: Record<string, string> = {
  daily: "Uso diario",
  formal: "Eventos formales",
  sport: "Deporte y movimiento",
  evening: "Noche y celebraciones",
}

interface ProductPageProps {
  params: { slug: string }
}

export const generateStaticParams = () => {
  return products.map((product) => ({ slug: product.slug }))
}

export const generateMetadata = ({ params }: ProductPageProps): Metadata => {
  const product = getProductBySlug(params.slug)

  if (!product) {
    return {
      title: "Producto no encontrado | Noor Veil",
    }
  }

  return {
    title: `${product.name} | Noor Veil`,
    description: product.description,
  }
}

const ProductPage = ({ params }: ProductPageProps) => {
  const product = getProductBySlug(params.slug)

  if (!product) {
    notFound()
  }

  const breadcrumbItems = [
    { label: "Inicio", href: "/" },
    { label: "Shop", href: "/shop" },
    { label: product.name },
  ]

  return (
    <div className="space-y-12">
      <Breadcrumbs items={breadcrumbItems} />
      <ProductSummary product={product} />
      <section className="grid gap-8 rounded-3xl border border-noor-cream bg-white/80 p-8 shadow-sm backdrop-blur lg:grid-cols-2">
        <div className="space-y-4">
          <h2 className="font-serif text-2xl text-noor-text">Detalles</h2>
          <div className="space-y-3 text-sm text-noor-text/70">
            <p>
              <strong className="text-noor-text">Ocasión ideal:</strong>{" "}
              {product.occasion.map((item) => OCCASION_COPY[item] ?? item).join(", ")}
            </p>
            <p>
              <strong className="text-noor-text">Colores disponibles:</strong>{" "}
              {product.colors.map((color) => color.name).join(", ")}
            </p>
            <p>
              <strong className="text-noor-text">Material:</strong> {product.material}
            </p>
            <p>
              <strong className="text-noor-text">Instrucciones de cuidado:</strong> {product.care}
            </p>
            <p>
              <strong className="text-noor-text">Disponibilidad:</strong> {product.inStock ? "En stock" : "Próximamente"}
            </p>
          </div>
        </div>
        <div className="space-y-4">
          <h3 className="font-serif text-xl text-noor-text">Por qué te encantará</h3>
          <ul className="space-y-2 text-sm text-noor-text/70">
            <li>
              Diseñado en Madrid pensando en las necesidades de mujeres musulmanas modernas.
            </li>
            <li>
              Selección consciente de tejidos premium con proveedores certificados.
            </li>
            <li>
              Ajuste versátil que permite distintos estilos de drapeado.
            </li>
            <li>
              Empaquetado responsable listo para regalo, reutilizable y libre de plástico.
            </li>
          </ul>
        </div>
      </section>
      <RelatedProducts product={product} />
    </div>
  )
}

export default ProductPage
