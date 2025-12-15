import { Button } from "@/components/ui/button"
import { MapPin, MessageCircle } from "lucide-react"

export default function FinalCTA() {
  return (
    <section className="py-20 md:py-32 bg-[var(--verde-olivo)] text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-5 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnptLTE4IDBjMy4zMTQgMCA2IDIuNjg2IDYgNnMtMi42ODYgNi02IDYtNi0yLjY4Ni02LTYgMi42ODYtNiA2LTZ6bTE4IDE4YzMuMzE0IDAgNiAyLjY4NiA2IDZzLTIuNjg2IDYtNiA2LTYtMi42ODYtNi02IDIuNjg2LTYgNi02em0tMTggMGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNnoiIGZpbGw9IiNmZmYiLz48L2c+PC9zdmc+')]" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-[family-name:var(--font-display)] font-extrabold text-4xl md:text-6xl mb-6">
            ¿Listo para probar el arte en cada bocado?
          </h2>
          <p className="text-xl md:text-2xl mb-10 text-white/90">Visítanos o contáctanos para más información</p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-[var(--naranja-principal)] hover:bg-[#d67119] text-white font-bold px-8 py-7 text-lg rounded-lg transition-all duration-300 hover:scale-105"
            >
              <a href="https://maps.app.goo.gl/3si95yDDzSvniMgk9" target="_blank" rel="noopener noreferrer">
                <MapPin className="w-6 h-6 mr-2" />
                Visitar en Miraflores
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white hover:text-[var(--verde-olivo)] font-bold px-8 py-7 text-lg rounded-lg transition-all duration-300 hover:scale-105 bg-transparent"
            >
              <a
                href="https://wa.me/51940371191?text=Hola%20Amassa,%20tengo%20una%20consulta%20sobre%20sus%20focaccias"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="w-6 h-6 mr-2" />
                Dudas por WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
