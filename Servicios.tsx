export default function ReservarCTA() {
  return (
    <section
      id="reservar"
      className="relative flex flex-col items-center justify-center gap-6 bg-gold px-6 py-24 text-center md:py-32"
    >
      <p className="font-heading text-xs uppercase tracking-widest2 text-ink/70">
        Sistema de reservas
      </p>
      <h2 className="max-w-2xl font-display text-5xl leading-[0.9] text-ink md:text-6xl">
        TU SILLA TE ESPERA
      </h2>
      <p className="max-w-md font-body text-ink/70">
        El formulario de reserva con selección de barbero, horario y subida
        de referencia se conecta aquí en la siguiente etapa del proyecto.
      </p>
      <button
        type="button"
        className="mt-2 bg-ink px-8 py-4 font-heading text-sm uppercase tracking-widest text-bone transition-transform duration-300 hover:-translate-y-0.5"
      >
        Reservar ahora
      </button>
    </section>
  );
}
