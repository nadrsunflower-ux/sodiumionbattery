import { IonTrail } from "../components/motifs/IonTrail";

export function Slide14Closing() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="lattice-bg" />
      <IonTrail density={26} opacity={0.5} />


      <div className="absolute inset-0 grid place-items-center px-24">
        <div className="text-center max-w-[1300px] rise">
          <h1 className="font-[family-name:var(--font-display)] text-[140px] leading-[0.92] tracking-[-0.035em]">
            Not a successor.
            <br />
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  "linear-gradient(120deg, var(--color-primary), var(--color-accent))",
              }}
            >
              A sibling.
            </span>
          </h1>
          <p className="mt-10 text-fg-secondary text-2xl leading-relaxed max-w-[860px] mx-auto">
            나트륨이온 배터리는 리튬을 <em className="not-italic text-fg font-semibold">대체</em>하는
            것이 아니라, 에너지 저장의{" "}
            <em className="not-italic text-fg font-semibold">지평을 넓힌다.</em>
          </p>

          <div className="mt-16 flex items-center justify-center gap-12 font-mono text-[11px] tracking-[0.22em] uppercase">
            <div className="text-fg-tertiary">
              <div className="text-[var(--color-primary)] mb-1">GROUP 06</div>
              첨단기술비즈니스 101 · 고려대학교 대학원
            </div>
            <span className="w-px h-10 bg-line-strong" />
            <div className="text-fg-tertiary">
              <div className="text-[var(--color-accent)] mb-1">Q &amp; A</div>
              감사합니다.
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-16 left-12 font-mono text-[11px] tracking-[0.22em] uppercase text-fg-tertiary">
        SOURCE · MIT TECHNOLOGY REVIEW · 10 BREAKTHROUGH TECHNOLOGIES 2026
      </div>
    </div>
  );
}
