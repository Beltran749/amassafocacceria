import { Wheat, Flag, Palette, Zap } from "lucide-react"

const features = [
  {
    icon: Wheat,
    title: "100% Artesanal",
    description: "Cada focaccia es elaborada a mano con masa madre natural",
  },
  {
    icon: Flag,
    title: "Fusión Única",
    description: "Tradición italiana con ingredientes y sabores peruanos",
  },
  {
    icon: Palette,
    title: "No es Pan, es Arte",
    description: "Cada preparación es una obra culinaria hecha con pasión",
  },
  {
    icon: Zap,
    title: "Frescas del Día",
    description: "Horneadas diariamente con ingredientes premium",
  },
]

export default function WhyAmassa() {
  return (
    <section className="py-20 bg-[var(--crema)]">
      <div className="container mx-auto px-4">
        <h2 className="font-[family-name:var(--font-display)] font-extrabold text-4xl md:text-5xl text-center text-[var(--negro)] mb-16">
          Lo Que Nos Hace Únicos
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {features.map((feature, index) => {
            const IconComponent = feature.icon
            return (
              <div
                key={index}
                className="text-center p-6 bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex justify-center mb-4">
                  <div className="bg-[var(--naranja-principal)]/10 p-4 rounded-full">
                    <IconComponent className="w-10 h-10 text-[var(--naranja-principal)]" />
                  </div>
                </div>
                <h3 className="font-[family-name:var(--font-display)] font-bold text-xl text-[var(--negro)] mb-3">
                  {feature.title}
                </h3>
                <p className="text-[var(--negro)]/70 leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
