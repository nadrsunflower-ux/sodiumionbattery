import { SlideChrome } from "../components/motifs/SlideChrome";

function Lattice({ ionRadius, color, label }: { ionRadius: number; color: string; label: string }) {
  const cells = Array.from({ length: 5 * 4 });
  return (
    <div className="card-surface p-7">
      <div className="flex items-center justify-between mb-4">
        <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-fg-tertiary">
          {label}
        </span>
        <span
          className="font-mono text-[12px] tabular px-2 py-1 rounded"
          style={{ background: `${color}1f`, color }}
        >
          r = {ionRadius.toFixed(2)} Å
        </span>
      </div>
      <div className="grid grid-cols-5 gap-3 p-4 rounded-lg bg-[var(--bg-base)] border border-line-subtle">
        {cells.map((_, i) => (
          <div
            key={i}
            className="aspect-square rounded-md border border-line-subtle flex items-center justify-center"
          >
            <span
              className="rounded-full"
              style={{
                width: ionRadius * 22,
                height: ionRadius * 22,
                background: `radial-gradient(circle at 35% 35%, ${color}, ${color}55)`,
                boxShadow: `0 0 12px ${color}66`,
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export function Slide05Intercalation() {
  return (
    <SlideChrome>
      <div className="grid grid-cols-12 gap-12 h-full rise">
        <div className="col-span-5 self-center">
          <h2 className="font-[family-name:var(--font-display)] text-[88px] leading-[0.95] tracking-[-0.025em]">
            Intercalation
          </h2>
          <p className="mt-8 text-fg-secondary text-[20px] leading-[1.6] max-w-[480px]">
            충·방전 시 Na⁺가 전극 격자 내부로{" "}
            <em className="not-italic text-fg font-semibold">삽입(intercalation)</em> ·{" "}
            <em className="not-italic text-fg font-semibold">탈리(deintercalation)</em> 되는 과정.
          </p>
          <div className="mt-8 pl-5 border-l-2 border-[var(--color-accent)]">
            <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-[var(--color-accent)]">
              KEY INSIGHT
            </div>
            <p className="mt-2 text-fg text-[18px] leading-relaxed">
              Na⁺ 이온 반경은 Li⁺ 대비{" "}
              <span className="text-[var(--color-primary)] font-semibold tabular">+34%</span> —
              <br />
              이 작은 차이가 전극 소재 설계의 모든 것을 결정한다.
            </p>
          </div>
        </div>

        <div className="col-span-7 self-center grid grid-cols-2 gap-6">
          <Lattice ionRadius={0.76} color="#8b5cf6" label="Li⁺ · LITHIUM HOST" />
          <Lattice ionRadius={1.02} color="#4d8dff" label="Na⁺ · SODIUM HOST" />

          <div className="col-span-2 card-surface p-7">
            <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-fg-tertiary mb-4">
              IONIC METRICS · COMPARISON
            </div>
            <div className="grid grid-cols-3 gap-8">
              {[
                { k: "Ionic Radius", li: "0.76 Å", na: "1.02 Å", delta: "+34%" },
                { k: "Atomic Mass", li: "6.94 u", na: "22.99 u", delta: "+231%" },
                { k: "Std. Potential", li: "−3.04 V", na: "−2.71 V", delta: "+0.33 V" },
              ].map((m) => (
                <div key={m.k}>
                  <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-fg-tertiary">
                    {m.k}
                  </div>
                  <div className="mt-2 flex items-baseline gap-3 tabular">
                    <span className="text-[var(--color-secondary)] text-lg">{m.li}</span>
                    <span className="text-fg-tertiary">→</span>
                    <span className="text-[var(--color-primary)] text-xl font-semibold">
                      {m.na}
                    </span>
                  </div>
                  <div className="mt-1 font-mono text-[11px] text-[var(--color-accent)] tabular">
                    Δ {m.delta}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SlideChrome>
  );
}
