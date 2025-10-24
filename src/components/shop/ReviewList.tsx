"use client"

import { Star, ThumbsUp, CheckCircle } from "lucide-react"
import { useState } from "react"

interface Review {
  id: string
  userId: string
  userName: string
  userImage?: string
  rating: number
  title: string
  comment: string
  verified: boolean
  helpful: number
  createdAt: string
}

interface ReviewListProps {
  reviews: Review[]
  productId: string
}

export default function ReviewList({ reviews, productId }: ReviewListProps) {
  const [helpfulReviews, setHelpfulReviews] = useState<Set<string>>(new Set())

  const handleHelpful = (reviewId: string) => {
    setHelpfulReviews((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(reviewId)) {
        newSet.delete(reviewId)
      } else {
        newSet.add(reviewId)
      }
      return newSet
    })
  }

  const averageRating = reviews.length > 0
    ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
    : 0

  const ratingDistribution = [5, 4, 3, 2, 1].map((rating) => ({
    rating,
    count: reviews.filter((r) => r.rating === rating).length,
    percentage: reviews.length > 0 ? (reviews.filter((r) => r.rating === rating).length / reviews.length) * 100 : 0,
  }))

  if (reviews.length === 0) {
    return (
      <div className="rounded-3xl border border-noor-cream bg-white/80 p-10 text-center">
        <p className="text-sm text-noor-text/70">Aún no hay reseñas para este producto</p>
        <p className="mt-2 text-xs text-noor-text/60">Sé la primera en compartir tu opinión</p>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Rating Summary */}
      <div className="grid gap-8 rounded-3xl border border-noor-cream bg-white/80 p-8 md:grid-cols-2">
        <div className="space-y-4 text-center">
          <div>
            <p className="font-serif text-5xl text-noor-text">{averageRating.toFixed(1)}</p>
            <div className="mt-2 flex justify-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`h-5 w-5 ${
                    star <= Math.round(averageRating) ? "fill-noor-gold text-noor-gold" : "text-noor-text/20"
                  }`}
                />
              ))}
            </div>
            <p className="mt-2 text-sm text-noor-text/70">
              Basado en {reviews.length} {reviews.length === 1 ? "reseña" : "reseñas"}
            </p>
          </div>
        </div>

        <div className="space-y-2">
          {ratingDistribution.map(({ rating, count, percentage }) => (
            <div key={rating} className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                <span className="text-sm text-noor-text">{rating}</span>
                <Star className="h-3 w-3 fill-noor-gold text-noor-gold" />
              </div>
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-noor-cream">
                <div
                  className="h-full bg-noor-gold transition-all"
                  style={{ width: `${percentage}%` }}
                />
              </div>
              <span className="w-8 text-right text-xs text-noor-text/60">{count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Reviews */}
      <div className="space-y-6">
        {reviews.map((review) => (
          <div key={review.id} className="rounded-3xl border border-noor-cream bg-white/80 p-6">
            <div className="flex items-start justify-between">
              <div className="flex gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-noor-gold/20 font-serif text-lg text-noor-text">
                  {review.userName.charAt(0).toUpperCase()}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-noor-text">{review.userName}</p>
                    {review.verified && (
                      <div className="flex items-center gap-1 rounded-full bg-noor-gold/20 px-2 py-0.5">
                        <CheckCircle className="h-3 w-3 text-noor-gold" />
                        <span className="text-xs text-noor-text/70">Compra verificada</span>
                      </div>
                    )}
                  </div>
                  <div className="mt-1 flex items-center gap-2">
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`h-4 w-4 ${
                            star <= review.rating ? "fill-noor-gold text-noor-gold" : "text-noor-text/20"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-noor-text/60">
                      {new Date(review.createdAt).toLocaleDateString("es-ES", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 space-y-2">
              <h4 className="font-medium text-noor-text">{review.title}</h4>
              <p className="text-sm text-noor-text/70">{review.comment}</p>
            </div>

            <div className="mt-4 flex items-center gap-4 border-t border-noor-cream pt-4">
              <button
                onClick={() => handleHelpful(review.id)}
                className={`flex items-center gap-2 text-xs transition ${
                  helpfulReviews.has(review.id)
                    ? "text-noor-gold"
                    : "text-noor-text/60 hover:text-noor-text"
                }`}
              >
                <ThumbsUp className={`h-4 w-4 ${helpfulReviews.has(review.id) ? "fill-current" : ""}`} />
                Útil ({review.helpful + (helpfulReviews.has(review.id) ? 1 : 0)})
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
