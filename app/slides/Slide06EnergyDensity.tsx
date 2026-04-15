import { SlideChrome } from "../components/motifs/SlideChrome";

const bars = [
  { name: "Lead-acid", v: 40, color: "#fbbf24" },
  { name: "Na-ion (today)", v: 175, color: "#4d8dff", emphasize: true },
  { name: "LFP", v: 180, color: "#00e5c7" },
  { name: "Li-ion NMC", v: 280, color: "#8b5cf6" },
];

export function Slide06EnergyDensity() {
  const max = 300;
  return (
    <SlideChrome>
      <div className="grid grid-cols-12 gap-12 h-full rise">
        <div className="col-span-7 self-center">
          <div className="font-mono text-[11px] tracking-[0.22em] uppercase text-fg-tertiary mb-3">
            Energy Density
          </div>
          <div className="flex items-end gap-4">
            <span className="font-[family-name:var(--font-display)] text-[280px] leading-[0.85] tracking-[-0.04em] text-fg drop-shadow-[0_0_60px_rgba(77,141,255,0.4)] tabular">
              175
            </span>
            <span className="font-mono text-3xl text-[var(--color-primary)] mb-8 tabular">
              Wh/kg
            </span>
          </div>
          <p className="mt-2 text-fg-secondary text-xl max-w-[640px] leading-relaxed">
            리튬이온 대비{" "}
            <span className="text-fg font-semibold tabular">60–70%</span> 수준 — 단점이 아닌{" "}
            <em className="not-italic text-[var(--color-accent)] font-semibold">포지셔닝</em>이다.
            그리드·중·저속 모빌리티에서 무게보다 *원가·수명·안전*이 우선한다.
          </p>
        </div>

        <div className="col-span-5 self-center">
          <div className="card-surface p-7">
            <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-fg-tertiary mb-5">
              ENERGY DENSITY · BY CHEMISTRY (Wh/kg)
            </div>
            <div className="space-y-5">
              {bars.map((b) => (
                <div key={b.name}>
                  <div className="flex justify-between mb-1.5 text-[13px]">
                    <span className={b.emphasize ? "text-fg font-semibold" : "text-fg-secondary"}>
                      {b.name}
                    </span>
                    <span
                      className="font-mono tabular"
                      style={{ color: b.emphasize ? b.color : "var(--text-tertiary)" }}
                    >
                      {b.v}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-[var(--bg-base)] overflow-hidden border border-line-subtle">
                    <div
                      className="h-full bar-grow rounded-full"
                      style={{
                        width: `${(b.v / max) * 100}%`,
                        background: `linear-gradient(90deg, ${b.color}55, ${b.color})`,
                        boxShadow: b.emphasize ? `0 0 16px ${b.color}99` : "none",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-5 border-t border-line-subtle">
              <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-fg-tertiary">
                ROADMAP · 2027
              </div>
              <div className="mt-2 text-fg text-lg">
                목표 <span className="text-[var(--color-primary)] font-semibold tabular">200+ Wh/kg</span>
                <span className="text-fg-tertiary text-sm ml-3">— CATL Gen-2, HiNa Layered</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideChrome>
  );
}
