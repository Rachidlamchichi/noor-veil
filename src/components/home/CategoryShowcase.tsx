"use client"

import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"

const categories = [
  {
    title: "Hijabs Esenciales",
    href: "/shop/hijabs",
    description: "Jersey, chiffon y seda con drapeado impecable.",
    image: "https://images.pexels.com/photos/6311644/pexels-photo-6311644.jpeg",
  },
  {
    title: "Kaftans de Celebración",
    href: "/shop/kaftans",
    description: "Silhuetas fluidas con bordados inspirados en Al-Ándalus.",
    image: "https://images.pexels.com/photos/5996885/pexels-photo-5996885.jpeg",
  },
]

const CategoryShowcase = () => {
  return (
    <section className="bg-noor-cream/40 py-20">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 lg:flex-row">
        {categories.map((category, index) => (
          <motion.div
            key={category.title}
            className="relative flex-1 overflow-hidden rounded-[2.5rem] border border-noor-cream bg-white shadow-xl"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <div className="relative h-[420px]">
              <Image src={category.image} alt={category.title} fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-10 text-white">
                <h3 className="font-serif text-3xl">{category.title}</h3>
                <p className="mt-2 text-sm text-white/80">{category.description}</p>
                <Link
                  href={category.href}
                  className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-white/90 transition hover:text-noor-gold"
                >
                  Explorar →
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default CategoryShowcase
