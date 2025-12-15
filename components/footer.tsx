import { Instagram, Music, Facebook } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-[var(--verde-olivo)] text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Logo and Tagline */}
          <div className="text-center md:text-left">
            <h3 className="font-[family-name:var(--font-display)] font-extrabold text-2xl mb-2">AMASSA FOCACCERIA</h3>
            <p className="text-[var(--naranja-principal)] font-semibold">No es Pan, es Arte</p>
          </div>

          {/* Quick Links */}
          <div className="text-center">
            <h4 className="font-[family-name:var(--font-display)] font-bold text-lg mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2">
              <li>
                <a href="#focaccias" className="hover:text-[var(--naranja-principal)] transition-colors">
                  Nuestras Focaccias
                </a>
              </li>
              <li>
                <a href="#ubicacion" className="hover:text-[var(--naranja-principal)] transition-colors">
                  Ubicación
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/amassa.focacceria/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--naranja-principal)] transition-colors"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://www.tiktok.com/@amassa_focacceria"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[var(--naranja-principal)] transition-colors"
                >
                  TikTok
                </a>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div className="text-center md:text-right">
            <h4 className="font-[family-name:var(--font-display)] font-bold text-lg mb-4">Síguenos</h4>
            <div className="flex justify-center md:justify-end gap-4">
              <a
                href="https://www.instagram.com/amassa.focacceria/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-[var(--naranja-principal)] p-3 rounded-full transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="w-6 h-6" />
              </a>
              <a
                href="https://www.tiktok.com/@amassa_focacceria"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-[var(--naranja-principal)] p-3 rounded-full transition-all duration-300"
                aria-label="TikTok"
              >
                <Music className="w-6 h-6" />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61583124759099"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-[var(--naranja-principal)] p-3 rounded-full transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright Bar */}
        <div className="border-t border-white/20 pt-8 text-center text-sm text-white/80">
          <p>© 2025 Amassa Focacceria - Miraflores, Lima, Perú | Jr. Arica 171</p>
        </div>
      </div>
    </footer>
  )
}
