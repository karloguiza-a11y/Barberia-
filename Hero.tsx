"use client";

import { motion } from "framer-motion";

export default function Nosotros() {
  return (
    <section id="nosotros" className="bg-ink px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="md:col-span-5"
        >
          <p className="mb-4 font-heading text-xs uppercase tracking-widest2 text-gold">
            Nuestra historia
          </p>
          <h2 className="font-display text-5xl leading-[0.9] text-bone md:text-6xl">
            NACIDA EN
            <br />
            LA CALLE.
            <br />
            HECHA A
            <br />
            NAVAJA.
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="flex flex-col justify-center gap-6 font-body text-bone/70 md:col-span-7 md:pl-8 md:text-lg"
        >
          <p>
            BARRIO 23 nació de una idea simple: la barbería es cultura, no
            un trámite. Empezamos con una silla, una radio y clientes que se
            quedaban a hablar de fútbol y de sneakers. Hoy somos un equipo
            que trata cada corte como una pieza hecha a medida.
          </p>
          <p>
            Mezclamos técnica clásica de navaja con la estética urbana que
            nos rodea: streetwear, tipografía de cancha y una actitud que no
            pide permiso. Cada barbero de la casa tiene su propio estilo,
            pero comparte el mismo estándar: precisión primero.
          </p>

          <div className="mt-4 grid grid-cols-3 gap-6 border-t border-white/10 pt-6">
            <div>
              <p className="font-display text-4xl text-gold">9</p>
              <p className="mt-1 text-xs uppercase tracking-wider text-bone/50">
                Años activos
              </p>
            </div>
            <div>
              <p className="font-display text-4xl text-gold">6</p>
              <p className="mt-1 text-xs uppercase tracking-wider text-bone/50">
                Barberos residentes
              </p>
            </div>
            <div>
              <p className="font-display text-4xl text-gold">12k+</p>
              <p className="mt-1 text-xs uppercase tracking-wider text-bone/50">
                Cortes entregados
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
