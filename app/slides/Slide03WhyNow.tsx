import { SlideChrome } from "../components/motifs/SlideChrome";

const triggers = [
  {
    tag: "COST",
    title: "리튬 가격 변동성",
    desc: "탄산리튬 가격 2022년 정점 대비 80% 급락 후 재상승 — 장기 공급 가시성 약화.",
  },
  {
    tag: "GEOPOLITICS",
    title: "지정학적 집중도",
    desc: "리튬 매장량의 75%가 호주·칠레·중국에 집중. 자원 무기화 리스크 상존.",
  },
  {
    tag: "GRID DEMAND",
    title: "그리드 ESS 폭증",
    desc: "재생에너지 확대로 2030년까지 글로벌 ESS 수요 6배 증가 (BNEF, 2024).",
  },
];

const points = [120, 95, 80, 55, 30, 60, 110, 90, 75, 70, 88, 100];

export function Slide03WhyNow() {
  const max = Math.max(...points);
  return (
    <SlideChrome eyebrow="CONTEXT · WHY NOW" number="03 / 14">
      <div className="grid grid-cols-12 gap-14 h-full rise">
        <div className="col-span-7 self-center">
          <h2 className="font-[family-name:var(--font-display)] text-[80px] leading-[1.0] tracking-[-0.025em]">
            왜 <em className="text-[var(--color-primary)] not-italic">지금</em>인가?
          </h2>
          <p className="mt-4 text-fg-secondary text-xl leading-relaxed max-w-[640px]">
            리튬 공급망의 구조적 병목이 그리드 시대의 폭발적 수요와 만났다.
            <br />
            <span className="text-fg-tertiary text-base">
              나트륨이온은 단순한 대체재가 아닌, 새로운 시장의 *적합 솔루션*이다.
            </span>
          </p>

          {/* Lithium price spark */}
          <div className="mt-12 card-surface p-7 max-w-[640px]">
            <div className="flex items-end justify-between mb-3">
              <div>
                <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-fg-tertiary">
                  Lithium Carbonate Price · 2020 → 2025
                </div>
                <div className="text-fg text-2xl font-semibold mt-1 tabular">
                  USD <span className="text-[var(--color-primary)]">$13.5K</span> / ton
                </div>
              </div>
              <div className="font-mono text-[11px] text-[var(--color-accent)] tabular">
                ▼ −78% from peak
              </div>
            </div>
            <svg viewBox="0 0 400 100" className="w-full h-24">
              <defs>
                <linearGradient id="sparkFill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#4d8dff" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#4d8dff" stopOpacity="0" />
                </linearGradient>
              </defs>
              {(() => {
                const pts = points.map((p, i) => {
                  const x = (i / (points.length - 1)) * 400;
                  const y = 100 - (p / max) * 90;
                  return [x, y];
                });
                const path = pts.map(([x, y], i) => (i === 0 ? `M${x},${y}` : `L${x},${y}`)).join(" ");
                const fill = `${path} L400,100 L0,100 Z`;
                return (
                  <>
                    <path d={fill} fill="url(#sparkFill)" />
                    <path d={path} fill="none" stroke="#4d8dff" strokeWidth="1.5" />
                  </>
                );
              })()}
            </svg>
            <div className="flex justify-between mt-2 font-mono text-[10px] text-fg-tertiary">
              <span>2020</span>
              <span>2022 PEAK</span>
              <span>2025</span>
            </div>
          </div>
        </div>

        <div className="col-span-5 self-center flex flex-col gap-4">
          {triggers.map((t, i) => (
            <div
              key={t.tag}
              className="card-surface p-7 relative overflow-hidden hover:border-[var(--color-primary)] transition-colors"
            >
              <span
                className="absolute top-0 left-0 right-0 h-[2px]"
                style={{
                  background:
                    "linear-gradient(90deg, var(--color-primary), var(--color-accent))",
                  opacity: 0.6 + i * 0.15,
                }}
              />
              <div className="flex items-start justify-between mb-3">
                <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[var(--color-accent)]">
                  TRIGGER {String(i + 1).padStart(2, "0")} · {t.tag}
                </span>
              </div>
              <div className="text-fg text-xl font-semibold">{t.title}</div>
              <p className="mt-2 text-fg-secondary text-[15px] leading-relaxed">{t.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </SlideChrome>
  );
}
