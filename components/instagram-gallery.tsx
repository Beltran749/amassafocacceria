"use client"

import Image from "next/image"
import { Instagram } from "lucide-react"
import { Button } from "@/components/ui/button"

const galleryImages = [
  "/instagram-style-photo-focaccia-artisan-bakery.jpg",
  "/instagram-style-photo-focaccia-making-process-hand.jpg",
  "/instagram-style-photo-focaccia-variety-display.jpg",
  "/instagram-style-photo-focaccia-slice-close-up.jpg",
  "/placeholder.svg?height=400&width=400",
  "/placeholder.svg?height=400&width=400",
]

export default function InstagramGallery() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-[family-name:var(--font-display)] font-extrabold text-4xl md:text-5xl text-[var(--negro)] mb-4">
            Síguenos en Instagram
          </h2>
          <p className="text-xl text-[var(--verde-olivo)] font-semibold">@amassa.focacceria</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-5xl mx-auto mb-8">
          {galleryImages.map((image, index) => (
            <a
              key={index}
              href="https://www.instagram.com/amassa.focacceria/"
              target="_blank"
              rel="noopener noreferrer"
              className="relative aspect-square group overflow-hidden rounded-lg"
            >
              <Image
                src={image || "/placeholder.svg"}
                alt={`Instagram post ${index + 1}`}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-[var(--naranja-principal)]/0 group-hover:bg-[var(--naranja-principal)]/80 transition-all duration-300 flex items-center justify-center">
                <Instagram className="w-12 h-12 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </a>
          ))}
        </div>

        <div className="text-center">
          <Button
            asChild
            className="bg-[var(--verde-olivo)] hover:bg-[#2d4a2d] text-white font-bold px-8 py-6 text-lg rounded-lg transition-all duration-300"
          >
            <a href="https://www.instagram.com/amassa.focacceria/" target="_blank" rel="noopener noreferrer">
              <Instagram className="w-5 h-5 mr-2" />
              Ver más en Instagram
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
