"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"

const posts = [
  {
    title: "Cómo elegir tu hijab perfecto para cada ocasión",
    excerpt: "Guía práctica con telas recomendadas, estilos de drapeado y consejos para mantener la frescura durante todo el día.",
    image: "https://images.pexels.com/photos/6311673/pexels-photo-6311673.jpeg",
    category: "Styling Tips",
  },
  {
    title: "Estilo modesto para celebraciones nocturnas",
    excerpt: "Paletas de color, texturas y accesorios para destacar en Eid y bodas sin perder comodidad.",
    image: "https://images.pexels.com/photos/5996887/pexels-photo-5996887.jpeg",
    category: "Modest Fashion Trends",
  },
  {
    title: "La comunidad Noor Veil: historias que inspiran",
    excerpt: "Testimonios de mujeres que lideran, crean y tejen redes de apoyo en la comunidad musulmana en España.",
    image: "https://images.pexels.com/photos/6311668/pexels-photo-6311668.jpeg",
    category: "Comunidad",
  },
]

const InspirationTeaser = () => {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-noor-text/60">Del blog</p>
          <h2 className="mt-2 font-serif text-3xl text-noor-text">Historias y guías para inspirarte</h2>
        </div>
        <Link
          href="/inspiration"
          className="text-xs uppercase tracking-[0.35em] text-noor-text transition hover:text-noor-gold"
        >
          Ver todas las publicaciones ↗
        </Link>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {posts.map((post, index) => (
          <motion.article
            key={post.title}
            className="overflow-hidden rounded-3xl border border-noor-cream bg-white shadow-sm transition hover:-translate-y-2 hover:shadow-lg"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: index * 0.05 }}
          >
            <div className="relative h-56">
              <Image src={post.image} alt={post.title} fill className="object-cover" />
            </div>
            <div className="space-y-3 p-6">
              <span className="text-xs uppercase tracking-[0.3em] text-noor-text/50">{post.category}</span>
              <h3 className="font-serif text-xl text-noor-text">{post.title}</h3>
              <p className="text-sm text-noor-text/70">{post.excerpt}</p>
              <Link
                href="/inspiration"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-noor-text transition hover:text-noor-gold"
              >
                Leer más →
              </Link>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

export default InspirationTeaser
