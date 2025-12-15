"use client"

import { useState, useEffect, useCallback } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const slides = [
  {
    image: "/focaccia-caprese-close-up-with-tomatoes-mozzarella.jpg",
    title: "AMASSA FOCACCERIA",
    subtitle: "No es Pan, es Arte",
    description: "Focaccias 100% artesanales 🍞",
    cta: "Ver Menú",
    ctaAction: "#focaccias",
  },
  {
    image: "/peruvian-chicharron-focaccia-with-sweet-potato.jpg",
    title: "ITALIAN STREET FOOD",
    subtitle: "Con Sazón Peruana",
    description: "Fusión única de dos culturas culinarias",
    cta: "Encuéntranos",
    ctaAction: "#ubicacion",
  },
  {
    image: "/stack-of-multiple-artisan-focaccias.jpg",
    title: "9 SABORES ÚNICOS",
    subtitle: "Cada una una obra de arte",
    description: "Hechas a mano con ingredientes premium",
    cta: "Contáctanos",
    ctaAction: "https://wa.me/51940371191?text=Hola%20Amassa,%20tengo%20una%20consulta%20sobre%20sus%20focaccias",
  },
]

export default function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }, [])

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      nextSlide()
    }, 4000)

    return () => clearInterval(interval)
  }, [isAutoPlaying, nextSlide])

  const handleCTAClick = (action: string) => {
    if (action.startsWith("http")) {
      window.open(action, "_blank")
    } else {
      document.querySelector(action)?.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <div
      className="relative h-[100vh] min-h-[600px] overflow-hidden"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${slide.image})` }}>
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/50" />
          </div>

          <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
            <h1 className="font-[family-name:var(--font-display)] font-extrabold text-5xl md:text-7xl lg:text-8xl text-white mb-4 tracking-tight animate-fade-in">
              {slide.title}
            </h1>
            <p
              className="font-[family-name:var(--font-display)] font-bold text-2xl md:text-4xl lg:text-5xl text-[var(--naranja-principal)] mb-3 animate-fade-in"
              style={{ animationDelay: "0.2s" }}
            >
              {slide.subtitle}
            </p>
            <p
              className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl animate-fade-in"
              style={{ animationDelay: "0.4s" }}
            >
              {slide.description}
            </p>
            <Button
              onClick={() => handleCTAClick(slide.ctaAction)}
              className="bg-[var(--naranja-principal)] hover:bg-[#d67119] text-white font-bold text-lg px-8 py-6 rounded-lg transition-all duration-300 hover:scale-105 animate-fade-in"
              style={{ animationDelay: "0.6s" }}
            >
              {slide.cta}
            </Button>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm p-3 rounded-full transition-all duration-300 z-10"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6 text-white" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm p-3 rounded-full transition-all duration-300 z-10"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6 text-white" />
      </button>

      {/* Dot Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-3 rounded-full transition-all duration-300 ${
              index === currentSlide ? "w-12 bg-[var(--naranja-principal)]" : "w-3 bg-white/50 hover:bg-white/70"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
