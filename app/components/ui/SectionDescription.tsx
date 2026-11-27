"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

interface SectionDescriptionProps {
  children: ReactNode;
  /** Délai avant apparition, une fois la section visible (ms) */
  delay?: number;
  className?: string;
}

/**
 * Description de section : reste masquée jusqu'à ce que le titre
 * ait fini de s'afficher, puis apparaît en fondu.
 */
export default function SectionDescription({
  children,
  delay = 1800,
  className = "",
}: SectionDescriptionProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [play, setPlay] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (typeof IntersectionObserver === "undefined") {
      const frame = window.requestAnimationFrame(() => setPlay(true));
      return () => window.cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPlay(true);
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: "0px 0px -40px 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const style = { "--section-desc-delay": `${delay}ms` } as CSSProperties;

  return (
    <p
      ref={ref}
      style={style}
      className={`section-desc ${play ? "section-desc--play" : ""} ${className}`.trim()}
    >
      {children}
    </p>
  );
}
