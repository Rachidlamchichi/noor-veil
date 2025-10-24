import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Calendar, Sparkles } from "lucide-react"

export const metadata: Metadata = {
  title: "Colecciones | Noor Veil",
  description: "Explora nuestras colecciones exclusivas de modest fashion. Desde Luz de Eid hasta colecciones de temporada.",
}

const collections = [
  {
    id: "luz-de-eid",
    name: "Luz de Eid",
    season: "Otoño 2025",
    description: "Celebra la luz interior con tejidos nobles y drapeados etéreos. Una colección que honra la tradición con un toque contemporáneo.",
    image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=1200",
    items: 24,
    featured: true,
    colors: ["Dorado", "Marfil", "Verde Esmeralda"],
  },
  {
    id: "serenidad-andalusi",
    name: "Serenidad Andalusí",
    season: "Primavera 2025",
    description: "Inspirada en los jardines de la Alhambra. Estampados geométricos y colores tierra que evocan la belleza atemporal de Al-Andalus.",
    image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=1200",
    items: 18,
    featured: false,
    colors: ["Terracota", "Azul Añil", "Beige"],
  },
  {
    id: "esencia-minimalista",
    name: "Esencia Minimalista",
    season: "Todo el año",
    description: "Piezas atemporales en tonos neutros. La elegancia en su forma más pura, perfecta para el día a día.",
    image: "https://images.unsplash.com/photo-1591035897819-f4bdf739f446?w=1200",
    items: 32,
    featured: false,
    colors: ["Negro", "Beige", "Blanco Roto"],
  },
  {
    id: "ramadan-nights",
    name: "Ramadan Nights",
    season: "Edición Especial",
    description: "Elegancia nocturna para las noches sagradas. Tejidos fluidos con detalles en pedrería discreta y bordados artesanales.",
    image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=1200",
    items: 15,
    featured: true,
    colors: ["Negro", "Azul Medianoche", "Plata"],
  },
]

export default function CollectionsPage() {
  const featuredCollection = collections.find(c => c.featured)

  return (
    <div className="min-h-screen bg-noor-bg">
      {/* Header */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-noor-cream bg-white/80 px-6 py-2">
            <Sparkles className="h-4 w-4 text-noor-gold" />
            <span className="text-sm uppercase tracking-wider text-noor-text">Colecciones Exclusivas</span>
          </div>
          
          <h1 className="font-serif text-6xl text-noor-text md:text-7xl">
            Nuestras Colecciones
          </h1>
          
          <p className="mx-auto mt-6 max-w-2xl text-lg text-noor-text/70">
            Cada colección cuenta una historia única, diseñada con amor y atención al detalle para celebrar tu esencia
          </p>
        </div>
      </section>

      {/* Featured Collection - Hero */}
      {featuredCollection && (
        <section className="px-6 pb-24">
          <div className="mx-auto max-w-7xl">
            <div className="relative overflow-hidden rounded-3xl">
              <div className="aspect-[21/9] relative">
                <Image
                  src={featuredCollection.image}
                  alt={featuredCollection.name}
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
              </div>
              
              <div className="absolute inset-0 flex items-center">
                <div className="max-w-2xl p-12 text-white md:p-16">
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 backdrop-blur-sm">
                    <Calendar className="h-4 w-4" />
                    <span className="text-sm uppercase tracking-wider">{featuredCollection.season}</span>
                  </div>
                  
                  <h2 className="font-serif text-5xl md:text-6xl">
                    {featuredCollection.name}
                  </h2>
                  
                  <p className="mt-4 text-lg text-white/90">
                    {featuredCollection.description}
                  </p>
                  
                  <div className="mt-6 flex flex-wrap gap-2">
                    {featuredCollection.colors.map((color) => (
                      <span
                        key={color}
                        className="rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm backdrop-blur-sm"
                      >
                        {color}
                      </span>
                    ))}
                  </div>
                  
                  <Link
                    href={`/collections/${featuredCollection.id}`}
                    className="group mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-medium uppercase tracking-wider text-noor-text transition hover:bg-noor-gold"
                  >
                    Explorar Colección
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* All Collections Grid */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12">
            <h2 className="font-serif text-4xl text-noor-text">Todas las Colecciones</h2>
            <p className="mt-2 text-noor-text/70">Explora cada una de nuestras colecciones únicas</p>
          </div>
          
          <div className="grid gap-8 md:grid-cols-2">
            {collections.map((collection) => (
              <Link
                key={collection.id}
                href={`/collections/${collection.id}`}
                className="group relative overflow-hidden rounded-3xl border border-noor-cream bg-white shadow-sm transition hover:shadow-xl"
              >
                <div className="aspect-[4/3] relative overflow-hidden">
                  <Image
                    src={collection.image}
                    alt={collection.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  
                  {collection.featured && (
                    <div className="absolute right-4 top-4 rounded-full bg-noor-gold px-4 py-2 text-xs font-medium uppercase tracking-wider text-noor-text">
                      Destacada
                    </div>
                  )}
                </div>
                
                <div className="p-8">
                  <div className="mb-3 flex items-center gap-3 text-xs uppercase tracking-wider text-noor-text/60">
                    <Calendar className="h-4 w-4" />
                    <span>{collection.season}</span>
                    <span>•</span>
                    <span>{collection.items} piezas</span>
                  </div>
                  
                  <h3 className="font-serif text-3xl text-noor-text">
                    {collection.name}
                  </h3>
                  
                  <p className="mt-3 text-sm text-noor-text/70">
                    {collection.description}
                  </p>
                  
                  <div className="mt-6 flex flex-wrap gap-2">
                    {collection.colors.map((color) => (
                      <span
                        key={color}
                        className="rounded-full border border-noor-cream bg-noor-cream/40 px-3 py-1 text-xs text-noor-text"
                      >
                        {color}
                      </span>
                    ))}
                  </div>
                  
                  <div className="mt-6 inline-flex items-center gap-2 text-sm font-medium uppercase tracking-wider text-noor-gold transition group-hover:gap-3">
                    Ver Colección
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-br from-noor-gold/20 to-noor-taupe/20 p-12 text-center md:p-16">
          <h2 className="font-serif text-4xl text-noor-text md:text-5xl">
            ¿Buscas algo específico?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-noor-text/70">
            Nuestro equipo está aquí para ayudarte a encontrar la pieza perfecta para cada ocasión
          </p>
          
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 rounded-full bg-noor-gold px-8 py-4 text-sm font-medium uppercase tracking-wider text-noor-text transition hover:bg-noor-taupe"
            >
              Ver Todas las Piezas
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border-2 border-noor-gold bg-transparent px-8 py-4 text-sm font-medium uppercase tracking-wider text-noor-text transition hover:bg-noor-gold/10"
            >
              Asesoramiento Personal
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
