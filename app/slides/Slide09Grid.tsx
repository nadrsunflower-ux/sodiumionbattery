import { SlideChrome } from "../components/motifs/SlideChrome";

export function Slide09Grid() {
  return (
    <SlideChrome>
      <div className="grid grid-cols-12 gap-12 h-full rise">
        <div className="col-span-7 self-center">
          <h2 className="font-[family-name:var(--font-display)] text-[88px] leading-[0.95] tracking-[-0.025em]">
            Grid-scale
            <br />
            <span className="text-fg-secondary text-[56px]">ESS</span>
          </h2>

          <p className="mt-10 text-fg-secondary text-[22px] leading-[1.6] max-w-[680px]">
            태양광·풍력 등 <em className="not-italic text-fg font-semibold">간헐성 재생에너지</em>의
            출력을 안정화하고 전력 수급 균형을 맞추기 위해{" "}
            <em className="not-italic text-fg font-semibold">전력망 단위</em>에서 운용되는
            대규모 배터리 저장 시스템.
          </p>

          <div className="mt-10 pl-5 border-l-2 border-[var(--color-accent)] max-w-[640px]">
            <div className="font-mono text-[11px] tracking-[0.22em] uppercase text-[var(--color-accent)]">
              KEY INSIGHT
            </div>
            <p className="mt-2 text-fg text-[18px] leading-relaxed">
              MIT는 나트륨이온 기술의 가장 큰 파급력이{" "}
              <span className="text-[var(--color-primary)] font-semibold">전력망</span>에서
              발현될 것으로 전망 — 무게보다 *원가·수명·안전*이 우선하는 영역.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-6 max-w-[680px]">
            {[
              { k: "Scale", v: "MWh ~ GWh", c: "var(--color-primary)" },
              { k: "Discharge", v: "1 – 8 hr", c: "var(--color-accent)" },
              { k: "Lifetime", v: "20+ yr", c: "var(--color-secondary)" },
            ].map((m) => (
              <div key={m.k} className="border-l border-line-strong pl-4">
                <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-fg-tertiary">
                  {m.k}
                </div>
                <div className="mt-2 text-2xl font-semibold tabular" style={{ color: m.c }}>
                  {m.v}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Visual: Renewable → ESS → Grid flow */}
        <div className="col-span-5 self-center">
          <div className="card-surface p-8">
            <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-fg-tertiary mb-6">
              ENERGY FLOW · 작동 구조
            </div>

            <div className="space-y-5">
              {/* Sources */}
              <div className="rounded-xl p-5 border border-line-subtle bg-[var(--bg-base)]">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--color-accent)]">
                    SOURCE · 발전
                  </span>
                  <span className="text-2xl">☀️ 🌬️</span>
                </div>
                <div className="text-fg text-[15px]">태양광 · 풍력 (간헐적)</div>
              </div>

              {/* Flow arrow */}
              <div className="flex justify-center">
                <svg width="20" height="32" viewBox="0 0 20 32" fill="none">
                  <path d="M10 2 L10 26 M4 20 L10 28 L16 20" stroke="var(--color-primary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>

              {/* ESS Storage */}
              <div className="rounded-xl p-5 border-2 border-[var(--color-primary)] bg-[var(--color-primary-soft)] glow-primary">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--color-primary)]">
                    STORAGE · ESS
                  </span>
                  <span className="text-2xl">🔋</span>
                </div>
                <div className="text-fg text-[15px] font-semibold">나트륨이온 배터리</div>
                <div className="text-fg-tertiary text-[12px] mt-1">충전 → 저장 → 방전</div>
              </div>

              {/* Flow arrow */}
              <div className="flex justify-center">
                <svg width="20" height="32" viewBox="0 0 20 32" fill="none">
                  <path d="M10 2 L10 26 M4 20 L10 28 L16 20" stroke="var(--color-accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>

              {/* Grid */}
              <div className="rounded-xl p-5 border border-line-subtle bg-[var(--bg-base)]">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--color-accent)]">
                    GRID · 전력망
                  </span>
                  <span className="text-2xl">🏙️</span>
                </div>
                <div className="text-fg text-[15px]">안정적 · 수요 대응 공급</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideChrome>
  );
}
