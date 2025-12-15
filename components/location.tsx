import { MapPin, Clock, Phone, Instagram, Music } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Location() {
  return (
    <section id="ubicacion" className="py-20 bg-[var(--crema)]">
      <div className="container mx-auto px-4">
        <h2 className="font-[family-name:var(--font-display)] font-extrabold text-4xl md:text-5xl text-center text-[var(--negro)] mb-16">
          Encuéntranos
        </h2>

        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Information Column */}
          <div className="space-y-8">
            <div>
              <div className="flex items-start gap-3 mb-2">
                <MapPin className="w-6 h-6 text-[var(--naranja-principal)] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-[family-name:var(--font-display)] font-bold text-xl text-[var(--negro)] mb-1">
                    DIRECCIÓN
                  </h3>
                  <p className="text-[var(--negro)]/80">Jr. Arica 171, Miraflores, Lima</p>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-start gap-3 mb-2">
                <Clock className="w-6 h-6 text-[var(--naranja-principal)] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-[family-name:var(--font-display)] font-bold text-xl text-[var(--negro)] mb-1">
                    HORARIO
                  </h3>
                  <p className="text-[var(--negro)]/80">
                    Lunes a Domingo
                    <br />
                    8:00 AM - 10:00 PM
                  </p>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-start gap-3 mb-2">
                <Phone className="w-6 h-6 text-[var(--naranja-principal)] flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-[family-name:var(--font-display)] font-bold text-xl text-[var(--negro)] mb-1">
                    CONTACTO
                  </h3>
                  <div className="space-y-1 text-[var(--negro)]/80">
                    <p>WhatsApp: +51 940 371 191</p>
                    <p>Email: botterofocacceria@gmail.com</p>
                    <div className="flex items-center gap-2 mt-2">
                      <Music className="w-4 h-4" />
                      <span>TikTok: @amassa_focacceria</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Instagram className="w-4 h-4" />
                      <span>Instagram: @amassa_focacceria</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[var(--naranja-principal)]/10 border-l-4 border-[var(--naranja-principal)] p-4 rounded">
              <h3 className="font-[family-name:var(--font-display)] font-bold text-lg text-[var(--negro)] mb-2">
                💡 MODALIDAD
              </h3>
              <p className="text-[var(--negro)]/80">
                Solo consumo en local y para llevar
                <br />
                <em>No contamos con servicio de delivery</em>
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                asChild
                className="bg-[var(--naranja-principal)] hover:bg-[#d67119] text-white font-bold px-6 py-6 text-base rounded-lg transition-all duration-300"
              >
                <a href="https://maps.app.goo.gl/FrXxSKbtrTpSvAS17" target="_blank" rel="noopener noreferrer">
                  <MapPin className="w-5 h-5 mr-2" />
                  Ver en Google Maps
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-2 border-[var(--verde-olivo)] text-[var(--verde-olivo)] hover:bg-[var(--verde-olivo)] hover:text-white font-bold px-6 py-6 text-base rounded-lg transition-all duration-300 bg-transparent"
              >
                <a
                  href="https://wa.me/51940371191?text=Hola%20Amassa,%20tengo%20una%20consulta%20sobre%20sus%20focaccias"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Contactar por WhatsApp
                </a>
              </Button>
            </div>
          </div>

          {/* Map Column */}
          <div className="rounded-2xl overflow-hidden shadow-lg h-[500px] md:h-full min-h-[400px]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3901.328!2d-77.0385771!3d-12.1182501!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105c8377fb3f6db%3A0x742f8b3a5c2a5b3c!2sAmassa%20Focacceria!5e0!3m2!1ses!2spe!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Amassa Focacceria Location"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
