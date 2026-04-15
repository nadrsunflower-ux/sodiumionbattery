import { IonTrail } from "../components/motifs/IonTrail";

export function Slide01Title() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="lattice-bg" />
      <IonTrail density={22} opacity={0.7} />

      {/* Top meta */}
      <div className="absolute top-12 left-12 right-12 flex items-center justify-between font-mono text-[11px] tracking-[0.22em] uppercase">
        <div className="text-[var(--color-accent)]">
          <span className="dot-pulse" />
          MIT TECHNOLOGY REVIEW · 2026 BREAKTHROUGH TECHNOLOGIES
        </div>
        <div className="text-fg-tertiary">GROUP 06 · 첨단기술비즈니스 101</div>
      </div>

      {/* Centerpiece */}
      <div className="absolute inset-0 grid grid-cols-12 gap-6 px-24 py-32 rise">
        <div className="col-span-7 self-center">
          <h1 className="font-[family-name:var(--font-display)] text-[148px] leading-[0.92] tracking-[-0.035em] text-fg">
            Sodium-ion
            <br />
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(120deg, var(--color-primary) 0%, var(--color-accent) 70%)",
              }}
            >
              Battery
            </span>
          </h1>
          <p className="mt-10 text-fg-secondary text-2xl max-w-[640px] leading-relaxed">
            나트륨이온 배터리
          </p>
        </div>
        <div className="col-span-5 self-center relative">
          <div className="relative aspect-square max-w-[460px] mx-auto">
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background:
                  "radial-gradient(circle at 35% 35%, rgba(77,141,255,0.55), rgba(77,141,255,0.05) 55%, transparent 70%)",
                filter: "blur(20px)",
              }}
            />
            <div className="absolute inset-8 rounded-full border border-[var(--color-primary)]/30" />
            <div className="absolute inset-20 rounded-full border border-[var(--color-primary)]/20" />
            <div className="absolute inset-0 grid place-items-center">
              <span className="font-[family-name:var(--font-display)] text-[280px] leading-none text-fg drop-shadow-[0_0_40px_rgba(77,141,255,0.5)]">
                Na
              </span>
            </div>
            <span className="absolute top-4 left-4 font-mono text-sm text-fg-tertiary">11</span>
            <span className="absolute top-4 right-4 font-mono text-sm text-fg-tertiary">22.99</span>
          </div>
        </div>
      </div>

      {/* Bottom meta */}
      <div className="absolute bottom-16 left-12 right-12 flex items-end justify-end">
        <div className="text-fg-tertiary font-mono text-[11px] tracking-[0.22em] uppercase">
          PRESS → TO BEGIN
        </div>
      </div>
    </div>
  );
}
