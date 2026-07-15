"use client";

import { motion } from "framer-motion";

const FOTOS = [
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1974&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=1974&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1517832606299-7ae9b720a186?q=80&w=1974&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?q=80&w=1974&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=1974&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=1974&auto=format&fit=crop",
];

export default function Galeria() {
  return (
    <section id="galeria" className="bg-ink px-6 py-24 md:px-10 md:py-32">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-14 font-display text-5xl text-bone md:text-6xl">
          GALERÍA
        </h2>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {FOTOS.map((src, i) => (
            <motion.div
              key={src}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className={`relative overflow-hidden bg-charcoal ${
                i === 0 ? "col-span-2 row-span-2 aspect-square md:aspect-auto" : "aspect-square"
              }`}
            >
              <div
                className="h-full w-full bg-cover bg-center grayscale transition-all duration-500 hover:scale-105 hover:grayscale-0"
                style={{ backgroundImage: `url('${src}')` }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
