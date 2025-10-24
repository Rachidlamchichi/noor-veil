import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Términos y Condiciones | Noor Veil",
  description: "Términos y condiciones de uso de Noor Veil",
}

export default function TermsPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="mx-auto max-w-4xl space-y-8">
        <div className="space-y-4 text-center">
          <p className="text-xs uppercase tracking-[0.35em] text-noor-text/60">Legal</p>
          <h1 className="font-serif text-5xl text-noor-text">Términos y Condiciones</h1>
          <p className="text-sm text-noor-text/70">Última actualización: {new Date().toLocaleDateString('es-ES')}</p>
        </div>

        <div className="prose prose-lg mx-auto">
          <h2>1. Aceptación de los Términos</h2>
          <p>
            Al acceder y utilizar el sitio web de Noor Veil, aceptas estar sujeto a estos términos y condiciones. Si no estás de acuerdo con alguna parte de estos términos, no debes utilizar nuestro sitio web.
          </p>

          <h2>2. Uso del Sitio Web</h2>
          <p>Te comprometes a:</p>
          <ul>
            <li>Proporcionar información precisa y actualizada</li>
            <li>Mantener la confidencialidad de tu cuenta</li>
            <li>No utilizar el sitio para fines ilegales o no autorizados</li>
            <li>No interferir con el funcionamiento del sitio</li>
          </ul>

          <h2>3. Productos y Precios</h2>
          <ul>
            <li>Todos los precios están en euros (€) e incluyen IVA</li>
            <li>Nos reservamos el derecho de modificar precios sin previo aviso</li>
            <li>Las imágenes de productos son representativas y pueden variar ligeramente</li>
            <li>Nos esforzamos por mantener la información de stock actualizada</li>
          </ul>

          <h2>4. Pedidos y Pagos</h2>
          <p>
            Al realizar un pedido, te comprometes a pagar el precio total, incluidos los gastos de envío. Aceptamos los siguientes métodos de pago:
          </p>
          <ul>
            <li>Tarjetas de crédito y débito</li>
            <li>PayPal</li>
            <li>Transferencia bancaria</li>
          </ul>

          <h2>5. Envíos y Entregas</h2>
          <ul>
            <li>Los plazos de entrega son estimados y no garantizados</li>
            <li>No somos responsables de retrasos causados por terceros</li>
            <li>El riesgo de pérdida se transfiere al comprador al momento de la entrega</li>
          </ul>

          <h2>6. Devoluciones y Reembolsos</h2>
          <p>
            Aceptamos devoluciones dentro de los 14 días posteriores a la recepción del pedido. Los productos deben estar sin usar, con etiquetas originales y en su embalaje original.
          </p>
          <p>
            Para más información, consulta nuestra <a href="/returns" className="text-noor-gold hover:underline">política de devoluciones</a>.
          </p>

          <h2>7. Propiedad Intelectual</h2>
          <p>
            Todo el contenido del sitio web, incluidos textos, gráficos, logos, imágenes y software, es propiedad de Noor Veil y está protegido por las leyes de propiedad intelectual.
          </p>

          <h2>8. Limitación de Responsabilidad</h2>
          <p>
            Noor Veil no será responsable de daños indirectos, incidentales o consecuentes que surjan del uso o la imposibilidad de usar nuestros productos o servicios.
          </p>

          <h2>9. Modificaciones</h2>
          <p>
            Nos reservamos el derecho de modificar estos términos en cualquier momento. Los cambios entrarán en vigor inmediatamente después de su publicación en el sitio web.
          </p>

          <h2>10. Ley Aplicable</h2>
          <p>
            Estos términos se rigen por las leyes de España. Cualquier disputa se resolverá en los tribunales de España.
          </p>

          <h2>11. Contacto</h2>
          <p>
            Para preguntas sobre estos términos, contáctanos:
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
