import { SlideChrome } from "../components/motifs/SlideChrome";

export function Slide07Thermal() {
  return (
    <SlideChrome>
      <div className="grid grid-cols-12 gap-12 h-full rise">
        <div className="col-span-7 self-center">
          <h2 className="font-[family-name:var(--font-display)] text-[80px] leading-[0.95] tracking-[-0.025em]">
            Thermal
            <br />
            <span className="text-fg-secondary">Runaway</span>
          </h2>
          <p className="mt-8 text-fg-secondary text-[20px] leading-[1.6] max-w-[640px]">
            배터리 내부 발열 반응이{" "}
            <em className="not-italic text-fg font-semibold">자기촉진적으로 증폭</em>되어 제어
            불능에 이르는 현상.
          </p>

          <div className="card-surface p-7 mt-10">
            <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-fg-tertiary mb-5">
              ONSET TEMPERATURE · 발화 임계 온도
            </div>
            <svg viewBox="0 0 560 220" className="w-full">
              <defs>
                <linearGradient id="liGrad" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#f87171" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#f87171" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="naGrad" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#4d8dff" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#4d8dff" stopOpacity="0" />
                </linearGradient>
              </defs>
              {/* Grid lines */}
              {[0, 1, 2, 3, 4].map((i) => (
                <line
                  key={i}
                  x1="40"
                  x2="540"
                  y1={20 + i * 40}
                  y2={20 + i * 40}
                  stroke="rgba(255,255,255,0.05)"
                />
              ))}
              {/* Li curve - earlier rapid rise */}
              <path
                d="M40,180 Q160,178 220,160 Q260,140 280,80 Q300,30 340,20 L340,200 L40,200 Z"
                fill="url(#liGrad)"
              />
              <path
                d="M40,180 Q160,178 220,160 Q260,140 280,80 Q300,30 340,20"
                fill="none"
                stroke="#f87171"
                strokeWidth="2"
              />
              {/* Na curve - later rise */}
              <path
                d="M40,185 Q220,183 320,170 Q380,155 420,110 Q450,60 490,40 L490,200 L40,200 Z"
                fill="url(#naGrad)"
              />
              <path
                d="M40,185 Q220,183 320,170 Q380,155 420,110 Q450,60 490,40"
                fill="none"
                stroke="#4d8dff"
                strokeWidth="2"
              />
              {/* Labels */}
              <text x="290" y="14" fill="#f87171" fontSize="11" fontFamily="JetBrains Mono">
                Li-ion · 150°C
              </text>
              <text x="440" y="34" fill="#4d8dff" fontSize="11" fontFamily="JetBrains Mono">
                Na-ion · 250°C+
              </text>
              <text x="40" y="215" fill="#6b7691" fontSize="9">25°C</text>
              <text x="520" y="215" fill="#6b7691" fontSize="9">300°C</text>
            </svg>
            <div className="mt-3 flex justify-between text-[10px] font-mono text-fg-tertiary tracking-[0.15em] uppercase">
              <span>TIME / TEMPERATURE →</span>
              <span>HEAT RELEASE RATE</span>
            </div>
          </div>
        </div>

        <div className="col-span-5 self-center flex flex-col gap-4">
          {[
            {
              n: "01",
              t: "0V Storage Capable",
              d: "완전 방전(0V) 상태로 보관·운송 가능 — 항공·해상 운송 안전등급 우위.",
            },
            {
              n: "02",
              t: "Higher Onset Temp",
              d: "발화 임계온도 250°C 이상 (Li-ion 150°C 대비 +100°C). 데이터센터·고밀도 ESS에 적합.",
            },
            {
              n: "03",
              t: "Non-flammable Option",
              d: "수계 전해질(aqueous) 적용 가능 — 본질적 비가연성 셀 설계 경로 확보.",
            },
          ].map((c) => (
            <div key={c.n} className="card-surface p-6">
              <div className="flex items-start gap-4">
                <span className="font-mono text-[var(--color-accent)] text-xl tabular">{c.n}</span>
                <div>
                  <div className="text-fg text-lg font-semibold">{c.t}</div>
                  <p className="text-fg-secondary text-[14px] mt-1.5 leading-relaxed">{c.d}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideChrome>
  );
}
