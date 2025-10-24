import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Inspiración | Noor Veil",
  description: "Descubre la inspiración detrás de Noor Veil",
}

export default function InspirationPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="mx-auto max-w-4xl space-y-12">
        <div className="space-y-4 text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-noor-text/60">Nuestra Inspiración</p>
          <h1 className="font-serif text-5xl text-noor-text">La Luz que nos Guía</h1>
          <p className="text-lg text-noor-text/70">
            Noor Veil nace de la fusión entre tradición y modernidad
          </p>
        </div>

        <div className="prose prose-lg mx-auto">
          <p>
            Nuestra inspiración proviene de la belleza de la modestia, la elegancia atemporal y la fuerza de la mujer musulmana moderna. Cada diseño cuenta una historia, cada prenda es una celebración de la identidad y la fe.
          </p>

          <h2>Raíces Culturales</h2>
          <p>
            Nos inspiramos en la rica herencia islámica, en los patrones geométricos del arte árabe, en los colores del desierto al atardecer, y en la gracia de las mujeres que nos precedieron.
          </p>

          <h2>Diseño Contemporáneo</h2>
          <p>
            Combinamos estas raíces con las tendencias actuales, creando piezas que son tanto tradicionales como vanguardistas, perfectas para la mujer del siglo XXI.
          </p>

          <h2>Comunidad y Empoderamiento</h2>
          <p>
            Cada cliente es parte de nuestra familia. Juntas, celebramos la diversidad, la belleza y la fuerza que viene de vivir con autenticidad y propósito.
          </p>
        </div>
      </div>
    </div>
  )
}
