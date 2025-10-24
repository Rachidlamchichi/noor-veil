import type { Metadata } from "next"

import Breadcrumbs from "@/components/shared/Breadcrumbs"

export const metadata: Metadata = {
  title: "Valores Noor Veil | Moda consciente y comunidad",
  description:
    "Conoce los valores que guían Noor Veil: sostenibilidad, herencia cultural, empoderamiento femenino y comunidad musulmana.",
}

const values = [
  {
    title: "Sostenibilidad",
    description:
      "Trabajamos con proveedores certificados, packaging reutilizable y procesos de producción responsables. Cada pieza está pensada para durar.",
    icon: "🌱",
  },
  {
    title: "Herencia Cultural",
    description:
      "Honramos los patrones andalusíes y la tradición textil mediterránea. Cada diseño cuenta una historia de nuestras raíces.",
    icon: "🕌",
  },
  {
    title: "Empoderamiento Femenino",
    description:
      "Colaboramos con artesanas locales y apoyamos proyectos liderados por mujeres musulmanas en España y Marruecos.",
    icon: "💪",
  },
  {
    title: "Comunidad",
    description:
      "Noor Veil es un espacio seguro para compartir, inspirar y crecer juntas. Organizamos eventos, talleres y encuentros.",
    icon: "🤝",
  },
  {
    title: "Calidad Premium Accesible",
    description:
      "Creemos que la moda modesta de calidad debe ser accesible. Precios justos sin comprometer materiales ni diseño.",
    icon: "✨",
  },
  {
    title: "Transparencia",
    description:
      "Compartimos abiertamente nuestros procesos, proveedores y costes. Queremos que conozcas el viaje de cada prenda.",
    icon: "🔍",
  },
]

const ValuesPage = () => {
  const breadcrumbs = [
    { label: "Inicio", href: "/" },
    { label: "Valores" },
  ]

  return (
    <div className="space-y-16 px-6 py-16">
      <Breadcrumbs items={breadcrumbs} />
      <section className="mx-auto max-w-4xl space-y-6 text-center">
        <p className="text-xs uppercase tracking-[0.35em] text-noor-text/60">Nuestros valores</p>
        <h1 className="font-serif text-4xl text-noor-text">Lo que nos mueve cada día</h1>
        <p className="mx-auto max-w-2xl text-sm text-noor-text/70">
          Noor Veil nace de la convicción de que la moda modesta puede ser sostenible, accesible y profundamente conectada
          con nuestra comunidad. Estos son los principios que guían cada decisión.
        </p>
      </section>
      <section className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2 lg:grid-cols-3">
        {values.map((value) => (
          <article key={value.title} className="rounded-3xl border border-noor-cream bg-white/80 p-8 shadow-sm">
            <div className="text-4xl">{value.icon}</div>
            <h2 className="mt-4 font-serif text-2xl text-noor-text">{value.title}</h2>
            <p className="mt-3 text-sm text-noor-text/70">{value.description}</p>
          </article>
        ))}
      </section>
      <section className="mx-auto max-w-6xl rounded-3xl border border-noor-cream bg-noor-cream/40 p-10 text-center shadow-sm">
        <h2 className="font-serif text-3xl text-noor-text">Únete a nuestra comunidad</h2>
        <p className="mt-3 text-sm text-noor-text/70">
          Forma parte de Noor Veil: comparte tus looks, participa en eventos y ayúdanos a construir una marca que nos
          represente a todas.
        </p>
        <div className="mt-6 inline-flex flex-col gap-3 sm:flex-row">
          <a
            href="https://instagram.com/noorveil"
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-noor-gold px-6 py-3 text-xs uppercase tracking-[0.3em] text-noor-text transition hover:bg-noor-taupe/90"
          >
            Síguenos en Instagram
          </a>
          <a
            href="mailto:noorveil@hotmail.com"
            className="rounded-full border border-noor-gold px-6 py-3 text-xs uppercase tracking-[0.3em] text-noor-text transition hover:text-noor-gold"
          >
            Escríbenos
          </a>
        </div>
      </section>
    </div>
  )
}

export default ValuesPage
