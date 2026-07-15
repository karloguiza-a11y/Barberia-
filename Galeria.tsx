"use client";

import { motion } from "framer-motion";

const TESTIMONIOS = [
  {
    nombre: "Diego M.",
    texto:
      "Llevo dos años viniendo cada tres semanas. El fade siempre queda idéntico a lo que pido, sin explicar de más.",
    silla: "Silla 23",
  },
  {
    nombre: "Renata V.",
    texto:
      "Reservé para mi pareja desde el celular en menos de un minuto y llegó todo confirmado por correo.",
    silla: "Silla 07",
  },
  {
    nombre: "Kevin A.",
    texto:
      "El ambiente se siente como una tienda de streetwear, pero el servicio es de barbería de toda la vida.",
    silla: "Silla 11",
  },
];

export default function Testimonios() {
  return (
    <section id="testimonios" className="bg-charcoal px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-14 font-display text-5xl text-bone md:text-6xl">
          CLIENTES
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          {TESTIMONIOS.map((t, i) => (
            <motion.blockquote
              key={t.nombre}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col justify-between border border-white/10 p-8"
            >
              <p className="font-body text-bone/80">“{t.texto}”</p>
              <footer className="mt-8 flex items-center justify-between border-t border-white/10 pt-4">
                <span className="font-heading text-sm uppercase tracking-wide text-bone">
                  {t.nombre}
                </span>
                <span className="font-display text-sm text-gold">
                  {t.silla}
                </span>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
