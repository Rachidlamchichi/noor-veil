import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Heart, Share2, Bookmark } from "lucide-react"

export const metadata: Metadata = {
  title: "Lookbook | Noor Veil - Inspiración de Estilo",
  description: "Descubre cómo combinar nuestras piezas. Inspiración de estilo para cada ocasión.",
}

const looks = [
  {
    id: 1,
    title: "Elegancia Diaria",
    category: "Casual",
    image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=800",
    description: "El equilibrio perfecto entre comodidad y estilo para tu día a día",
    items: ["Hijab Jersey Negro", "Túnica Oversize Beige", "Pantalón Palazzo"],
    occasion: "Día a día, trabajo, universidad",
  },
  {
    id: 2,
    title: "Noche de Gala",
    category: "Formal",
    image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=800",
    description: "Sofisticación y glamour para eventos especiales",
    items: ["Hijab Seda Premium Dorado", "Kaftan Bordado", "Clutch Artesanal"],
    occasion: "Bodas, eventos formales, celebraciones",
  },
  {
    id: 3,
    title: "Esencia Minimalista",
    category: "Minimal",
    image: "https://images.unsplash.com/photo-1591035897819-f4bdf739f446?w=800",
    description: "Menos es más. La belleza de la simplicidad",
    items: ["Hijab Jersey Beige", "Vestido Midi", "Sandalias Planas"],
    occasion: "Casual, paseos, café con amigas",
  },
  {
    id: 4,
    title: "Ramadán Nights",
    category: "Especial",
    image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=800",
    description: "Elegancia nocturna para las noches sagradas",
    items: ["Hijab Seda Negro", "Abaya con Detalles", "Accesorios Plateados"],
    occasion: "Tarawih, iftar, eventos religiosos",
  },
  {
    id: 5,
    title: "Verano Fresco",
    category: "Verano",
    image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=800",
    description: "Tejidos ligeros y colores vibrantes para el calor",
    items: ["Hijab Algodón Turquesa", "Kaftan Ligero", "Sandalias"],
    occasion: "Verano, playa, vacaciones",
  },
  {
    id: 6,
    title: "Profesional Chic",
    category: "Trabajo",
    image: "https://images.unsplash.com/photo-1591035897819-f4bdf739f446?w=800",
    description: "Confianza y profesionalismo con estilo",
    items: ["Hijab Jersey Gris", "Blazer Estructurado", "Pantalón Recto"],
    occasion: "Oficina, reuniones, presentaciones",
  },
]

const stylingTips = [
  {
    title: "Juega con las Capas",
    description: "Las capas añaden profundidad y versatilidad a tu look. Combina diferentes longitudes y texturas.",
    icon: "🎨",
  },
  {
    title: "Accesorios Estratégicos",
    description: "Un broche elegante o un cinturón pueden transformar completamente tu outfit.",
    icon: "✨",
  },
  {
    title: "Paleta de Colores",
    description: "Mantén una paleta coherente. Los tonos neutros son tu mejor aliado para combinar.",
    icon: "🎭",
  },
  {
    title: "Tejidos de Calidad",
    description: "Invierte en tejidos nobles que caen bien y duran. La calidad siempre se nota.",
    icon: "👗",
  },
]

export default function LookbookPage() {
  return (
    <div className="min-h-screen bg-noor-bg">
      {/* Header */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl text-center">
          <h1 className="font-serif text-6xl text-noor-text md:text-7xl">
            Lookbook
          </h1>
          
          <p className="mx-auto mt-6 max-w-2xl text-lg text-noor-text/70">
            Descubre cómo combinar nuestras piezas para crear looks únicos que reflejen tu personalidad
          </p>
        </div>
      </section>

      {/* Featured Look - Large */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-3xl">
            <div className="aspect-[21/9] relative">
              <Image
                src={looks[0].image}
                alt={looks[0].title}
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
            </div>
            
            <div className="absolute bottom-0 left-0 right-0 p-12 text-white md:p-16">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-2 backdrop-blur-sm">
                <span className="text-sm uppercase tracking-wider">{looks[0].category}</span>
              </div>
              
              <h2 className="font-serif text-5xl md:text-6xl">
                {looks[0].title}
              </h2>
              
              <p className="mt-4 max-w-2xl text-lg text-white/90">
                {looks[0].description}
              </p>
              
              <div className="mt-6 flex flex-wrap gap-3">
                {looks[0].items.map((item, index) => (
                  <span
                    key={index}
                    className="rounded-full border border-white/30 bg-white/10 px-4 py-2 text-sm backdrop-blur-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
              
              <div className="mt-8 flex flex-wrap gap-4">
                <button className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-noor-text transition hover:bg-noor-gold">
                  <Heart className="h-4 w-4" />
                  Me gusta
                </button>
                <button className="inline-flex items-center gap-2 rounded-full border border-white bg-white/10 px-6 py-3 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-white/20">
                  <Share2 className="h-4 w-4" />
                  Compartir
                </button>
                <button className="inline-flex items-center gap-2 rounded-full border border-white bg-white/10 px-6 py-3 text-sm font-medium text-white backdrop-blur-sm transition hover:bg-white/20">
                  <Bookmark className="h-4 w-4" />
                  Guardar
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Looks Grid */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12">
            <h2 className="font-serif text-4xl text-noor-text">Más Inspiración</h2>
            <p className="mt-2 text-noor-text/70">Explora diferentes estilos para cada ocasión</p>
          </div>
          
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {looks.slice(1).map((look) => (
              <div
                key={look.id}
                className="group relative overflow-hidden rounded-3xl border border-noor-cream bg-white shadow-sm transition hover:shadow-xl"
              >
                <div className="aspect-[3/4] relative overflow-hidden">
                  <Image
                    src={look.image}
                    alt={look.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  
                  <div className="absolute right-4 top-4 rounded-full bg-white/90 px-4 py-2 text-xs font-medium uppercase tracking-wider text-noor-text backdrop-blur-sm">
                    {look.category}
                  </div>
                  
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="font-serif text-2xl">
                      {look.title}
                    </h3>
                    <p className="mt-2 text-sm text-white/90">
                      {look.description}
                    </p>
                  </div>
                </div>
                
                <div className="p-6">
                  <p className="mb-3 text-xs uppercase tracking-wider text-noor-text/60">
                    Perfecto para
                  </p>
                  <p className="text-sm text-noor-text/70">
                    {look.occasion}
                  </p>
                  
                  <div className="mt-4 flex flex-wrap gap-2">
                    <button className="inline-flex items-center gap-2 rounded-full border border-noor-cream px-4 py-2 text-xs text-noor-text transition hover:border-noor-gold hover:text-noor-gold">
                      <Heart className="h-3 w-3" />
                      Me gusta
                    </button>
                    <button className="inline-flex items-center gap-2 rounded-full border border-noor-cream px-4 py-2 text-xs text-noor-text transition hover:border-noor-gold hover:text-noor-gold">
                      <Bookmark className="h-3 w-3" />
                      Guardar
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Styling Tips */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <h2 className="font-serif text-4xl text-noor-text">Consejos de Estilismo</h2>
            <p className="mt-2 text-noor-text/70">Tips de nuestras expertas para elevar tu estilo</p>
          </div>
          
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {stylingTips.map((tip, index) => (
              <div
                key={index}
                className="rounded-3xl border border-noor-cream bg-white/80 p-6 text-center shadow-sm"
              >
                <div className="mb-4 text-4xl">{tip.icon}</div>
                <h3 className="font-serif text-xl text-noor-text">{tip.title}</h3>
                <p className="mt-2 text-sm text-noor-text/70">{tip.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-4xl overflow-hidden rounded-3xl bg-gradient-to-br from-noor-gold/20 to-noor-taupe/20 p-12 text-center md:p-16">
          <h2 className="font-serif text-4xl text-noor-text md:text-5xl">
            Crea tu propio look
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-noor-text/70">
            Explora nuestra colección completa y encuentra las piezas perfectas para tu estilo
          </p>
          
          <Link
            href="/shop"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-noor-gold px-8 py-4 text-sm font-medium uppercase tracking-wider text-noor-text transition hover:bg-noor-taupe"
          >
            Explorar Tienda
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
