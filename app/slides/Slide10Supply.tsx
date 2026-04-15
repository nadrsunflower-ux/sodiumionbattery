import { Fragment } from "react";
import { SlideChrome } from "../components/motifs/SlideChrome";

const matrix = [
  { el: "Lithium",   li: true,  na: false },
  { el: "Cobalt",    li: true,  na: false },
  { el: "Nickel",    li: true,  na: false },
  { el: "Copper",    li: true,  na: false },
  { el: "Sodium",    li: false, na: true  },
  { el: "Aluminum",  li: false, na: true  },
  { el: "Iron / Mn", li: true,  na: true  },
];

export function Slide10Supply() {
  return (
    <SlideChrome>
      <div className="grid grid-cols-12 gap-12 h-full rise">
        <div className="col-span-5 self-center">
          <h2 className="font-[family-name:var(--font-display)] text-[72px] leading-[0.98] tracking-[-0.025em]">
            Supply Chain
            <br />
            Resilience
          </h2>
          <p className="mt-8 text-fg-secondary text-lg leading-relaxed max-w-[480px]">
            나트륨은 지각 매장량 6위, 해수에 무한 가까운 자원.
            <br />
            <span className="text-fg-tertiary text-base">
              Co · Ni · Cu 의존을 구조적으로 제거 → 지정학적 리스크 해소.
            </span>
          </p>

          <div className="mt-10 grid grid-cols-2 gap-6">
            <div className="card-surface p-6 text-center">
              <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-fg-tertiary">
                CRUSTAL ABUNDANCE
              </div>
              <div className="mt-2">
                <span className="font-[family-name:var(--font-display)] text-5xl text-[var(--color-primary)] tabular">
                  2.6%
                </span>
                <div className="text-xs text-fg-tertiary mt-1">Na in Earth's crust</div>
              </div>
            </div>
            <div className="card-surface p-6 text-center">
              <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-fg-tertiary">
                vs LITHIUM
              </div>
              <div className="mt-2">
                <span className="font-[family-name:var(--font-display)] text-5xl text-[var(--color-secondary)] tabular">
                  0.002%
                </span>
                <div className="text-xs text-fg-tertiary mt-1">Li in Earth's crust</div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-7 self-center">
          <div className="card-surface p-7">
            <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-fg-tertiary mb-5">
              CRITICAL ELEMENT DEPENDENCY · 원소별 의존도
            </div>
            <div className="grid grid-cols-[1fr_auto_auto] gap-x-6 gap-y-3 items-center">
              <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-fg-tertiary">
                ELEMENT
              </div>
              <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-fg-tertiary text-center w-28">
                Li-ion (NMC)
              </div>
              <div className="font-mono text-[10px] tracking-[0.18em] uppercase text-fg-tertiary text-center w-28">
                Na-ion
              </div>
              <div className="col-span-3 h-px bg-line-subtle" />
              {matrix.map((m) => (
                <Fragment key={m.el}>
                  <div className="text-fg text-[15px]">{m.el}</div>
                  <div className="text-center">
                    {m.li ? (
                      <span className="inline-block w-7 h-7 rounded-full bg-[var(--color-secondary-soft)] text-[var(--color-secondary)] text-sm leading-7">●</span>
                    ) : (
                      <span className="text-fg-tertiary text-sm">—</span>
                    )}
                  </div>
                  <div className="text-center">
                    {m.na ? (
                      <span className="inline-block w-7 h-7 rounded-full bg-[var(--color-primary-soft)] text-[var(--color-primary)] text-sm leading-7">●</span>
                    ) : (
                      <span className="text-fg-tertiary text-sm">—</span>
                    )}
                  </div>
                </Fragment>
              ))}
            </div>

            <div className="mt-6 pt-5 border-t border-line-subtle">
              <p className="text-fg-secondary text-[15px] leading-relaxed">
                <em className="not-italic text-[var(--color-accent)] font-semibold">결과:</em>{" "}
                Co/Ni/Cu/Li 4대 핵심광물 의존을 제거. 지역 분산 생산이 가능한
                <em className="not-italic text-fg font-semibold"> '주권형 배터리(sovereign battery)'</em>
                의 기술 경로.
              </p>
            </div>
          </div>
        </div>
      </div>
    </SlideChrome>
  );
}
