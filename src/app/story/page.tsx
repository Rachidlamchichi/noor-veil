import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Heart, Sparkles, Users, Globe } from "lucide-react"

export const metadata: Metadata = {
  title: "Nuestra Historia | Noor Veil",
  description: "Conoce la historia detrás de Noor Veil. Una marca nacida del amor por la moda modesta y la comunidad musulmana.",
}

const timeline = [
  {
    year: "2020",
    title: "El Comienzo",
    description: "Noor Veil nace de un sueño: crear moda modesta que celebre la identidad musulmana con elegancia contemporánea.",
  },
  {
    year: "2021",
    title: "Primera Colección",
    description: "Lanzamos nuestra primera colección 'Luz Interior' con 12 piezas únicas que capturaron el corazón de nuestra comunidad.",
  },
  {
    year: "2022",
    title: "Expansión",
    description: "Abrimos nuestro primer atelier físico y expandimos a kaftans y accesorios artesanales.",
  },
  {
    year: "2023",
    title: "Comunidad Global",
    description: "Alcanzamos más de 10,000 clientas en 15 países, construyendo una comunidad global de mujeres empoderadas.",
  },
  {
    year: "2024",
    title: "Sostenibilidad",
    description: "Implementamos prácticas sostenibles en toda nuestra cadena de producción, comprometiéndonos con el planeta.",
  },
  {
    year: "2025",
    title: "El Futuro",
    description: "Continuamos innovando, siempre fieles a nuestros valores de calidad, comunidad y consciencia.",
  },
]

const values = [
  {
    icon: Heart,
    title: "Diseño Consciente",
    description: "Cada pieza es diseñada pensando en ti, en tu comodidad, tu identidad y tu estilo único.",
  },
  {
    icon: Sparkles,
    title: "Calidad Premium",
    description: "Seleccionamos los mejores tejidos y trabajamos con artesanos expertos para garantizar piezas que perduren.",
  },
  {
    icon: Users,
    title: "Comunidad",
    description: "Más que clientas, sois parte de una familia global que se apoya y celebra junta.",
  },
  {
    icon: Globe,
    title: "Sostenibilidad",
    description: "Nos comprometemos con prácticas éticas y sostenibles en cada paso de nuestra producción.",
  },
]

const team = [
  {
    name: "Amira Hassan",
    role: "Fundadora & Directora Creativa",
    image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=600",
    bio: "Diseñadora con 15 años de experiencia en moda modesta. Su visión es crear piezas que empoderen a las mujeres musulmanas.",
  },
  {
    name: "Layla Ahmed",
    role: "Directora de Diseño",
    image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=600",
    bio: "Especialista en tejidos nobles y técnicas artesanales. Layla da vida a cada colección con su maestría.",
  },
  {
    name: "Fatima Malik",
    role: "Directora de Comunidad",
    image: "https://images.unsplash.com/photo-1591035897819-f4bdf739f446?w=600",
    bio: "El corazón de nuestra comunidad. Fatima conecta con cada clienta y organiza nuestros eventos exclusivos.",
  },
]

export default function StoryPage() {
  return (
    <div className="min-h-screen bg-noor-bg">
      {/* Hero Section */}
      <section className="relative h-[70vh] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=1920"
          alt="Noor Veil Story"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-noor-bg"></div>
        
        <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-white">
          <h1 className="font-serif text-6xl leading-tight md:text-7xl">
            Nuestra Historia
          </h1>
          
          <p className="mt-6 max-w-2xl text-xl text-white/90">
            Una marca nacida del amor por la moda modesta y el compromiso con nuestra comunidad
          </p>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-noor-cream bg-white/80 px-6 py-2">
            <Sparkles className="h-4 w-4 text-noor-gold" />
            <span className="text-sm uppercase tracking-wider text-noor-text">Nuestra Misión</span>
          </div>
          
          <h2 className="font-serif text-4xl text-noor-text md:text-5xl">
            Celebrar tu esencia con elegancia
          </h2>
          
          <p className="mt-6 text-lg leading-relaxed text-noor-text/70">
            En Noor Veil, creemos que la moda modesta no es una limitación, sino una expresión de identidad, 
            valores y belleza. Cada pieza que diseñamos es una celebración de la mujer musulmana moderna: 
            segura, elegante y fiel a sus principios.
          </p>
          
          <p className="mt-4 text-lg leading-relaxed text-noor-text/70">
            Nuestro nombre, "Noor" (luz en árabe), refleja nuestra filosofía: iluminar tu belleza interior 
            a través de prendas que te hagan sentir confiada, cómoda y auténticamente tú.
          </p>
        </div>
      </section>

      {/* Timeline */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <h2 className="font-serif text-4xl text-noor-text md:text-5xl">
              Nuestro Camino
            </h2>
            <p className="mt-4 text-lg text-noor-text/70">
              Desde nuestros humildes comienzos hasta hoy
            </p>
          </div>
          
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-noor-cream"></div>
            
            <div className="space-y-16">
              {timeline.map((item, index) => (
                <div
                  key={item.year}
                  className={`relative flex items-center gap-8 ${
                    index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                  }`}
                >
                  {/* Content */}
                  <div className={`w-1/2 ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
                    <div className="inline-block rounded-3xl border border-noor-cream bg-white p-8 shadow-sm">
                      <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-noor-gold/20 px-4 py-2">
                        <span className="text-sm font-bold text-noor-gold">{item.year}</span>
                      </div>
                      <h3 className="font-serif text-2xl text-noor-text">{item.title}</h3>
                      <p className="mt-2 text-sm text-noor-text/70">{item.description}</p>
                    </div>
                  </div>
                  
                  {/* Center Dot */}
                  <div className="absolute left-1/2 h-4 w-4 -translate-x-1/2 rounded-full border-4 border-noor-gold bg-white"></div>
                  
                  {/* Spacer */}
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <h2 className="font-serif text-4xl text-noor-text md:text-5xl">
              Nuestros Valores
            </h2>
            <p className="mt-4 text-lg text-noor-text/70">
              Los principios que guían cada decisión que tomamos
            </p>
          </div>
          
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => (
              <div
                key={index}
                className="rounded-3xl border border-noor-cream bg-white/80 p-8 text-center shadow-sm"
              >
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-noor-gold/20">
                  <value.icon className="h-8 w-8 text-noor-gold" />
                </div>
                <h3 className="font-serif text-xl text-noor-text">{value.title}</h3>
                <p className="mt-3 text-sm text-noor-text/70">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <h2 className="font-serif text-4xl text-noor-text md:text-5xl">
              Nuestro Equipo
            </h2>
            <p className="mt-4 text-lg text-noor-text/70">
              Las mentes creativas detrás de Noor Veil
            </p>
          </div>
          
          <div className="grid gap-8 md:grid-cols-3">
            {team.map((member, index) => (
              <div
                key={index}
                className="group overflow-hidden rounded-3xl border border-noor-cream bg-white shadow-sm"
              >
                <div className="aspect-square relative overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                
                <div className="p-8">
                  <h3 className="font-serif text-2xl text-noor-text">{member.name}</h3>
                  <p className="mt-1 text-sm font-medium uppercase tracking-wider text-noor-gold">
                    {member.role}
                  </p>
                  <p className="mt-4 text-sm text-noor-text/70">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Craftsmanship */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="relative aspect-square overflow-hidden rounded-3xl">
              <Image
                src="https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=1200"
                alt="Craftsmanship"
                fill
                className="object-cover"
              />
            </div>
            
            <div>
              <h2 className="font-serif text-4xl text-noor-text md:text-5xl">
                Artesanía con Alma
              </h2>
              
              <p className="mt-6 text-lg leading-relaxed text-noor-text/70">
                Cada pieza de Noor Veil es el resultado de horas de trabajo artesanal. 
                Colaboramos con talleres familiares que han perfeccionado su oficio durante generaciones, 
                asegurando que cada puntada, cada pliegue, cada detalle sea perfecto.
              </p>
              
              <p className="mt-4 text-lg leading-relaxed text-noor-text/70">
                Seleccionamos personalmente cada tejido, desde sedas italianas hasta algodones egipcios, 
                porque creemos que la calidad se siente. No es solo moda, es una inversión en piezas 
                que te acompañarán durante años.
              </p>
              
              <Link
                href="/about/valores"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-noor-gold px-8 py-4 text-sm font-medium uppercase tracking-wider text-noor-text transition hover:bg-noor-taupe"
              >
                Conoce Más Sobre Nuestro Proceso
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-4xl overflow-hidden rounded-3xl bg-gradient-to-br from-noor-gold/20 to-noor-taupe/20 p-12 text-center md:p-16">
          <h2 className="font-serif text-4xl text-noor-text md:text-5xl">
            Sé Parte de Nuestra Historia
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-noor-text/70">
            Únete a miles de mujeres que ya forman parte de la familia Noor Veil
          </p>
          
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/community"
              className="inline-flex items-center gap-2 rounded-full bg-noor-gold px-8 py-4 text-sm font-medium uppercase tracking-wider text-noor-text transition hover:bg-noor-taupe"
            >
              Únete a la Comunidad
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 rounded-full border-2 border-noor-gold bg-transparent px-8 py-4 text-sm font-medium uppercase tracking-wider text-noor-text transition hover:bg-noor-gold/10"
            >
              Explorar Colecciones
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
