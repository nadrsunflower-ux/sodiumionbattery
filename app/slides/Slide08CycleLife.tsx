import { SlideChrome } from "../components/motifs/SlideChrome";

export function Slide08CycleLife() {
  // Approximate retention curves
  const W = 560, H = 240, padL = 44, padB = 30, padT = 12, padR = 12;
  const x = (cycle: number, max: number) => padL + ((cycle / max) * (W - padL - padR));
  const y = (pct: number) => padT + ((100 - pct) / 30) * (H - padT - padB); // 70-100%

  const naCurve: [number, number][] = [
    [0, 100], [2000, 98], [4000, 96], [6000, 94], [8000, 92], [10000, 90], [12000, 87], [15000, 82],
  ];
  const lfpCurve: [number, number][] = [
    [0, 100], [2000, 96], [4000, 92], [6000, 87], [8000, 82], [10000, 78], [12000, 74], [15000, 70],
  ];
  const nmcCurve: [number, number][] = [
    [0, 100], [1000, 95], [2000, 90], [3000, 84], [4000, 78], [5000, 73], [6000, 70], [7000, 70],
  ];

  const path = (pts: [number, number][]) =>
    pts.map(([c, p], i) => `${i === 0 ? "M" : "L"}${x(c, 15000)},${y(p)}`).join(" ");

  return (
    <SlideChrome>
      <div className="grid grid-cols-12 gap-12 h-full rise">
        <div className="col-span-4 self-center">
          <h2 className="font-[family-name:var(--font-display)] text-[80px] leading-[0.95] tracking-[-0.025em]">
            Cycle Life
          </h2>
          <div className="mt-10 flex items-baseline gap-3">
            <span className="font-[family-name:var(--font-display)] text-[120px] leading-none text-[var(--color-primary)] tabular drop-shadow-[0_0_30px_rgba(77,141,255,0.4)]">
              10,000<sup className="text-4xl">+</sup>
            </span>
          </div>
          <p className="mt-4 text-fg-secondary text-lg leading-relaxed">
            초기 용량의 80% 이상을 유지하며 충·방전 가능한 횟수.
          </p>
          <div className="mt-8 pl-5 border-l-2 border-[var(--color-accent)]">
            <div className="font-mono text-[11px] tracking-[0.22em] uppercase text-[var(--color-accent)]">
              ECONOMIC IMPLICATION
            </div>
            <p className="mt-2 text-fg text-lg">
              매일 1회 충방전 시 <span className="tabular text-[var(--color-primary)] font-semibold">≈ 27년</span> —
              <br />
              그리드 ESS 경제성의 본질.
            </p>
          </div>
        </div>

        <div className="col-span-8 self-center">
          <div className="card-surface p-7">
            <div className="flex justify-between items-center mb-4">
              <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-fg-tertiary">
                CAPACITY RETENTION · 용량 유지율
              </span>
              <div className="flex gap-4 text-[11px] font-mono">
                <span className="flex items-center gap-2"><span className="w-3 h-[2px] bg-[#4d8dff]" />Na-ion</span>
                <span className="flex items-center gap-2"><span className="w-3 h-[2px] bg-[#00e5c7]" />LFP</span>
                <span className="flex items-center gap-2"><span className="w-3 h-[2px] bg-[#8b5cf6]" />Li-ion NMC</span>
              </div>
            </div>
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full">
              {/* Y grid */}
              {[70, 80, 90, 100].map((p) => (
                <g key={p}>
                  <line x1={padL} x2={W - padR} y1={y(p)} y2={y(p)} stroke="rgba(255,255,255,0.05)" />
                  <text x={padL - 8} y={y(p) + 3} fontSize="9" fill="#6b7691" textAnchor="end" fontFamily="JetBrains Mono">{p}%</text>
                </g>
              ))}
              {/* 80% threshold */}
              <line x1={padL} x2={W - padR} y1={y(80)} y2={y(80)} stroke="#fbbf24" strokeWidth="1" strokeDasharray="3 4" opacity="0.5" />
              <text x={W - padR - 4} y={y(80) - 4} fontSize="9" fill="#fbbf24" textAnchor="end" fontFamily="JetBrains Mono">EOL 80%</text>

              {/* X labels */}
              {[0, 5000, 10000, 15000].map((c) => (
                <text key={c} x={x(c, 15000)} y={H - 8} fontSize="9" fill="#6b7691" textAnchor="middle" fontFamily="JetBrains Mono">
                  {c.toLocaleString()}
                </text>
              ))}

              <path d={path(nmcCurve)} stroke="#8b5cf6" strokeWidth="2" fill="none" />
              <path d={path(lfpCurve)} stroke="#00e5c7" strokeWidth="2" fill="none" />
              <path d={path(naCurve)} stroke="#4d8dff" strokeWidth="2.5" fill="none" filter="drop-shadow(0 0 8px rgba(77,141,255,0.5))" />
            </svg>
            <div className="mt-1 font-mono text-[10px] text-fg-tertiary tracking-[0.2em] uppercase text-center">
              CHARGE-DISCHARGE CYCLES →
            </div>

            <div className="mt-6 grid grid-cols-3 gap-6 pt-5 border-t border-line-subtle">
              {[
                { k: "Calendar Life", v: "20+ yr", c: "var(--color-primary)" },
                { k: "Round-trip Eff.", v: "92–94%", c: "var(--color-accent)" },
                { k: "DoD Tolerance", v: "100%", c: "var(--color-secondary)" },
              ].map((m) => (
                <div key={m.k}>
                  <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-fg-tertiary">{m.k}</div>
                  <div className="mt-1 text-2xl font-semibold tabular" style={{ color: m.c }}>{m.v}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SlideChrome>
  );
}
