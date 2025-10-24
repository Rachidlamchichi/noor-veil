import { BadgeCheck, PackageCheck, Users2 } from "lucide-react"

const values = [
  {
    icon: BadgeCheck,
    title: "Calidad Premium",
    description: "Tejidos nobles que respetan tu piel y perduran en el tiempo.",
  },
  {
    icon: PackageCheck,
    title: "Envío Cuidado",
    description: "Península 24-48h con empaques reutilizables y libres de plástico.",
  },
  {
    icon: Users2,
    title: "Comunidad",
    description: "Por y para mujeres que viven su fe con orgullo y estilo propio.",
  },
]

const ValuesSection = () => {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="text-center">
        <p className="text-xs uppercase tracking-[0.35em] text-noor-text/60">Nuestro Compromiso</p>
        <h2 className="mt-3 font-serif text-3xl text-noor-text">Diseñado con intención</h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-noor-text/70">
          Noor Veil nace del corazón de nuestra comunidad. Cada prenda honra tu espiritualidad, tu ritmo cotidiano y tus momentos de celebración.
        </p>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {values.map((value) => {
          const Icon = value.icon
          return (
            <div
              key={value.title}
              className="rounded-3xl border border-noor-cream bg-white/80 p-8 text-center shadow-sm backdrop-blur transition hover:-translate-y-2 hover:shadow-lg"
            >
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-noor-gold/30 text-noor-text">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 font-serif text-xl text-noor-text">{value.title}</h3>
              <p className="mt-3 text-sm text-noor-text/70">{value.description}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default ValuesSection
