import { SlideChrome } from "../components/motifs/SlideChrome";

const quadrants = [
  {
    icon: "⚡",
    title: "Grid-scale ESS",
    tam: "$11B",
    why: "재생에너지 출력 변동 흡수 · 주파수 안정화. 무게보다 LCOS가 핵심.",
    players: "CATL · HiNa · Faradion",
    color: "var(--color-primary)",
  },
  {
    icon: "🛵",
    title: "2/3-Wheel EV",
    tam: "$4B",
    why: "단거리·저속 모빌리티. 인도·동남아 신흥시장에서 폭발 성장.",
    players: "BYD · Yadea · Hero",
    color: "var(--color-accent)",
  },
  {
    icon: "🖥️",
    title: "Data Center UPS",
    tam: "$3B",
    why: "AI 데이터센터의 백업 전원 — 안전성·수명이 절대 가치.",
    players: "Natron · ZincFive",
    color: "var(--color-secondary)",
  },
  {
    icon: "📡",
    title: "Telecom Backup",
    tam: "$2B",
    why: "기지국·통신 백업. 극한 온도(−40~+70°C) 운용 능력.",
    players: "Reliance · Altris",
    color: "#fbbf24",
  },
];

export function Slide12Market() {
  return (
    <SlideChrome>
      <div className="rise">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-[80px] leading-[0.95] tracking-[-0.025em]">
              Market &amp; Application
            </h2>
          </div>
          <div className="text-right">
            <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-fg-tertiary">
              GLOBAL TAM · 2030E
            </div>
            <div className="font-[family-name:var(--font-display)] text-[88px] leading-none text-[var(--color-primary)] tabular drop-shadow-[0_0_30px_rgba(77,141,255,0.4)]">
              $20B
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6">
          {quadrants.map((q) => (
            <div key={q.title} className="card-surface p-7 relative overflow-hidden">
              <span
                className="absolute top-0 left-0 right-0 h-[2px]"
                style={{ background: `linear-gradient(90deg, ${q.color}, transparent)` }}
              />
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <span className="text-3xl">{q.icon}</span>
                  <div>
                    <div className="text-fg text-2xl font-semibold">{q.title}</div>
                    <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-fg-tertiary mt-1">
                      {q.players}
                    </div>
                  </div>
                </div>
                <div
                  className="font-[family-name:var(--font-display)] text-5xl tabular"
                  style={{ color: q.color }}
                >
                  {q.tam}
                </div>
              </div>
              <p className="mt-4 text-fg-secondary text-[15px] leading-relaxed">{q.why}</p>
            </div>
          ))}
        </div>
      </div>
    </SlideChrome>
  );
}
