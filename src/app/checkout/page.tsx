"use client"

import { useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"

import { Button } from "@/components/ui/button"

const steps = ["Información", "Envío", "Pago"] as const

const checkoutSchema = z.object({
  fullName: z.string().min(2, "Introduce tu nombre completo"),
  email: z.string().email("Introduce un correo válido"),
  phone: z.string().min(9, "Incluye tu número con prefijo"),
  country: z.string().min(2, "Selecciona tu país"),
  address: z.string().min(5, "Introduce tu dirección"),
  city: z.string().min(2, "Introduce tu ciudad"),
  postalCode: z.string().min(4, "Código postal inválido"),
  deliveryNotes: z.string().optional(),
  cardNumber: z.string().min(12, "Número de tarjeta inválido"),
  expiry: z.string().regex(/^(0[1-9]|1[0-2])\/[0-9]{2}$/u, "Formato MM/AA"),
  cvc: z.string().regex(/^[0-9]{3,4}$/u, "CVC inválido"),
})

type CheckoutFormValues = z.infer<typeof checkoutSchema>

const stepFieldGroups: (keyof CheckoutFormValues)[][] = [
  ["fullName", "email", "phone", "country"],
  ["address", "city", "postalCode", "deliveryNotes"],
  ["cardNumber", "expiry", "cvc"],
]

const CheckoutPage = () => {
  const router = useRouter()
  const [activeStep, setActiveStep] = useState(0)
  const {
    register,
    handleSubmit,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      country: "",
      address: "",
      city: "",
      postalCode: "",
      deliveryNotes: "",
      cardNumber: "",
      expiry: "",
      cvc: "",
    },
    mode: "onTouched",
  })

  const currentFields = useMemo(() => stepFieldGroups[activeStep], [activeStep])

  const goNext = async () => {
    const valid = await trigger(currentFields)
    if (valid) {
      setActiveStep((step) => Math.min(step + 1, steps.length - 1))
    }
  }

  const goBack = () => setActiveStep((step) => Math.max(step - 1, 0))

  const onSubmit = async (values: CheckoutFormValues) => {
    console.log("Checkout submit", values)
    router.push("/checkout/success")
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="mx-auto max-w-4xl space-y-10 px-6 py-16">
      <div className="space-y-3 text-center">
        <p className="text-xs uppercase tracking-[0.35em] text-noor-text/60">Checkout</p>
        <h1 className="font-serif text-4xl text-noor-text">Completa tu pedido</h1>
        <p className="mx-auto max-w-2xl text-sm text-noor-text/70">
          Protegemos tus datos y garantizamos procesos de pago seguros. Puedes usar Stripe, PayPal o Bizum (próximamente).
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-6 text-xs uppercase tracking-[0.3em] text-noor-text/50">
        {steps.map((step, index) => (
          <div key={step} className={`flex items-center gap-3 ${index === activeStep ? "text-noor-text" : ""}`}>
            <span
              className={`flex h-8 w-8 items-center justify-center rounded-full border ${
                index <= activeStep ? "border-noor-gold bg-noor-gold text-noor-text" : "border-noor-cream"
              }`}
            >
              {index + 1}
            </span>
            <span>{step}</span>
          </div>
        ))}
      </div>
      <div className="rounded-3xl border border-noor-cream bg-white/80 p-8 shadow-sm backdrop-blur">
        {activeStep === 0 && (
          <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Nombre completo" error={errors.fullName?.message}>
                <input
                  {...register("fullName")}
                  className="w-full rounded-full border border-noor-cream px-5 py-3 text-noor-text"
                  placeholder="Amina Rahman"
                />
              </Field>
              <Field label="Email" error={errors.email?.message}>
                <input
                  {...register("email")}
                  className="w-full rounded-full border border-noor-cream px-5 py-3 text-noor-text"
                  placeholder="amina@email.com"
                  type="email"
                />
              </Field>
              <Field label="Teléfono" error={errors.phone?.message}>
                <input
                  {...register("phone")}
                  className="w-full rounded-full border border-noor-cream px-5 py-3 text-noor-text"
                  placeholder="+34 600 000 000"
                />
              </Field>
              <Field label="País" error={errors.country?.message}>
                <input
                  {...register("country")}
                  className="w-full rounded-full border border-noor-cream px-5 py-3 text-noor-text"
                  placeholder="España"
                />
              </Field>
            </div>
          </div>
        )}
        {activeStep === 1 && (
          <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Dirección" error={errors.address?.message}>
                <input
                  {...register("address")}
                  className="w-full rounded-full border border-noor-cream px-5 py-3 text-noor-text"
                  placeholder="Calle Primavera 12"
                />
              </Field>
              <Field label="Ciudad" error={errors.city?.message}>
                <input
                  {...register("city")}
                  className="w-full rounded-full border border-noor-cream px-5 py-3 text-noor-text"
                  placeholder="Madrid"
                />
              </Field>
              <Field label="Código postal" error={errors.postalCode?.message}>
                <input
                  {...register("postalCode")}
                  className="w-full rounded-full border border-noor-cream px-5 py-3 text-noor-text"
                  placeholder="28010"
                />
              </Field>
              <Field label="Notas de entrega" error={errors.deliveryNotes?.message}>
                <input
                  {...register("deliveryNotes")}
                  className="w-full rounded-full border border-noor-cream px-5 py-3 text-noor-text"
                  placeholder="Portería disponible de 9 a 18h"
                />
              </Field>
            </div>
          </div>
        )}
        {activeStep === 2 && (
          <div className="space-y-6">
            <div className="space-y-3 rounded-2xl border border-noor-cream/80 bg-noor-cream/40 p-5 text-sm text-noor-text/70">
              <p>Pagos seguros gestionados por Stripe.</p>
              <p>No almacenamos los datos de tu tarjeta. Próximamente Bizum y Klarna.</p>
            </div>
            <Field label="Número de tarjeta" error={errors.cardNumber?.message}>
              <input
                {...register("cardNumber")}
                className="w-full rounded-full border border-noor-cream px-5 py-3 text-noor-text"
                placeholder="0000 0000 0000 0000"
                inputMode="numeric"
                autoComplete="cc-number"
              />
            </Field>
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Fecha de caducidad" error={errors.expiry?.message}>
                <input
                  {...register("expiry")}
                  className="w-full rounded-full border border-noor-cream px-5 py-3 text-noor-text"
                  placeholder="MM/AA"
                  autoComplete="cc-exp"
                />
              </Field>
              <Field label="CVC" error={errors.cvc?.message}>
                <input
                  {...register("cvc")}
                  className="w-full rounded-full border border-noor-cream px-5 py-3 text-noor-text"
                  placeholder="123"
                  autoComplete="cc-csc"
                  inputMode="numeric"
                />
              </Field>
            </div>
          </div>
        )}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-between">
          <Button variant="secondary" size="lg" type="button" onClick={goBack} disabled={activeStep === 0}>
            Volver
          </Button>
          {activeStep < steps.length - 1 ? (
            <Button size="lg" type="button" onClick={goNext}>
              Continuar
            </Button>
          ) : (
            <Button size="lg" type="submit" disabled={isSubmitting}>
              Confirmar pedido
            </Button>
          )}
        </div>
      </div>
    </form>
  )
}

export default CheckoutPage

interface FieldProps {
  label: string
  error?: string
  children: React.ReactNode
}

const Field = ({ label, error, children }: FieldProps) => {
  return (
    <label className="space-y-2 text-sm text-noor-text/70">
      <span className="flex items-center justify-between">
        <span>{label}</span>
        {error && <span className="text-xs text-red-500">{error}</span>}
      </span>
      {children}
    </label>
  )
}
