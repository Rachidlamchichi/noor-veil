import type { Metadata } from "next"
import Image from "next/image"

import Breadcrumbs from "@/components/shared/Breadcrumbs"

export const metadata: Metadata = {
  title: "Sobre Noor Veil | Moda modesta premium desde Madrid",
  description:
    "Conoce la historia, valores y comunidad detrás de Noor Veil. Diseñamos hijabs y kaftans responsables que honran tu esencia.",
}

const values = [
  {
    title: "Herencia",
    description:
      "Nos inspiran los patrones andalusíes y la tradición textil del Mediterráneo. Cada pieza honra la historia de nuestras madres y abuelas.",
  },
  {
    title: "Modestia Contemporánea",
    description:
      "Creemos en una elegancia que respeta tu fe y tu estilo. Diseños funcionales para agendas modernas sin renunciar a la sofisticación.",
  },
  {
    title: "Comunidad",
    description:
      "Escuchamos, co-creamos y celebramos junto a mujeres musulmanas de todo el mundo. Esta marca es un espacio seguro para compartir tu luz.",
  },
]

const timeline = [
  {
    year: "2020",
    title: "La chispa",
    description: "Noor Veil nace en Madrid tras años de búsqueda de hijabs premium accesibles para el día a día.",
  },
  {
    year: "2022",
    title: "Primer atelier",
    description: "Abrimos nuestro estudio para atender pedidos personalizados y talleres íntimos de estilismo modesto.",
  },
  {
    year: "2024",
    title: "Colección Ramadán",
    description: "Lanzamos la colección Luz de Eid con tejidos nobres y producción responsable en España y Marruecos.",
  },
]

const AboutPage = () => {
  const breadcrumbs = [
    { label: "Inicio", href: "/" },
    { label: "Sobre Noor Veil" },
  ]

  return (
    <div className="space-y-16 px-6 py-16">
      <Breadcrumbs items={breadcrumbs} />
      <section className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <p className="text-xs uppercase tracking-[0.35em] text-noor-text/60">Nuestra historia</p>
          <h1 className="font-serif text-4xl text-noor-text">Elevando la moda modesta desde el corazón de Madrid</h1>
          <p className="text-sm text-noor-text/70">
            Noor Veil nace para ofrecer hijabs, kaftans y accesorios que reflejen tu identidad con orgullo. Trabajamos con artesanos
            locales en España y Marruecos, empleando tejidos premium y procesos responsables. Cada colección honra la tradición, la
            espiritualidad y la creatividad de las mujeres musulmanas que nos inspiran.
          </p>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-noor-cream bg-white/80 p-6 shadow-sm">
              <h2 className="font-serif text-2xl text-noor-text">Nuestra misión</h2>
              <p className="mt-3 text-sm text-noor-text/70">
                Empoderar a mujeres musulmanas a través de una moda modesta premium accesible, sostenible y profundamente conectada
                con la comunidad.
              </p>
            </div>
            <div className="rounded-3xl border border-noor-cream bg-white/80 p-6 shadow-sm">
              <h2 className="font-serif text-2xl text-noor-text">Nuestro manifiesto</h2>
              <p className="mt-3 text-sm text-noor-text/70">
                Celebramos tu esencia en cada detalle. Diseñamos sin prisas, con transparencia y respeto por la cadena de valor.
              </p>
            </div>
          </div>
        </div>
        <div className="relative h-[520px] overflow-hidden rounded-[2.5rem]">
          <Image
            src="https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=1200"
            alt="Equipo de Noor Veil trabajando en el atelier"
            fill
            className="object-cover"
          />
        </div>
      </section>
      <section className="mx-auto max-w-6xl space-y-10">
        <p className="text-xs uppercase tracking-[0.35em] text-noor-text/60">Nuestros valores</p>
        <div className="grid gap-6 md:grid-cols-3">
          {values.map((value) => (
            <div key={value.title} className="rounded-3xl border border-noor-cream bg-white/80 p-6 shadow-sm">
              <h3 className="font-serif text-xl text-noor-text">{value.title}</h3>
              <p className="mt-3 text-sm text-noor-text/70">{value.description}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-5xl space-y-10">
        <p className="text-xs uppercase tracking-[0.35em] text-noor-text/60">Línea de tiempo</p>
        <div className="space-y-6">
          {timeline.map((item) => (
            <div key={item.year} className="rounded-3xl border border-noor-cream bg-white/70 p-6 shadow-sm">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <span className="text-sm uppercase tracking-[0.3em] text-noor-gold">{item.year}</span>
                <h3 className="font-serif text-2xl text-noor-text">{item.title}</h3>
              </div>
              <p className="mt-3 text-sm text-noor-text/70">{item.description}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-6xl rounded-3xl border border-noor-cream bg-noor-cream/40 p-10 text-center shadow-sm">
        <h2 className="font-serif text-3xl text-noor-text">Queremos construir contigo</h2>
        <p className="mt-3 text-sm text-noor-text/70">
          Noor Veil crece gracias a nuestra comunidad. Escríbenos con tus ideas, colabora como creadora o reserva una asesoría de
          estilismo personalizada.
        </p>
        <div className="mt-6 inline-flex flex-col gap-3 sm:flex-row">
          <a
            href="mailto:noorveil@hotmail.com"
            className="rounded-full bg-noor-gold px-6 py-3 text-xs uppercase tracking-[0.3em] text-noor-text transition hover:bg-noor-taupe/90"
          >
            Escríbenos
          </a>
          <a
            href="https://cal.com/noorveil"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-noor-gold px-6 py-3 text-xs uppercase tracking-[0.3em] text-noor-text transition hover:text-noor-gold"
          >
            Agenda asesoría
          </a>
        </div>
      </section>
    </div>
  )
}

export default AboutPage
