export function PeriodicBadge({
  label = "Term",
  index = "01",
}: {
  label?: string;
  index?: string;
}) {
  return (
    <div className="inline-flex items-center gap-3">
      <div className="relative w-[68px] h-[78px] rounded-xl border border-[var(--color-primary)]/40 bg-[var(--color-primary-soft)] flex flex-col items-center justify-center text-[var(--color-primary)] glow-primary">
        <span className="absolute top-1 left-2 font-mono text-[9px] opacity-70">11</span>
        <span className="absolute top-1 right-2 font-mono text-[9px] opacity-70">22.99</span>
        <span className="font-[family-name:var(--font-display)] text-3xl leading-none">Na</span>
        <span className="font-mono text-[8px] tracking-[0.18em] mt-1 opacity-80">SODIUM</span>
      </div>
      <div className="flex flex-col gap-1">
        <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-fg-tertiary">
          {label}
        </span>
        <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[var(--color-accent)]">
          {index}
        </span>
      </div>
    </div>
  );
}
