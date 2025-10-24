"use client"

import Link from "next/link"
import { motion } from "framer-motion"

import { featuredProducts } from "@/lib/products"
import ProductCard from "@/components/shop/ProductCard"

const FeaturedCollection = () => {
  const products = featuredProducts.slice(0, 4)

  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-noor-text/60">Selección Noor Veil</p>
          <h2 className="mt-2 font-serif text-3xl text-noor-text">Colección destacada</h2>
          <p className="mt-3 max-w-xl text-sm text-noor-text/70">
            Drapeados etéreos, bordados artesanales y paleta de tonos tierra. Eleva tu guardarropa con piezas pensadas para durar.
          </p>
        </div>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-noor-text transition hover:text-noor-gold"
        >
          Ver toda la colección ↗
        </Link>
      </div>
      <motion.div
        className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={{
          hidden: {},
          show: {
            transition: {
              staggerChildren: 0.1,
            },
          },
        }}
      >
        {products.map((product) => (
          <motion.div
            key={product.id}
            variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } }}
          >
            <ProductCard product={product} />
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

export default FeaturedCollection
