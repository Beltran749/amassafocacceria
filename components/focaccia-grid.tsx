import FocacciaCard from "./focaccia-card"

const focaccias = [
  {
    name: "CAPRESE",
    image: "/focaccia-caprese-with-tomatoes-mozzarella-basil.jpg",
    description: "Tomate fresco, mozzarella, pesto y hojas de albahaca",
    pricePromo: "S/ 17.50",
    priceRegular: "S/ 24.90",
  },
  {
    name: "CHICHARRÓN",
    image: "/peruvian-chicharron-focaccia-with-sweet-potato.jpg",
    description: "Panceta crocante, camote, limón, cebolla roja, ají amarillo y culantro",
    pricePromo: "S/ 22.40",
    priceRegular: "S/ 31.90",
  },
  {
    name: "PEPPERONI",
    image: "/pepperoni-focaccia-with-cheese.jpg",
    description: "Pepperoni, mozzarella y salsa de tomate",
    pricePromo: "Consultar",
    priceRegular: null,
  },
  {
    name: "PROSCIUTTO Y STRACCIATELLA",
    image: "/prosciutto-focaccia-with-stracciatella-cheese-arug.jpg",
    description: "Prosciutto, stracciatella, tomate, arúgula y reducción balsámica",
    pricePromo: "S/ 23.80",
    priceRegular: "S/ 33.90",
  },
  {
    name: "JAMÓN Y PISTACHO",
    image: "/focaccia-with-serrano-ham-and-pistachios.jpg",
    description: "Jamón serrano, pistacho y queso",
    pricePromo: "Consultar",
    priceRegular: null,
  },
  {
    name: "BUTIFARRA",
    image: "/peruvian-butifarra-focaccia-with-salsa-criolla.jpg",
    description: "Jamón del país, salsa criolla y rocoto",
    pricePromo: "Consultar",
    priceRegular: null,
  },
  {
    name: "ROAST BEEF",
    image: "/roast-beef-focaccia-with-vegetables.jpg",
    description: "Carne asada, vegetales y salsa especial",
    pricePromo: "Consultar",
    priceRegular: null,
  },
  {
    name: "BLEU",
    image: "/blue-cheese-focaccia-with-walnuts-and-honey.jpg",
    description: "Queso azul, nueces y miel",
    pricePromo: "Consultar",
    priceRegular: null,
  },
  {
    name: "DI POLLO",
    image: "/chicken-pesto-focaccia-with-vegetables.jpg",
    description: "Pollo, pesto y vegetales",
    pricePromo: "Consultar",
    priceRegular: null,
  },
]

export default function FocacciaGrid() {
  return (
    <section id="focaccias" className="py-20 bg-[var(--crema)]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-[family-name:var(--font-display)] font-extrabold text-4xl md:text-5xl lg:text-6xl text-[var(--negro)] mb-4">
            #FOCACCIALOVERS
          </h2>
          <p className="text-xl md:text-2xl text-[var(--verde-olivo)] font-semibold">¿Qué focaccia se te antoja hoy?</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {focaccias.map((focaccia, index) => (
            <FocacciaCard key={index} {...focaccia} />
          ))}
        </div>

        <p className="text-center mt-12 text-[var(--negro)]/70 text-sm md:text-base">
          💡 <em>Precios sujetos a cambios. Consulta disponibilidad y precios actuales por WhatsApp</em>
        </p>
      </div>
    </section>
  )
}
