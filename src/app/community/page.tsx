import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Users, Calendar, MessageCircle, Heart, Instagram, Facebook, Mail } from "lucide-react"

export const metadata: Metadata = {
  title: "Comunidad | Noor Veil",
  description: "Únete a nuestra comunidad global de mujeres musulmanas modernas. Eventos, talleres y conexiones auténticas.",
}

const events = [
  {
    id: 1,
    title: "Taller de Estilismo Modesto",
    date: "15 Nov 2025",
    time: "18:00 - 20:00",
    location: "Madrid, España",
    type: "Presencial",
    image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=800",
    description: "Aprende a combinar piezas y crear looks únicos con nuestra estilista experta.",
    spots: "12 plazas disponibles",
  },
  {
    id: 2,
    title: "Iftar Comunitario",
    date: "20 Nov 2025",
    time: "19:30 - 22:00",
    location: "Barcelona, España",
    type: "Presencial",
    image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=800",
    description: "Comparte la mesa con otras hermanas de la comunidad Noor Veil.",
    spots: "30 plazas disponibles",
  },
  {
    id: 3,
    title: "Webinar: Moda Sostenible",
    date: "25 Nov 2025",
    time: "20:00 - 21:00",
    location: "Online",
    type: "Virtual",
    image: "https://images.unsplash.com/photo-1591035897819-f4bdf739f446?w=800",
    description: "Descubre cómo construir un armario sostenible y consciente.",
    spots: "Ilimitado",
  },
]

const testimonials = [
  {
    name: "Amina K.",
    location: "Madrid",
    image: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=400",
    text: "Noor Veil no es solo una marca, es una familia. He conocido a mujeres increíbles en sus eventos y he aprendido tanto sobre estilo y confianza.",
    rating: 5,
  },
  {
    name: "Fatima R.",
    location: "Barcelona",
    image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=400",
    text: "Los talleres de estilismo cambiaron mi forma de vestir. Ahora me siento más segura y auténtica con cada outfit que creo.",
    rating: 5,
  },
  {
    name: "Layla M.",
    location: "Valencia",
    image: "https://images.unsplash.com/photo-1591035897819-f4bdf739f446?w=400",
    text: "La comunidad de Noor Veil es un espacio seguro donde puedo ser yo misma. Las conexiones que he hecho aquí son invaluables.",
    rating: 5,
  },
]

const benefits = [
  {
    icon: Calendar,
    title: "Eventos Exclusivos",
    description: "Acceso prioritario a talleres, desfiles y encuentros comunitarios.",
  },
  {
    icon: Users,
    title: "Networking",
    description: "Conecta con mujeres musulmanas emprendedoras y creativas de todo el mundo.",
  },
  {
    icon: MessageCircle,
    title: "Grupo Privado",
    description: "Únete a nuestro grupo de WhatsApp/Telegram exclusivo para miembros.",
  },
  {
    icon: Heart,
    title: "Descuentos Especiales",
    description: "Ofertas exclusivas y acceso anticipado a nuevas colecciones.",
  },
]

export default function CommunityPage() {
  return (
    <div className="min-h-screen bg-noor-bg">
      {/* Hero Section */}
      <section className="relative h-[70vh] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=1920"
          alt="Noor Veil Community"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-noor-bg"></div>
        
        <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-white">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-2 backdrop-blur-sm">
            <Users className="h-4 w-4" />
            <span className="text-sm uppercase tracking-wider">+10,000 Miembros</span>
          </div>
          
          <h1 className="font-serif text-6xl leading-tight md:text-7xl">
            Nuestra Comunidad
          </h1>
          
          <p className="mt-6 max-w-2xl text-xl text-white/90">
            Más que clientas, sois hermanas. Únete a una comunidad global de mujeres que se apoyan y celebran juntas
          </p>
          
          <Link
            href="#join"
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-medium uppercase tracking-wider text-noor-text transition hover:bg-noor-gold"
          >
            Únete Ahora
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Stats Section */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 md:grid-cols-4">
            <div className="rounded-3xl border border-noor-cream bg-white/80 p-8 text-center shadow-sm">
              <div className="font-serif text-5xl text-noor-gold">10K+</div>
              <p className="mt-2 text-sm uppercase tracking-wider text-noor-text/60">Miembros</p>
            </div>
            <div className="rounded-3xl border border-noor-cream bg-white/80 p-8 text-center shadow-sm">
              <div className="font-serif text-5xl text-noor-gold">15</div>
              <p className="mt-2 text-sm uppercase tracking-wider text-noor-text/60">Países</p>
            </div>
            <div className="rounded-3xl border border-noor-cream bg-white/80 p-8 text-center shadow-sm">
              <div className="font-serif text-5xl text-noor-gold">50+</div>
              <p className="mt-2 text-sm uppercase tracking-wider text-noor-text/60">Eventos al Año</p>
            </div>
            <div className="rounded-3xl border border-noor-cream bg-white/80 p-8 text-center shadow-sm">
              <div className="font-serif text-5xl text-noor-gold">98%</div>
              <p className="mt-2 text-sm uppercase tracking-wider text-noor-text/60">Satisfacción</p>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12">
            <h2 className="font-serif text-4xl text-noor-text md:text-5xl">
              Próximos Eventos
            </h2>
            <p className="mt-4 text-lg text-noor-text/70">
              Talleres, encuentros y experiencias únicas para nuestra comunidad
            </p>
          </div>
          
          <div className="grid gap-8 md:grid-cols-3">
            {events.map((event) => (
              <div
                key={event.id}
                className="group overflow-hidden rounded-3xl border border-noor-cream bg-white shadow-sm transition hover:shadow-xl"
              >
                <div className="aspect-[4/3] relative overflow-hidden">
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute right-4 top-4 rounded-full bg-noor-gold px-4 py-2 text-xs font-medium uppercase tracking-wider text-noor-text">
                    {event.type}
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="mb-3 flex items-center gap-3 text-xs uppercase tracking-wider text-noor-text/60">
                    <Calendar className="h-4 w-4" />
                    <span>{event.date}</span>
                    <span>•</span>
                    <span>{event.time}</span>
                  </div>
                  
                  <h3 className="font-serif text-2xl text-noor-text">
                    {event.title}
                  </h3>
                  
                  <p className="mt-2 text-sm text-noor-text/70">
                    {event.description}
                  </p>
                  
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs text-noor-text/60">{event.location}</span>
                    <span className="text-xs font-medium text-noor-gold">{event.spots}</span>
                  </div>
                  
                  <button className="mt-6 w-full rounded-full bg-noor-gold px-6 py-3 text-sm font-medium uppercase tracking-wider text-noor-text transition hover:bg-noor-taupe">
                    Reservar Plaza
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <Link
              href="/events"
              className="inline-flex items-center gap-2 text-sm font-medium uppercase tracking-wider text-noor-gold transition hover:gap-3"
            >
              Ver Todos los Eventos
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <h2 className="font-serif text-4xl text-noor-text md:text-5xl">
              Beneficios de la Comunidad
            </h2>
            <p className="mt-4 text-lg text-noor-text/70">
              Lo que obtienes al unirte a Noor Veil Community
            </p>
          </div>
          
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="rounded-3xl border border-noor-cream bg-white/80 p-8 text-center shadow-sm"
              >
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-noor-gold/20">
                  <benefit.icon className="h-8 w-8 text-noor-gold" />
                </div>
                <h3 className="font-serif text-xl text-noor-text">{benefit.title}</h3>
                <p className="mt-3 text-sm text-noor-text/70">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 text-center">
            <h2 className="font-serif text-4xl text-noor-text md:text-5xl">
              Voces de la Comunidad
            </h2>
            <p className="mt-4 text-lg text-noor-text/70">
              Lo que dicen nuestras hermanas
            </p>
          </div>
          
          <div className="grid gap-8 md:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="rounded-3xl border border-noor-cream bg-white/80 p-8 shadow-sm"
              >
                <div className="mb-4 flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Heart key={i} className="h-5 w-5 fill-noor-gold text-noor-gold" />
                  ))}
                </div>
                
                <p className="text-sm italic text-noor-text/70">
                  "{testimonial.text}"
                </p>
                
                <div className="mt-6 flex items-center gap-4">
                  <div className="relative h-12 w-12 overflow-hidden rounded-full">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-medium text-noor-text">{testimonial.name}</p>
                    <p className="text-xs text-noor-text/60">{testimonial.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Media */}
      <section className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-noor-gold/20 to-noor-taupe/20 p-12 text-center md:p-16">
            <h2 className="font-serif text-4xl text-noor-text md:text-5xl">
              Síguenos en Redes
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-noor-text/70">
              Únete a la conversación y comparte tu estilo con #NoorVeilStyle
            </p>
            
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a
                href="https://instagram.com/noorveil"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-noor-text bg-white px-6 py-3 text-sm font-medium text-noor-text transition hover:bg-noor-text hover:text-white"
              >
                <Instagram className="h-5 w-5" />
                Instagram
              </a>
              <a
                href="https://facebook.com/noorveil"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-noor-text bg-white px-6 py-3 text-sm font-medium text-noor-text transition hover:bg-noor-text hover:text-white"
              >
                <Facebook className="h-5 w-5" />
                Facebook
              </a>
              <a
                href="/newsletter"
                className="inline-flex items-center gap-2 rounded-full border-2 border-noor-text bg-white px-6 py-3 text-sm font-medium text-noor-text transition hover:bg-noor-text hover:text-white"
              >
                <Mail className="h-5 w-5" />
                Newsletter
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Join */}
      <section id="join" className="px-6 pb-24">
        <div className="mx-auto max-w-4xl overflow-hidden rounded-3xl border border-noor-cream bg-white p-12 text-center shadow-xl md:p-16">
          <h2 className="font-serif text-4xl text-noor-text md:text-5xl">
            Únete a la Familia
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-noor-text/70">
            Crea tu cuenta y forma parte de una comunidad global de mujeres que se apoyan y celebran juntas
          </p>
          
          <Link
            href="/signup"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-noor-gold px-8 py-4 text-sm font-medium uppercase tracking-wider text-noor-text transition hover:bg-noor-taupe"
          >
            Crear Cuenta Gratis
            <ArrowRight className="h-4 w-4" />
          </Link>
          
          <p className="mt-6 text-sm text-noor-text/60">
            ¿Ya tienes cuenta?{" "}
            <Link href="/" className="font-medium text-noor-gold hover:underline">
              Inicia sesión aquí
            </Link>
          </p>
        </div>
      </section>
    </div>
  )
}
