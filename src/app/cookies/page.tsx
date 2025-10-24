import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Política de Cookies | Noor Veil",
  description: "Información sobre el uso de cookies en Noor Veil",
}

export default function CookiesPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="mx-auto max-w-4xl space-y-8">
        <div className="space-y-4 text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-noor-text/60">Legal</p>
          <h1 className="font-serif text-5xl text-noor-text">Política de Cookies</h1>
          <p className="text-sm text-noor-text/70">Última actualización: {new Date().toLocaleDateString('es-ES')}</p>
        </div>

        <div className="prose prose-lg mx-auto">
          <h2>¿Qué son las Cookies?</h2>
          <p>
            Las cookies son pequeños archivos de texto que se almacenan en tu dispositivo cuando visitas un sitio web. Se utilizan ampliamente para hacer que los sitios web funcionen de manera más eficiente y proporcionen información a los propietarios del sitio.
          </p>

          <h2>¿Cómo Usamos las Cookies?</h2>
          <p>
            En Noor Veil utilizamos cookies para:
          </p>
          <ul>
            <li>Mantener tu sesión iniciada</li>
            <li>Recordar tus preferencias (idioma, moneda, etc.)</li>
            <li>Mantener los productos en tu carrito de compras</li>
            <li>Analizar cómo utilizas nuestro sitio web</li>
            <li>Mejorar tu experiencia de navegación</li>
          </ul>

          <h2>Tipos de Cookies que Utilizamos</h2>
          
          <h3>1. Cookies Esenciales</h3>
          <p>
            Estas cookies son necesarias para que el sitio web funcione correctamente. Incluyen cookies que te permiten iniciar sesión en áreas seguras de nuestro sitio web.
          </p>
          <ul>
            <li><strong>Sesión de usuario:</strong> Mantiene tu sesión activa</li>
            <li><strong>Carrito de compras:</strong> Recuerda los productos en tu carrito</li>
            <li><strong>Seguridad:</strong> Protege contra ataques maliciosos</li>
          </ul>

          <h3>2. Cookies de Rendimiento</h3>
          <p>
            Estas cookies nos permiten reconocer y contar el número de visitantes y ver cómo los visitantes se mueven por el sitio web. Esto nos ayuda a mejorar el funcionamiento de nuestro sitio web.
          </p>
          <ul>
            <li><strong>Google Analytics:</strong> Análisis de tráfico y comportamiento</li>
            <li><strong>Vercel Analytics:</strong> Métricas de rendimiento del sitio</li>
          </ul>

          <h3>3. Cookies de Funcionalidad</h3>
          <p>
            Estas cookies permiten que el sitio web recuerde las elecciones que haces y proporcione características mejoradas y más personales.
          </p>
          <ul>
            <li><strong>Preferencias de idioma:</strong> Recuerda tu idioma preferido</li>
            <li><strong>Tema visual:</strong> Guarda tus preferencias de visualización</li>
          </ul>

          <h3>4. Cookies de Marketing</h3>
          <p>
            Estas cookies se utilizan para rastrear a los visitantes en los sitios web con el fin de mostrar anuncios relevantes y atractivos para el usuario individual.
          </p>
          <ul>
            <li><strong>Remarketing:</strong> Muestra anuncios relevantes en otros sitios</li>
            <li><strong>Redes sociales:</strong> Permite compartir contenido en redes sociales</li>
          </ul>

          <h2>Cookies de Terceros</h2>
          <p>
            Utilizamos servicios de terceros que también pueden establecer cookies:
          </p>
          <ul>
            <li><strong>Google Analytics:</strong> Para análisis de tráfico</li>
            <li><strong>Stripe:</strong> Para procesamiento de pagos</li>
            <li><strong>Supabase:</strong> Para autenticación y base de datos</li>
          </ul>

          <h2>Cómo Controlar las Cookies</h2>
          <p>
            Puedes controlar y/o eliminar las cookies como desees. Puedes eliminar todas las cookies que ya están en tu dispositivo y puedes configurar la mayoría de los navegadores para evitar que se coloquen.
          </p>

          <h3>Configuración del Navegador</h3>
          <ul>
            <li><strong>Chrome:</strong> Configuración → Privacidad y seguridad → Cookies</li>
            <li><strong>Firefox:</strong> Opciones → Privacidad y seguridad → Cookies</li>
            <li><strong>Safari:</strong> Preferencias → Privacidad → Cookies</li>
            <li><strong>Edge:</strong> Configuración → Privacidad → Cookies</li>
          </ul>

          <p className="text-sm text-noor-text/70 bg-noor-cream/30 p-4 rounded-lg">
            <strong>Nota:</strong> Si deshabilitas las cookies, es posible que algunas funciones del sitio web no funcionen correctamente.
          </p>

          <h2>Actualizaciones de esta Política</h2>
          <p>
            Podemos actualizar esta política de cookies ocasionalmente para reflejar cambios en las cookies que utilizamos o por otras razones operativas, legales o regulatorias.
          </p>

          <h2>Más Información</h2>
          <p>
            Si tienes preguntas sobre nuestro uso de cookies, contáctanos:
          </p>
          <ul>
            <li>Email: <a href="mailto:noorveil@hotmail.com">noorveil@hotmail.com</a></li>
            <li>Teléfono: <a href="tel:+34642830973">+34 642 830 973</a></li>
          </ul>
        </div>
      </div>
    </div>
  )
}
