import Image from "next/image"
import Link from "next/link"

const feed = [
  {
    image: "https://images.pexels.com/photos/6311624/pexels-photo-6311624.jpeg",
    alt: "Detalle de hijab velvet",
  },
  {
    image: "https://images.pexels.com/photos/6311735/pexels-photo-6311735.jpeg",
    alt: "Hijab terracota en exterior",
  },
  {
    image: "https://images.pexels.com/photos/6311668/pexels-photo-6311668.jpeg",
    alt: "Kaftan bordado",
  },
  {
    image: "https://images.pexels.com/photos/6312215/pexels-photo-6312215.jpeg",
    alt: "Kaftan velvet en boutique",
  },
]

const InstagramFeed = () => {
  return (
    <section className="bg-noor-bg py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col items-center gap-3 text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-noor-text/60">Síguenos en Instagram</p>
          <h2 className="font-serif text-3xl text-noor-text">@noorveil</h2>
          <p className="max-w-xl text-sm text-noor-text/70">
            Comunidad, estilismos reales y behind the scenes de nuestro atelier en Madrid.
          </p>
          <Link
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="mt-4 rounded-full border border-noor-cream px-6 py-3 text-xs uppercase tracking-[0.3em] text-noor-text transition hover:border-noor-gold hover:text-noor-gold"
          >
            Ver Instagram ↗
          </Link>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {feed.map((item) => (
            <div key={item.image} className="relative h-64 overflow-hidden rounded-3xl">
              <Image src={item.image} alt={item.alt} fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default InstagramFeed
