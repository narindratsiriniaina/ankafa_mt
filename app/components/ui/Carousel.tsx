"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type TouchEvent,
  type FocusEvent,
  type KeyboardEvent,
} from "react";

type Props = {
  items: ReactNode[];
  label: string;
  interval?: number;
  className?: string;
};

const SWIPE_THRESHOLD = 45;

function offsetOf(index: number, active: number, count: number) {
  const raw = (((index - active) % count) + count) % count;
  return raw > count / 2 ? raw - count : raw;
}

function stateOf(offset: number) {
  if (offset === 0) return "active";
  if (offset === -1) return "left";
  if (offset === 1) return "right";
  return "hidden";
}

export default function Carousel({
  items,
  label,
  interval = 3600,
  className = "",
}: Props) {
  const count = items.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const wrap = useCallback(
    (i: number) => (count > 0 ? ((i % count) + count) % count : 0),
    [count]
  );

  const current = wrap(active);

  const next = useCallback(() => setActive((a) => wrap(a + 1)), [wrap]);
  const prev = useCallback(() => setActive((a) => wrap(a - 1)), [wrap]);
  const goTo = useCallback((i: number) => setActive(wrap(i)), [wrap]);

  useEffect(() => {
    if (paused || count < 2 || interval <= 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setActive((a) => wrap(a + 1)), interval);
    return () => window.clearInterval(id);
  }, [paused, count, interval, wrap]);

  useEffect(() => {
    const onVisibility = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    setPaused(true);
    const t = e.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY };
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    setPaused(false);
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) > SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) next();
      else prev();
    }
  };

  const handleBlur = (e: FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
      setPaused(false);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    }
  };

  if (count === 0) return null;

  return (
    <div className={`coverflow-root ${className}`}>
      <div
        className="coverflow"
        role="group"
        aria-roledescription="carrousel"
        aria-label={label}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={handleBlur}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onKeyDown={handleKeyDown}
      >
        <span className="coverflow__glow" aria-hidden="true" />

        <div className="coverflow__viewport">
          {items.map((node, i) => {
            const offset = offsetOf(i, current, count);
            const state = stateOf(offset);
            return (
              <div
                key={i}
                className="coverflow__card"
                data-state={state}
                inert={state === "hidden" ? true : undefined}
                style={{ ["--o" as string]: offset } as React.CSSProperties}
                onClick={() => {
                  if (state !== "active") goTo(i);
                }}
              >
                <div className="coverflow__float">
                  <div className="coverflow__body">{node}</div>
                </div>
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={prev}
          aria-label="Projet précédent"
          className="coverflow__btn coverflow__btn--prev"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>

        <button
          type="button"
          onClick={next}
          aria-label="Projet suivant"
          className="coverflow__btn coverflow__btn--next"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      </div>

      <div className="coverflow__dots">
        {items.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Aller au projet ${i + 1}`}
            aria-current={i === current}
            className={`coverflow__dot ${
              i === current ? "coverflow__dot--active" : ""
            }`}
          />
        ))}
      </div>

      <p className="sr-only" aria-live="polite">
        {`Projet ${current + 1} sur ${count}`}
      </p>
    </div>
  );
}
