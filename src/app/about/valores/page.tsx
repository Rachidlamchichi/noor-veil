import { Metadata } from "next"
import { Heart, Shield, Sparkles, Users } from "lucide-react"

export const metadata: Metadata = {
  title: "Nuestros Valores | Noor Veil",
  description: "Los valores que guían cada decisión en Noor Veil",
}

export default function ValoresPage() {
  const valores = [
    {
      icon: Heart,
      title: "Autenticidad",
      description: "Creemos en la belleza de ser auténtica. Cada diseño refleja nuestra verdad y respeta la tuya.",
    },
    {
      icon: Shield,
      title: "Calidad",
      description: "Utilizamos solo los mejores materiales y técnicas artesanales para garantizar prendas duraderas.",
    },
    {
      icon: Sparkles,
      title: "Elegancia",
      description: "La modestia y la elegancia van de la mano. Cada pieza está diseñada para realzar tu belleza natural.",
    },
    {
      icon: Users,
      title: "Comunidad",
      description: "Somos más que una marca, somos una familia que se apoya y celebra junta.",
    },
  ]

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="mx-auto max-w-6xl space-y-16">
        <div className="space-y-4 text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-noor-text/60">Nuestros Valores</p>
          <h1 className="font-serif text-5xl text-noor-text">Lo que nos Define</h1>
          <p className="mx-auto max-w-2xl text-lg text-noor-text/70">
            Estos son los principios que guían cada decisión, cada diseño y cada interacción en Noor Veil
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {valores.map((valor, index) => (
            <div
              key={index}
              className="group rounded-3xl border border-noor-cream bg-white/80 p-8 transition hover:border-noor-gold hover:shadow-lg"
            >
              <div className="mb-4 inline-flex rounded-2xl bg-noor-cream p-4 transition group-hover:bg-noor-gold/20">
                <valor.icon className="h-8 w-8 text-noor-gold" />
              </div>
              <h3 className="mb-3 font-serif text-2xl text-noor-text">{valor.title}</h3>
              <p className="text-noor-text/70">{valor.description}</p>
            </div>
          ))}
        </div>

        <div className="rounded-3xl bg-gradient-to-br from-noor-gold/10 to-noor-cream p-12 text-center">
          <h2 className="mb-4 font-serif text-3xl text-noor-text">Nuestro Compromiso</h2>
          <p className="mx-auto max-w-2xl text-lg text-noor-text/70">
            Nos comprometemos a mantener estos valores en cada aspecto de nuestro negocio, desde el diseño hasta el servicio al cliente. Tu confianza es nuestro mayor tesoro.
          </p>
        </div>
      </div>
    </div>
  )
}
