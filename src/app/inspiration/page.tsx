import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"

import Breadcrumbs from "@/components/shared/Breadcrumbs"

export const metadata: Metadata = {
  title: "Inspiration Noor Veil | Historias, guías y eventos modest wear",
  description:
    "Explora artículos, entrevistas y eventos de la comunidad Noor Veil. Inspírate con estilismos modest wear y rituales de cuidado.",
}

const articles = [
  {
    title: "Guía de hijabs para cada ocasión",
    excerpt:
      "Descubre cómo elegir el tejido perfecto, el drapeado y los accesorios para tus looks diarios, de trabajo o celebraciones nocturnas.",
    category: "Styling Tips",
    image: "https://images.pexels.com/photos/6311673/pexels-photo-6311673.jpeg",
    href: "/inspiration/guia-hijabs",
  },
  {
    title: "Kaftans para Eid: siluetas y colores",
    excerpt:
      "Bordados artesanales, tonos joya y capas ligeras. Te mostramos cómo combinar kaftans Noor Veil con tus accesorios favoritos.",
    category: "Editorial",
    image: "https://images.pexels.com/photos/5996887/pexels-photo-5996887.jpeg",
    href: "/inspiration/kaftans-eid",
  },
  {
    title: "Historias Noor: comunidad que inspira",
    excerpt:
      "Conversamos con mujeres que lideran proyectos sociales, creativos y espirituales en la comunidad musulmana en España.",
    category: "Comunidad",
    image: "https://images.pexels.com/photos/6311668/pexels-photo-6311668.jpeg",
    href: "/inspiration/comunidad-noor",
  },
]

const quickLinks = [
  { label: "Tendencias modestas", href: "/inspiration/tendencias-moda" },
  { label: "Guías de drapeado", href: "/inspiration/guias-drapeado" },
  { label: "Consejos de cuidado", href: "/inspiration/consejos-cuidado" },
  { label: "Historias de clientas", href: "/inspiration/historias-clientas" },
]

const InspirationPage = () => {
  const breadcrumbs = [
    { label: "Inicio", href: "/" },
    { label: "Inspiration" },
  ]

  return (
    <div className="space-y-16 px-6 py-16">
      <Breadcrumbs items={breadcrumbs} />
      <section className="mx-auto max-w-6xl space-y-6 text-center">
        <p className="text-xs uppercase tracking-[0.35em] text-noor-text/60">Revista Noor Veil</p>
        <h1 className="font-serif text-4xl text-noor-text">Historias, guías y conversaciones desde nuestra comunidad</h1>
        <p className="mx-auto max-w-3xl text-sm text-noor-text/70">
          Inspírate con estilismos modest wear, rituales de cuidado y charlas con mujeres que tejen redes de apoyo alrededor del mundo.
          Suscríbete a la newsletter para recibir artículos exclusivos cada mes.
        </p>
        <Link
          href="/newsletter"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-noor-text transition hover:text-noor-gold"
        >
          Suscribirme →
        </Link>
      </section>
      <section className="mx-auto max-w-6xl grid gap-6 md:grid-cols-3">
        {articles.map((article) => (
          <article key={article.title} className="overflow-hidden rounded-3xl border border-noor-cream bg-white/80 shadow-sm">
            <div className="relative h-56">
              <Image src={article.image} alt={article.title} fill className="object-cover" />
            </div>
            <div className="space-y-3 p-6 text-left">
              <span className="text-xs uppercase tracking-[0.3em] text-noor-text/50">{article.category}</span>
              <h2 className="font-serif text-2xl text-noor-text">{article.title}</h2>
              <p className="text-sm text-noor-text/70">{article.excerpt}</p>
              <Link
                href={article.href}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-noor-text transition hover:text-noor-gold"
              >
                Leer artículo →
              </Link>
            </div>
          </article>
        ))}
      </section>
      <section className="mx-auto max-w-6xl grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
        <div className="space-y-4 rounded-3xl border border-noor-cream bg-white/80 p-6 shadow-sm">
          <h2 className="font-serif text-2xl text-noor-text">Descubre más</h2>
          <p className="text-sm text-noor-text/70">
            Seleccionamos artículos según tus intereses: rituales de autocuidado, moda consciente y entrevistas a creadoras musulmanas.
          </p>
          <ul className="space-y-3 text-sm text-noor-text/70">
            {quickLinks.map((link) => (
              <li key={link.label}>
                <Link href={link.href} className="hover:text-noor-gold">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-noor-cream bg-noor-cream/40 p-6 text-noor-text">
            <h3 className="font-serif text-xl">Suscríbete</h3>
            <p className="mt-3 text-sm text-noor-text/70">
              Recibe guías exclusivas, lanzamientos y eventos privados de Noor Veil cada mes.
            </p>
            <Link
              href="/newsletter"
              className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-noor-text transition hover:text-noor-gold"
            >
              Newsletter →
            </Link>
          </div>
          <div className="rounded-3xl border border-noor-cream bg-white/80 p-6 shadow-sm">
            <h3 className="font-serif text-xl text-noor-text">Próximos eventos</h3>
            <ul className="mt-3 space-y-3 text-sm text-noor-text/70">
              <li>
                Taller de drapeado sin alfileres — Madrid, 15 de noviembre
              </li>
              <li>
                Charla virtual: Moda consciente para Ramadan — 30 de noviembre
              </li>
              <li>
                Encuentro comunidad Noor Veil — Barcelona, 12 de diciembre
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}

export default InspirationPage
