import { SlideChrome } from "../components/motifs/SlideChrome";

export function Slide04Sodium() {
  return (
    <SlideChrome>
      <div className="grid grid-cols-12 gap-16 h-full rise">
        <div className="col-span-7 self-center">
          <h2 className="font-[family-name:var(--font-display)] text-[88px] leading-[0.95] tracking-[-0.025em]">
            Sodium-ion
            <br />
            <span className="text-fg-secondary text-[44px]">나트륨이온 배터리</span>
          </h2>
          <p className="mt-10 text-fg-secondary text-[22px] leading-[1.55] max-w-[700px]">
            전하 운반체로{" "}
            <span className="font-mono text-[var(--color-primary)] bg-[var(--color-primary-soft)] px-2 py-0.5 rounded">
              Li⁺
            </span>{" "}
            대신{" "}
            <span className="font-mono text-[var(--color-accent)] bg-[var(--color-accent-soft)] px-2 py-0.5 rounded">
              Na⁺
            </span>
            를 사용하는 이차전지. 리튬이온과 동일한{" "}
            <em className="text-fg not-italic font-semibold">록킹체어(rocking-chair)</em> 메커니즘으로
            작동하되, 소재·설계 최적화 방향이 다르다.
          </p>
          <div className="mt-12 grid grid-cols-3 gap-6 max-w-[700px]">
            {[
              { k: "Charge Carrier", v: "Na⁺", c: "var(--color-primary)" },
              { k: "Operating Voltage", v: "2.5–3.7 V", c: "var(--color-accent)" },
              { k: "Mechanism", v: "Intercalation", c: "var(--color-secondary)" },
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

        {/* Cell schematic */}
        <div className="col-span-5 self-center">
          <div className="card-surface p-8">
            <div className="font-mono text-[10px] tracking-[0.22em] uppercase text-fg-tertiary mb-4">
              CELL SCHEMATIC · DISCHARGE
            </div>
            <div className="relative h-[320px] rounded-lg overflow-hidden border border-line-subtle bg-[var(--bg-base)]">
              <div className="absolute inset-y-0 left-0 w-1/4 bg-gradient-to-br from-[#1e3a5f] to-[#1e293b] flex flex-col items-center justify-center gap-2">
                <span className="font-mono text-[9px] tracking-[0.2em] text-fg-tertiary">
                  ANODE (−)
                </span>
                <span className="text-fg text-[13px] text-center px-2 leading-snug">
                  Hard Carbon
                </span>
              </div>
              <div className="absolute inset-y-0 right-0 w-1/4 bg-gradient-to-bl from-[#3d1a1a] to-[#1e293b] flex flex-col items-center justify-center gap-2">
                <span className="font-mono text-[9px] tracking-[0.2em] text-fg-tertiary">
                  CATHODE (+)
                </span>
                <span className="text-fg text-[13px] text-center px-2 leading-snug">
                  Layered Oxide
                  <br />
                  PBA · NASICON
                </span>
              </div>
              <div className="absolute inset-y-0 left-1/4 right-1/4 flex items-center justify-center bg-gradient-to-r from-[#0f172a] to-[#1a2744]">
                <div className="flex items-center gap-3">
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className="w-9 h-9 rounded-full grid place-items-center font-mono text-[10px] text-white"
                      style={{
                        background:
                          "radial-gradient(circle at 35% 35%, #9ec1ff, #4d8dff)",
                        boxShadow: "0 0 18px rgba(77,141,255,0.6)",
                      }}
                    >
                      Na⁺
                    </span>
                  ))}
                </div>
                <span className="absolute bottom-3 left-1/2 -translate-x-1/2 font-mono text-[9px] tracking-[0.2em] uppercase text-[var(--color-accent)] whitespace-nowrap">
                  ELECTROLYTE · Na⁺ TRANSPORT
                </span>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-4 text-[12px] text-fg-tertiary">
              <div className="flex justify-between">
                <span>Anode (−)</span>
                <span className="text-fg-secondary tabular">Hard Carbon</span>
              </div>
              <div className="flex justify-between">
                <span>Cathode (+)</span>
                <span className="text-fg-secondary tabular">Layered Oxide</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideChrome>
  );
}
