import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Política de Privacidad | Noor Veil",
  description: "Política de privacidad y protección de datos de Noor Veil",
}

export default function PrivacyPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="mx-auto max-w-4xl space-y-8">
        <div className="space-y-4 text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-noor-text/60">Legal</p>
          <h1 className="font-serif text-5xl text-noor-text">Política de Privacidad</h1>
          <p className="text-sm text-noor-text/70">Última actualización: {new Date().toLocaleDateString('es-ES')}</p>
        </div>

        <div className="prose prose-lg mx-auto">
          <h2>1. Información que Recopilamos</h2>
          <p>
            En Noor Veil, nos comprometemos a proteger tu privacidad. Recopilamos la siguiente información:
          </p>
          <ul>
            <li><strong>Información de cuenta:</strong> Nombre, email, teléfono y dirección</li>
            <li><strong>Información de pedidos:</strong> Historial de compras y preferencias</li>
            <li><strong>Información técnica:</strong> Dirección IP, tipo de navegador, cookies</li>
          </ul>

          <h2>2. Cómo Usamos tu Información</h2>
          <p>Utilizamos tu información para:</p>
          <ul>
            <li>Procesar y enviar tus pedidos</li>
            <li>Mejorar nuestros productos y servicios</li>
            <li>Enviarte comunicaciones de marketing (si has dado tu consentimiento)</li>
            <li>Cumplir con obligaciones legales</li>
          </ul>

          <h2>3. Protección de Datos</h2>
          <p>
            Implementamos medidas de seguridad técnicas y organizativas para proteger tus datos personales contra acceso no autorizado, pérdida o alteración.
          </p>

          <h2>4. Compartir Información</h2>
          <p>
            No vendemos ni compartimos tu información personal con terceros, excepto:
          </p>
          <ul>
            <li>Proveedores de servicios necesarios para operar nuestro negocio</li>
            <li>Cuando sea requerido por ley</li>
            <li>Con tu consentimiento explícito</li>
          </ul>

          <h2>5. Tus Derechos</h2>
          <p>Tienes derecho a:</p>
          <ul>
            <li>Acceder a tus datos personales</li>
            <li>Rectificar datos inexactos</li>
            <li>Solicitar la eliminación de tus datos</li>
            <li>Oponerte al procesamiento de tus datos</li>
            <li>Portabilidad de datos</li>
          </ul>

          <h2>6. Cookies</h2>
          <p>
            Utilizamos cookies para mejorar tu experiencia de navegación. Puedes configurar tu navegador para rechazar cookies, aunque esto puede afectar la funcionalidad del sitio.
          </p>

          <h2>7. Cambios a esta Política</h2>
          <p>
            Podemos actualizar esta política de privacidad ocasionalmente. Te notificaremos sobre cambios significativos publicando la nueva política en esta página.
          </p>

          <h2>8. Contacto</h2>
          <p>
            Si tienes preguntas sobre esta política de privacidad, contáctanos en:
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
