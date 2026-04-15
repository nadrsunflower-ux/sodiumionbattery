import { SlideChrome } from "../components/motifs/SlideChrome";

const items = [
  { n: "01", en: "Sodium-ion Battery", ko: "나트륨이온 배터리 개요" },
  { n: "02", en: "Intercalation", ko: "삽입 메커니즘 · 작동 원리" },
  { n: "03", en: "Energy Density", ko: "에너지 밀도 · 175 Wh/kg" },
  { n: "04", en: "Thermal Runaway", ko: "열폭주 · 안전성 우위" },
  { n: "05", en: "Cycle Life", ko: "사이클 수명 · 10,000회+" },
  { n: "06", en: "Grid-scale ESS", ko: "그리드 ESS · 응용 영역" },
  { n: "07", en: "Supply Chain", ko: "공급망 회복력" },
  { n: "—",  en: "Comparison · Market · Closing", ko: "비교 · 시장 · 결론" },
];

export function Slide02Agenda() {
  return (
    <SlideChrome eyebrow="AGENDA" number="02 / 14">
      <div className="grid grid-cols-12 gap-12 h-full rise">
        <div className="col-span-4 self-end">
          <h2 className="font-[family-name:var(--font-display)] text-[112px] leading-[0.92] tracking-[-0.03em]">
            Agenda
          </h2>
          <p className="mt-6 text-fg-secondary text-xl leading-relaxed max-w-[360px]">
            7개의 핵심 용어, 1개의 패러다임 전환.
          </p>
          <p className="mt-2 text-fg-tertiary text-base">
            오늘의 항해도 — 정의에서 시장까지.
          </p>
        </div>
        <div className="col-span-8 grid grid-cols-2 gap-x-10 gap-y-5 self-center">
          {items.map((it) => (
            <div
              key={it.n}
              className="group flex items-baseline gap-6 py-5 border-b border-line-subtle hover:border-[var(--color-primary)] transition-colors"
            >
              <span className="font-mono text-[var(--color-accent)] text-sm tracking-[0.2em]">
                {it.n}
              </span>
              <div>
                <div className="font-[family-name:var(--font-display)] text-2xl text-fg">
                  {it.en}
                </div>
                <div className="font-mono text-[11px] tracking-[0.18em] uppercase text-fg-tertiary mt-1">
                  {it.ko}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideChrome>
  );
}
