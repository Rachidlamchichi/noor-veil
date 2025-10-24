import type { Metadata } from "next"

import Breadcrumbs from "@/components/shared/Breadcrumbs"

export const metadata: Metadata = {
  title: "FAQ | Noor Veil",
  description: "Preguntas frecuentes sobre productos, envíos, tallas y cuidado de tus piezas Noor Veil.",
}

const faqs = [
  {
    question: "¿Cómo elijo mi talla de hijab?",
    answer:
      "Nuestros hijabs son talla única (aprox. 180x70cm) y se adaptan a diferentes estilos de drapeado. Si necesitas asesoría personalizada, escríbenos y te ayudamos a elegir.",
  },
  {
    question: "¿Los kaftans son talla única?",
    answer:
      "Los kaftans están disponibles en tallas S, M, L y XL. Consulta nuestra guía de tallas en cada producto para encontrar tu ajuste perfecto.",
  },
  {
    question: "¿Cómo cuido mis piezas Noor Veil?",
    answer:
      "Recomendamos lavado a mano o en ciclo delicado con agua fría. Seca al aire y plancha a baja temperatura si es necesario. Cada producto incluye instrucciones específicas de cuidado.",
  },
  {
    question: "¿Hacéis envíos internacionales?",
    answer:
      "Sí, enviamos a toda la Unión Europea. Los plazos de entrega son de 5-7 días laborables. Próximamente ampliaremos a más países.",
  },
  {
    question: "¿Puedo cambiar o devolver un producto?",
    answer:
      "Tienes 30 días desde la recepción para devolver o cambiar cualquier artículo sin usar y con etiquetas originales. El proceso es sencillo desde tu cuenta.",
  },
  {
    question: "¿Qué es Noor Veil Plus?",
    answer:
      "Es nuestro programa de fidelidad. Los miembros disfrutan de envío gratuito, acceso anticipado a lanzamientos y eventos exclusivos. Puedes unirte desde tu cuenta.",
  },
  {
    question: "¿Organizáis talleres o eventos?",
    answer:
      "Sí, organizamos talleres de drapeado, encuentros de comunidad y eventos privados en Madrid y Barcelona. Síguenos en Instagram para estar al día.",
  },
  {
    question: "¿Trabajáis con artesanas locales?",
    answer:
      "Colaboramos con artesanas en España y Marruecos. Parte de nuestros bordados y acabados son hechos a mano por mujeres de la comunidad.",
  },
]

const FaqPage = () => {
  const breadcrumbs = [
    { label: "Inicio", href: "/" },
    { label: "FAQ" },
  ]

  return (
    <div className="mx-auto max-w-4xl space-y-10 px-6 py-16">
      <Breadcrumbs items={breadcrumbs} />
      <div className="space-y-3">
        <p className="text-xs uppercase tracking-[0.35em] text-noor-text/60">Preguntas frecuentes</p>
        <h1 className="font-serif text-4xl text-noor-text">¿Tienes dudas?</h1>
        <p className="text-sm text-noor-text/70">
          Aquí encontrarás respuestas a las preguntas más comunes. Si necesitas más ayuda, escríbenos a{" "}
          <a href="mailto:noorveil@hotmail.com" className="underline">
            noorveil@hotmail.com
          </a>
        </p>
      </div>
      <div className="space-y-4">
        {faqs.map((faq) => (
          <details
            key={faq.question}
            className="group rounded-3xl border border-noor-cream bg-white/80 p-6 shadow-sm transition hover:border-noor-gold"
          >
            <summary className="cursor-pointer font-serif text-xl text-noor-text">
              {faq.question}
            </summary>
            <p className="mt-3 text-sm text-noor-text/70">{faq.answer}</p>
          </details>
        ))}
      </div>
      <div className="rounded-3xl border border-noor-cream bg-noor-cream/40 p-8 text-center">
        <h2 className="font-serif text-2xl text-noor-text">¿No encuentras lo que buscas?</h2>
        <p className="mt-2 text-sm text-noor-text/70">
          Nuestro equipo está disponible para ayudarte con cualquier consulta.
        </p>
        <a
          href="mailto:noorveil@hotmail.com"
          className="mt-4 inline-flex rounded-full bg-noor-gold px-6 py-3 text-xs uppercase tracking-[0.3em] text-noor-text transition hover:bg-noor-taupe/90"
        >
          Contactar
        </a>
      </div>
    </div>
  )
}

export default FaqPage
