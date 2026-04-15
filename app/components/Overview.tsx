"use client";

import { slides } from "../slides";

export function Overview({
  current,
  onSelect,
  onClose,
}: {
  current: number;
  onSelect: (i: number) => void;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-[60] backdrop-blur-2xl bg-black/70 p-12 overflow-auto"
      onClick={onClose}
    >
      <div className="mb-8 flex items-center justify-between">
        <div>
          <div className="font-mono text-[11px] tracking-[0.18em] uppercase text-[var(--color-accent)]">
            <span className="dot-pulse" />OVERVIEW · {slides.length} SLIDES
          </div>
          <h2 className="text-3xl mt-2 font-semibold">Sodium-ion Battery — Group 6</h2>
        </div>
        <button
          onClick={onClose}
          className="font-mono text-xs uppercase tracking-[0.2em] text-fg-tertiary px-4 py-2 border border-line-subtle rounded-full hover:text-fg"
        >
          ESC · Close
        </button>
      </div>

      <div className="grid grid-cols-4 gap-5">
        {slides.map((s, i) => (
          <button
            key={i}
            onClick={(e) => {
              e.stopPropagation();
              onSelect(i);
            }}
            className={`text-left card-surface p-5 transition hover:-translate-y-1 hover:border-[var(--color-primary)] ${
              i === current ? "border-[var(--color-primary)] glow-primary" : ""
            }`}
          >
            <div className="font-mono text-[10px] tracking-[0.18em] text-fg-tertiary uppercase">
              {String(i + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
            </div>
            <div className="mt-2 text-[15px] font-semibold leading-snug text-fg">
              {s.title}
            </div>
            {s.subtitle && (
              <div className="mt-1 text-[12px] text-fg-tertiary leading-snug">{s.subtitle}</div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
