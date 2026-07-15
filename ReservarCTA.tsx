import Marquee from "./Marquee";

export default function Footer() {
  return (
    <footer className="bg-ink">
      <Marquee text="BARRIO 23" />

      <div className="mx-auto max-w-7xl px-6 py-14 md:px-10">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <p className="font-display text-3xl tracking-widest2 text-bone">
              BARRIO<span className="text-gold">23</span>
            </p>
            <p className="mt-3 max-w-xs font-body text-sm text-bone/50">
              Barbería premium de estilo urbano. Cortes de autor, cita por
              cita.
            </p>
          </div>

          <div>
            <p className="mb-3 font-heading text-xs uppercase tracking-widest text-gold">
              Navegación
            </p>
            <ul className="space-y-2 font-body text-sm text-bone/60">
              <li><a href="#nosotros" className="hover:text-bone">Historia</a></li>
              <li><a href="#servicios" className="hover:text-bone">Servicios</a></li>
              <li><a href="#galeria" className="hover:text-bone">Galería</a></li>
              <li><a href="#ubicacion" className="hover:text-bone">Ubicación</a></li>
            </ul>
          </div>

          <div>
            <p className="mb-3 font-heading text-xs uppercase tracking-widest text-gold">
              Contacto
            </p>
            <ul className="space-y-2 font-body text-sm text-bone/60">
              <li>+52 55 0000 0000</li>
              <li>hola@barrio23.mx</li>
              <li>Av. Independencia 234</li>
            </ul>
          </div>

          <div>
            <p className="mb-3 font-heading text-xs uppercase tracking-widest text-gold">
              Síguenos
            </p>
            <ul className="space-y-2 font-body text-sm text-bone/60">
              <li><a href="#" className="hover:text-bone">Instagram</a></li>
              <li><a href="#" className="hover:text-bone">TikTok</a></li>
              <li><a href="#" className="hover:text-bone">WhatsApp</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-bone/40 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} BARRIO 23. Todos los derechos reservados.</p>
          <p>Diseño y desarrollo — Barrio 23 Studio</p>
        </div>
      </div>
    </footer>
  );
}
