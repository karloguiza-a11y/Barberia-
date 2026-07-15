"use client";

import { motion } from "framer-motion";

const SERVICIOS = [
  {
    num: "07",
    nombre: "Corte Clásico",
    duracion: "30 min",
    precio: "$250",
    img: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=1974&auto=format&fit=crop",
  },
  {
    num: "23",
    nombre: "Fade Signature",
    duracion: "45 min",
    precio: "$350",
    img: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=1974&auto=format&fit=crop",
  },
  {
    num: "11",
    nombre: "Barba + Navaja",
    duracion: "25 min",
    precio: "$200",
    img: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?q=80&w=1974&auto=format&fit=crop",
  },
  {
    num: "45",
    nombre: "Corte + Barba Full",
    duracion: "60 min",
    precio: "$480",
    img: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=1974&auto=format&fit=crop",
  },
];

export default function Servicios() {
  return (
    <section id="servicios" className="relative bg-charcoal px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="font-display text-5xl text-bone md:text-6xl">
            SERVICIOS
          </h2>
          <p className="max-w-sm font-body text-bone/60">
            Cada silla tiene su número. Elige el tuyo al reservar.
          </p>
        </div>

        <div className="grid gap-px overflow-hidden border border-white/10 bg-white/10 md:grid-cols-2">
          {SERVICIOS.map((s, i) => (
            <motion.article
              key={s.nombre}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative flex items-center gap-6 bg-charcoal p-6 transition-colors duration-300 hover:bg-ink md:p-8"
            >
              <span className="pointer-events-none absolute right-4 top-2 font-display text-7xl text-white/5 transition-colors duration-300 group-hover:text-gold/10 md:text-8xl">
                {s.num}
              </span>

              <div
                className="h-24 w-24 shrink-0 bg-cover bg-center grayscale transition-all duration-500 group-hover:grayscale-0 md:h-28 md:w-28"
                style={{ backgroundImage: `url('${s.img}')` }}
              />

              <div className="relative z-10 flex flex-1 flex-col gap-1">
                <h3 className="font-heading text-lg font-semibold uppercase tracking-wide text-bone">
                  {s.nombre}
                </h3>
                <p className="font-body text-sm text-bone/50">{s.duracion}</p>
              </div>

              <p className="relative z-10 font-display text-2xl text-gold">
                {s.precio}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
