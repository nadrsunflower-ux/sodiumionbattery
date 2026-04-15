export function ProgressRail({
  current,
  total,
  title,
}: {
  current: number;
  total: number;
  title: string;
}) {
  const pct = (current / total) * 100;
  return (
    <div className="fixed left-0 right-0 bottom-0 z-50 pointer-events-none">
      <div className="px-6 pb-3 flex items-end justify-between">
        <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-fg-tertiary">
          <span className="text-fg">{String(current).padStart(2, "0")}</span>
          <span className="mx-2 opacity-50">/</span>
          <span>{String(total).padStart(2, "0")}</span>
          <span className="ml-4 opacity-60">{title}</span>
        </div>
        <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-fg-tertiary">
          GROUP 6 · 첨단기술비즈니스 101
        </div>
      </div>
      <div className="h-px w-full bg-line-subtle relative overflow-hidden">
        <div
          className="absolute inset-y-0 left-0 transition-all duration-500"
          style={{
            width: `${pct}%`,
            background:
              "linear-gradient(90deg, transparent, var(--color-primary) 30%, var(--color-accent))",
            boxShadow: "0 0 18px rgba(77,141,255,0.6)",
          }}
        />
      </div>
    </div>
  );
}
