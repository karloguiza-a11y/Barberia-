"use client";

import { motion } from "framer-motion";

export default function Ubicacion() {
  return (
    <section id="ubicacion" className="bg-ink px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="mb-6 font-display text-5xl text-bone md:text-6xl">
            ENCUÉNTRANOS
          </h2>
          <div className="space-y-4 font-body text-bone/70">
            <p>Av. Independencia 234, Barrio Centro</p>
            <p>Martes a Domingo · 10:00–20:00</p>
            <p>+52 55 0000 0000</p>
            <p>hola@barrio23.mx</p>
          </div>
          <a
            href="#reservar"
            className="mt-8 inline-block border border-gold px-6 py-3 font-heading text-sm uppercase tracking-wider text-gold transition-colors duration-300 hover:bg-gold hover:text-ink"
          >
            Cómo llegar
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="h-80 overflow-hidden border border-white/10 grayscale transition-all duration-500 hover:grayscale-0 md:h-full"
        >
          <iframe
            title="Ubicación de BARRIO 23"
            className="h-full w-full"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps?q=Av.+Independencia+234&output=embed"
          />
        </motion.div>
      </div>
    </section>
  );
}
