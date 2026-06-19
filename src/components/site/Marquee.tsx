export function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-border py-6">
      <div className="flex gap-16 animate-marquee whitespace-nowrap">
        {row.map((t, i) => (
          <span
            key={i}
            className="font-display text-xl md:text-2xl text-muted-foreground/80 tracking-tight"
          >
            {t} <span className="text-gold mx-6">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
