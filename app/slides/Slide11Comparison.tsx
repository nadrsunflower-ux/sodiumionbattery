import { Fragment } from "react";
import { SlideChrome } from "../components/motifs/SlideChrome";

const rows = [
  { spec: "Energy Density",      li: "180–280 Wh/kg", na: "140–175 Wh/kg",  win: "li" },
  { spec: "Cycle Life (80%)",    li: "2,000–6,000",   na: "5,000–10,000+",   win: "na" },
  { spec: "Operating Temp",      li: "−20 ~ +60°C",   na: "−40 ~ +80°C",     win: "na" },
  { spec: "Material Cost",       li: "High (Co/Ni/Li)", na: "Low (Na/Fe/Mn)",win: "na" },
  { spec: "Thermal Stability",   li: "Onset ~150°C",  na: "Onset 250°C+",    win: "na" },
  { spec: "Fast Charge",         li: "30–60 min",     na: "15–30 min",       win: "na" },
  { spec: "Best Fit Use Case",   li: "EV · Premium",  na: "ESS · 2/3-Wheel", win: "tie" },
];

export function Slide11Comparison() {
  return (
    <SlideChrome>
      <div className="rise">
        <div className="flex items-end justify-between mb-8">
          <h2 className="font-[family-name:var(--font-display)] text-[80px] leading-[0.95] tracking-[-0.025em]">
            Li-ion <span className="text-fg-tertiary">vs</span> Na-ion
          </h2>
          <p className="text-fg-secondary text-lg max-w-[480px] text-right leading-relaxed">
            대체재가 아닌{" "}
            <em className="not-italic text-[var(--color-accent)] font-semibold">상보재(Complement)</em>
            <br />
            — 시장이 분리된다.
          </p>
        </div>

        <div className="card-surface p-2">
          <div className="grid grid-cols-[1.4fr_1.2fr_1.2fr] gap-0">
            {/* Header */}
            <div className="px-6 py-4 font-mono text-[10px] tracking-[0.22em] uppercase text-fg-tertiary">
              Spec
            </div>
            <div className="px-6 py-4 font-mono text-[10px] tracking-[0.22em] uppercase text-[var(--color-secondary)] border-l border-line-subtle">
              Li-ion (NMC / LFP)
            </div>
            <div className="px-6 py-4 font-mono text-[10px] tracking-[0.22em] uppercase text-[var(--color-primary)] border-l border-line-subtle">
              Na-ion
            </div>

            {rows.map((r) => (
              <Fragment key={r.spec}>
                <div className="px-6 py-5 text-fg text-[16px] border-t border-line-subtle">
                  {r.spec}
                </div>
                <div
                  className={`px-6 py-5 text-[15px] tabular border-t border-l border-line-subtle ${
                    r.win === "li"
                      ? "text-fg font-semibold bg-[var(--color-secondary-soft)]"
                      : "text-fg-secondary"
                  }`}
                >
                  {r.li}
                </div>
                <div
                  className={`px-6 py-5 text-[15px] tabular border-t border-l border-line-subtle ${
                    r.win === "na"
                      ? "text-fg font-semibold bg-[var(--color-primary-soft)]"
                      : "text-fg-secondary"
                  }`}
                >
                  {r.na}
                </div>
              </Fragment>
            ))}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-3 gap-6">
          <div className="card-surface p-6">
            <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-[var(--color-secondary)]">LI-ION DOMAIN</div>
            <div className="mt-2 text-fg text-lg">고에너지밀도가 절대 명령인 시장 — 프리미엄 EV, 가전, 항공.</div>
          </div>
          <div className="card-surface p-6 glow-primary">
            <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-[var(--color-primary)]">NA-ION DOMAIN</div>
            <div className="mt-2 text-fg text-lg">원가·수명·안전이 우선인 시장 — Grid ESS, 2/3륜, 데이터센터 백업.</div>
          </div>
          <div className="card-surface p-6">
            <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-[var(--color-accent)]">CONVERGENCE</div>
            <div className="mt-2 text-fg text-lg">하이브리드 팩 — Na/Li 셀 혼합 BMS로 비용·성능 동시 최적화.</div>
          </div>
        </div>
      </div>
    </SlideChrome>
  );
}
