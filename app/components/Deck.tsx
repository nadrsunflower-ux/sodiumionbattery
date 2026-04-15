"use client";

import { CSSProperties, useCallback, useEffect, useRef, useState } from "react";
import { slides } from "../slides";
import { ProgressRail } from "./motifs/ProgressRail";
import { Overview } from "./Overview";

export function Deck() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [showOverview, setShowOverview] = useState(false);
  const [scale, setScale] = useState(1);
  const stageRef = useRef<HTMLDivElement>(null);
  const total = slides.length;

  const overviewRef = useRef(showOverview);
  useEffect(() => { overviewRef.current = showOverview; }, [showOverview]);

  // Fit-to-viewport
  useEffect(() => {
    const fit = () => {
      setScale(Math.min(window.innerWidth / 1920, window.innerHeight / 1080));
    };
    fit();
    window.addEventListener("resize", fit);
    window.addEventListener("orientationchange", fit);
    return () => {
      window.removeEventListener("resize", fit);
      window.removeEventListener("orientationchange", fit);
    };
  }, []);

  // ── Navigation: state updater callbacks (no refs, no race conditions) ──
  const next = useCallback(() => {
    setIndex((cur) => {
      const n = Math.min(total - 1, cur + 1);
      if (n !== cur) setDirection(1);
      return n;
    });
  }, [total]);

  const prev = useCallback(() => {
    setIndex((cur) => {
      const n = Math.max(0, cur - 1);
      if (n !== cur) setDirection(-1);
      return n;
    });
  }, []);

  const gotoIndex = useCallback(
    (target: number) => {
      setIndex((cur) => {
        const n = Math.max(0, Math.min(total - 1, target));
        if (n !== cur) setDirection(n > cur ? 1 : -1);
        return n;
      });
    },
    [total]
  );

  // ── Keyboard nav — document only, bubble phase ──
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) {
        return;
      }
      const code = e.code;
      const key = e.key;

      if (overviewRef.current) {
        if (code === "Escape" || key === "Escape") setShowOverview(false);
        return;
      }

      if (
        code === "ArrowRight" || code === "PageDown" || code === "Space" ||
        key === "ArrowRight"  || key === "PageDown"  || key === " " || key === "Spacebar"
      ) { e.preventDefault(); next(); return; }

      if (
        code === "ArrowLeft" || code === "PageUp" ||
        key === "ArrowLeft"  || key === "PageUp"
      ) { e.preventDefault(); prev(); return; }

      if (code === "Home" || key === "Home") { e.preventDefault(); gotoIndex(0); return; }
      if (code === "End"  || key === "End")  { e.preventDefault(); gotoIndex(total - 1); return; }
      if (key === "Escape" || key === "o" || key === "O") { setShowOverview((v) => !v); return; }
      if (key === "f" || key === "F") {
        if (document.fullscreenElement) document.exitFullscreen();
        else document.documentElement.requestFullscreen?.();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [next, prev, gotoIndex, total]);

  // Touch swipe
  useEffect(() => {
    let startX = 0;
    let startY = 0;
    const onStart = (e: TouchEvent) => {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    };
    const onEnd = (e: TouchEvent) => {
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) next();
        else prev();
      }
    };
    const el = stageRef.current;
    if (!el) return;
    el.addEventListener("touchstart", onStart, { passive: true });
    el.addEventListener("touchend", onEnd, { passive: true });
    return () => {
      el.removeEventListener("touchstart", onStart);
      el.removeEventListener("touchend", onEnd);
    };
  }, [next, prev]);

  const Current = slides[index].Component;
  const canvasStyle: CSSProperties = { ["--canvas-scale" as never]: scale };

  const atStart = index === 0;
  const atEnd = index === total - 1;

  return (
    <div ref={stageRef} className="slide-stage">
      <div className="slide-canvas" style={canvasStyle} key={index}>
        <div
          className={
            direction === 1 ? "slide-layer slide-enter" : "slide-layer slide-enter-back"
          }
        >
          <Current />
        </div>
        <div className="beam" key={`beam-${index}`} />
      </div>

      <ProgressRail current={index + 1} total={total} title={slides[index].title} />

      {/* Visible nav controls — bottom center */}
      <div className="fixed bottom-12 left-1/2 -translate-x-1/2 z-[60] flex items-center gap-3">
        <button
          type="button"
          onClick={prev}
          disabled={atStart}
          aria-label="이전 슬라이드"
          className="h-12 w-12 rounded-full grid place-items-center
                     bg-[#1a2138]/85 backdrop-blur-md border border-white/15
                     text-white transition-all
                     hover:bg-[var(--color-primary-soft)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]
                     disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
        </button>
        <div className="px-4 h-10 rounded-full bg-[#1a2138]/85 backdrop-blur-md border border-white/15 grid place-items-center font-mono text-[11px] tracking-[0.18em] text-white/80 tabular-nums">
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </div>
        <button
          type="button"
          onClick={next}
          disabled={atEnd}
          aria-label="다음 슬라이드"
          className="h-12 w-12 rounded-full grid place-items-center
                     bg-[#1a2138]/85 backdrop-blur-md border border-white/15
                     text-white transition-all
                     hover:bg-[var(--color-primary-soft)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]
                     disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6" /></svg>
        </button>
      </div>

      {/* Help hint */}
      <div className="fixed bottom-5 right-5 z-50 flex gap-2 text-[10px] tracking-[0.18em] text-fg-tertiary uppercase font-mono pointer-events-none">
        <span className="px-2 py-1 rounded border border-line-subtle">← →</span>
        <span className="px-2 py-1 rounded border border-line-subtle">F · Fullscreen</span>
        <span className="px-2 py-1 rounded border border-line-subtle">O · Overview</span>
      </div>

      {showOverview && (
        <Overview
          current={index}
          onSelect={(i) => {
            setShowOverview(false);
            gotoIndex(i);
          }}
          onClose={() => setShowOverview(false)}
        />
      )}
    </div>
  );
}
