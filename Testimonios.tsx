"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { href: "#nosotros", label: "Historia" },
  { href: "#servicios", label: "Servicios" },
  { href: "#galeria", label: "Galería" },
  { href: "#testimonios", label: "Clientes" },
  { href: "#ubicacion", label: "Ubicación" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-colors duration-300 ${
        scrolled ? "bg-ink/90 backdrop-blur-md border-b border-white/10" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
        <a href="#top" className="font-display text-2xl tracking-widest2 text-bone">
          BARRIO<span className="text-gold">23</span>
        </a>

        <ul className="hidden gap-8 md:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="group relative font-heading text-sm uppercase tracking-wider text-bone/80 transition-colors hover:text-bone"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#reservar"
          className="hidden rounded-none border border-gold px-5 py-2 font-heading text-sm uppercase tracking-wider text-gold transition-all duration-300 hover:bg-gold hover:text-ink md:inline-block"
        >
          Reservar
        </a>

        <a
          href="#reservar"
          className="rounded-none border border-gold px-4 py-2 font-heading text-xs uppercase tracking-wider text-gold md:hidden"
        >
          Reservar
        </a>
      </nav>
    </header>
  );
}
