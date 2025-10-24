"use client"

import { useState } from "react"
import Image from "next/image"

interface ProductGalleryProps {
  images: string[]
  alt: string
}

const ProductGallery = ({ images, alt }: ProductGalleryProps) => {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeImage = images[activeIndex]

  return (
    <div className="space-y-6">
      <div className="relative h-[520px] overflow-hidden rounded-[2.5rem] border border-noor-cream bg-white">
        <Image src={activeImage} alt={`${alt} vista ${activeIndex + 1}`} fill sizes="(max-width: 768px) 100vw, 45vw" className="object-cover" />
      </div>
      {images.length > 1 && (
        <div className="flex gap-3 overflow-auto">
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border ${
                index === activeIndex ? "border-noor-gold" : "border-transparent"
              }`}
            >
              <Image src={image} alt={`${alt} miniatura ${index + 1}`} fill sizes="96px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default ProductGallery
