"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Star } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"

const reviewSchema = z.object({
  rating: z.number().min(1, "Selecciona una calificación").max(5),
  title: z.string().min(5, "El título debe tener al menos 5 caracteres").max(100),
  comment: z.string().min(20, "El comentario debe tener al menos 20 caracteres").max(1000),
})

type ReviewFormData = z.infer<typeof reviewSchema>

interface ReviewFormProps {
  productId: string
  productName: string
  onSuccess?: () => void
}

export default function ReviewForm({ productId, productName, onSuccess }: ReviewFormProps) {
  const [hoveredRating, setHoveredRating] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
    reset,
  } = useForm<ReviewFormData>({
    resolver: zodResolver(reviewSchema),
    defaultValues: {
      rating: 0,
      title: "",
      comment: "",
    },
  })

  const rating = watch("rating")

  const onSubmit = async (data: ReviewFormData) => {
    setIsSubmitting(true)
    try {
      // TODO: Replace with actual API call
      await new Promise((resolve) => setTimeout(resolve, 1500))
      
      console.log("Review submitted:", { productId, ...data })
      
      toast.success("¡Gracias por tu reseña!", {
        description: "Tu opinión ayuda a otras clientas a tomar mejores decisiones",
      })
      
      reset()
      onSuccess?.()
    } catch (error) {
      toast.error("Error al enviar la reseña", {
        description: "Por favor, inténtalo de nuevo más tarde",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 rounded-3xl border border-noor-cream bg-white/80 p-8">
      <div className="space-y-2">
        <h3 className="font-serif text-2xl text-noor-text">Escribe una reseña</h3>
        <p className="text-sm text-noor-text/70">Comparte tu experiencia con {productName}</p>
      </div>

      {/* Rating */}
      <div className="space-y-2">
        <label className="text-sm font-medium text-noor-text">
          Calificación <span className="text-red-500">*</span>
        </label>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setValue("rating", star, { shouldValidate: true })}
              onMouseEnter={() => setHoveredRating(star)}
              onMouseLeave={() => setHoveredRating(0)}
              className="transition hover:scale-110"
            >
              <Star
                className={`h-8 w-8 ${
                  star <= (hoveredRating || rating)
                    ? "fill-noor-gold text-noor-gold"
                    : "text-noor-text/20"
                }`}
              />
            </button>
          ))}
        </div>
        {errors.rating && <p className="text-xs text-red-500">{errors.rating.message}</p>}
      </div>

      {/* Title */}
      <div className="space-y-2">
        <label htmlFor="title" className="text-sm font-medium text-noor-text">
          Título de la reseña <span className="text-red-500">*</span>
        </label>
        <input
          id="title"
          type="text"
          {...register("title")}
          placeholder="Ej: Calidad excepcional y muy cómodo"
          className="w-full rounded-xl border border-noor-cream bg-white px-4 py-3 text-sm text-noor-text placeholder:text-noor-text/40 focus:border-noor-gold focus:outline-none focus:ring-1 focus:ring-noor-gold"
        />
        {errors.title && <p className="text-xs text-red-500">{errors.title.message}</p>}
      </div>

      {/* Comment */}
      <div className="space-y-2">
        <label htmlFor="comment" className="text-sm font-medium text-noor-text">
          Tu opinión <span className="text-red-500">*</span>
        </label>
        <textarea
          id="comment"
          {...register("comment")}
          rows={5}
          placeholder="Cuéntanos qué te pareció el producto: calidad, ajuste, comodidad..."
          className="w-full rounded-xl border border-noor-cream bg-white px-4 py-3 text-sm text-noor-text placeholder:text-noor-text/40 focus:border-noor-gold focus:outline-none focus:ring-1 focus:ring-noor-gold"
        />
        {errors.comment && <p className="text-xs text-red-500">{errors.comment.message}</p>}
      </div>

      <Button type="submit" size="lg" disabled={isSubmitting} className="w-full">
        {isSubmitting ? "Enviando..." : "Publicar reseña"}
      </Button>

      <p className="text-xs text-noor-text/60">
        Al enviar esta reseña, aceptas nuestros{" "}
        <a href="/terms" className="underline">
          términos y condiciones
        </a>
      </p>
    </form>
  )
}
