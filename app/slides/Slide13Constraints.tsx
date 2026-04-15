import { SlideChrome } from "../components/motifs/SlideChrome";

const cards = [
  {
    n: "01",
    label: "MATERIAL",
    title: "양극재 표준 부재",
    desc: "Layered Oxide · PBA · NASICON 3개 화학이 경합 — 단일 표준 부재가 스케일업의 1차 장벽.",
    risk: 0.78,
  },
  {
    n: "02",
    label: "STANDARDIZATION",
    title: "셀 폼팩터·BMS 미성숙",
    desc: "Li-ion 생태계가 표준화한 셀 사이즈/BMS 프로토콜의 직접 차용 한계 — 신규 규격 정립 필요.",
    risk: 0.55,
  },
  {
    n: "03",
    label: "ADOPTION",
    title: "OEM 채택 곡선",
    desc: "EV 메이저는 여전히 Li 우선 — Na는 신흥시장·ESS에서 채택 가속, 선진 EV 채택은 단계적.",
    risk: 0.6,
  },
];

function Gauge({ v, color }: { v: number; color: string }) {
  return (
    <div className="mt-4">
      <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-fg-tertiary mb-2">
        <span>RISK INDEX</span>
        <span style={{ color }} className="tabular">
          {(v * 100).toFixed(0)}%
        </span>
      </div>
      <div className="h-1.5 rounded-full bg-[var(--bg-base)] border border-line-subtle overflow-hidden">
        <div
          className="h-full bar-grow rounded-full"
          style={{
            width: `${v * 100}%`,
            background: `linear-gradient(90deg, ${color}55, ${color})`,
          }}
        />
      </div>
    </div>
  );
}

export function Slide13Constraints() {
  return (
    <SlideChrome>
      <div className="rise">
        <div className="mb-10">
          <h2 className="font-[family-name:var(--font-display)] text-[80px] leading-[0.95] tracking-[-0.025em]">
            Constraints &amp; <span className="text-fg-tertiary italic">Open Questions</span>
          </h2>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {cards.map((c, i) => {
            const color = i === 0 ? "#f87171" : i === 1 ? "#fbbf24" : "var(--color-primary)";
            return (
              <div key={c.n} className="card-surface p-8 h-full flex flex-col">
                <div className="flex items-start justify-between mb-4">
                  <span className="font-mono text-[var(--color-accent)] text-xl tabular">{c.n}</span>
                  <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-fg-tertiary">
                    {c.label}
                  </span>
                </div>
                <div className="text-fg text-2xl font-semibold leading-tight">{c.title}</div>
                <p className="mt-3 text-fg-secondary text-[14.5px] leading-relaxed flex-1">
                  {c.desc}
                </p>
                <Gauge v={c.risk} color={color} />
              </div>
            );
          })}
        </div>

        <div className="mt-10 card-surface p-7 border-l-4" style={{ borderLeftColor: "var(--color-accent)" }}>
          <div className="flex items-start gap-6">
            <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-[var(--color-accent)] mt-1">
              IMPLICATION
            </div>
            <p className="text-fg text-lg leading-relaxed flex-1">
              한계는 명확하다. 그러나 모두{" "}
              <em className="not-italic text-[var(--color-primary)] font-semibold">
                "엔지니어링·시간"
              </em>{" "}
              로 해결되는 문제이며, 자원·물리의 근본 한계가 아니다 — 그것이 이 기술의 진짜 가치다.
            </p>
          </div>
        </div>
      </div>
    </SlideChrome>
  );
}
