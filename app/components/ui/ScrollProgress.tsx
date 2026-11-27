"use client";

import { useEffect, useState } from "react";

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      const ratio = max > 0 ? doc.scrollTop / max : 0;
      setProgress(Math.min(100, Math.max(0, ratio * 100)));
      setVisible(doc.scrollTop > 240);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <>
      <div
        className="fixed inset-x-0 top-0 z-[60] h-[3px] bg-foreground/10"
        role="progressbar"
        aria-label="Progression de lecture"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(progress)}
      >
        <div
          className="h-full w-full origin-left bg-gradient-to-r from-accent to-orange transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${progress / 100})` }}
        />
      </div>

      <span
        aria-hidden="true"
        className={`fixed bottom-6 left-6 z-40 rounded-full border border-accent/30 bg-white/85 px-3 py-1.5 text-[11px] font-bold tabular-nums text-accent shadow-[0_8px_20px_rgba(46,31,20,0.12)] backdrop-blur transition-all duration-300 ${
          visible
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-3 opacity-0"
        }`}
      >
        {Math.round(progress)}%
      </span>
    </>
  );
}
