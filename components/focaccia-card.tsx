"use client"

import { useState } from "react"
import Image from "next/image"

interface FocacciaCardProps {
  name: string
  image: string
  description: string
  pricePromo: string
  priceRegular: string | null
}

export default function FocacciaCard({ name, image, description, pricePromo, priceRegular }: FocacciaCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className="relative group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-square rounded-2xl overflow-hidden shadow-lg transition-all duration-300 group-hover:shadow-2xl group-hover:scale-105">
        <Image src={image || "/placeholder.svg"} alt={name} fill className="object-cover" />

        {/* Name Banner */}
        <div className="absolute bottom-0 left-0 right-0 bg-[var(--verde-olivo)] text-white py-3 px-4">
          <h3 className="font-[family-name:var(--font-display)] font-bold text-lg md:text-xl text-center">{name}</h3>
        </div>

        {/* Hover Overlay */}
        <div
          className={`absolute inset-0 bg-black/80 flex flex-col items-center justify-center p-6 transition-opacity duration-300 ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
        >
          <p className="text-white text-center text-base md:text-lg mb-4 leading-relaxed">{description}</p>

          <div className="bg-[var(--naranja-principal)] text-white px-6 py-3 rounded-lg text-center">
            {priceRegular ? (
              <div>
                <div className="text-sm line-through opacity-75">{priceRegular}</div>
                <div className="text-xl font-bold">Marcha Blanca: {pricePromo}</div>
              </div>
            ) : (
              <div className="text-lg font-bold">{pricePromo}</div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
