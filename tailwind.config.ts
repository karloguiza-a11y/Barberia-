export default function Marquee({ text }: { text: string }) {
  const item = (key: number) => (
    <div key={key} className="flex shrink-0 items-center">
      {Array.from({ length: 6 }).map((_, i) => (
        <span
          key={i}
          className="mx-6 font-display text-2xl tracking-widest2 text-ink/70 md:text-3xl"
        >
          {text} <span className="text-ink/30">•</span>
        </span>
      ))}
    </div>
  );

  return (
    <div className="overflow-hidden border-y-2 border-ink bg-gold py-4">
      <div className="marquee-track">
        {item(0)}
        {item(1)}
      </div>
    </div>
  );
}
