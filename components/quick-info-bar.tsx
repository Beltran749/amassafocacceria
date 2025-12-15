import { MapPin, Clock, Wheat, Flag } from "lucide-react"

export default function QuickInfoBar() {
  return (
    <div className="sticky top-0 z-40 bg-[var(--verde-olivo)] text-white py-4 shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-12 text-sm md:text-base">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-[var(--naranja-principal)]" />
            <span className="font-medium">Miraflores, Lima</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-[var(--naranja-principal)]" />
            <span className="font-medium">L-D: 8am - 10pm</span>
          </div>
          <div className="flex items-center gap-2">
            <Wheat className="w-5 h-5 text-[var(--naranja-principal)]" />
            <span className="font-medium">100% Artesanal</span>
          </div>
          <div className="flex items-center gap-2">
            <Flag className="w-5 h-5 text-[var(--naranja-principal)]" />
            <span className="font-medium">🇮🇹🇵🇪 Fusión Italo-Peruana</span>
          </div>
        </div>
      </div>
    </div>
  )
}
