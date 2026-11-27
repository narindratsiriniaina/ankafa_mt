"use client";

import { Fragment, useEffect, useRef, useState } from "react";

interface LetterRevealProps {
  text: string;
  delay?: number;
  step?: number;
  /** Durée totale de l'affichage lettre par lettre (remplace `step`) */
  duration?: number;
  /** Affichage de droite à gauche (dernière lettre en premier) */
  reverse?: boolean;
  className?: string;
}

export default function LetterReveal({
  text,
  delay = 0,
  step = 40,
  duration,
  reverse = false,
  className = "reveal-letter",
}: LetterRevealProps) {
  const ref = useRef<HTMLSpanElement>(null);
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

  const chars = Array.from(text);
  const gap =
    duration != null && chars.length > 1
      ? duration / (chars.length - 1)
      : step;
  const visibleClassName = reverse
    ? `${className} reveal-letter--rtl`
    : className;

  /* Regroupe les lettres par mot : le mot ne peut plus être coupé en milieu */
  const words: { char: string; index: number }[][] = [];
  let current: { char: string; index: number }[] = [];
  chars.forEach((char, index) => {
    if (char === " ") {
      if (current.length > 0) {
        words.push(current);
        current = [];
      }
    } else {
      current.push({ char, index });
    }
  });
  if (current.length > 0) words.push(current);

  return (
    <span ref={ref} aria-label={text}>
      {words.map((word, wordIndex) => (
        <Fragment key={`word-${wordIndex}`}>
          {wordIndex > 0 ? " " : null}
          <span aria-hidden="true" className="reveal-word">
            {word.map(({ char, index }) => (
              <span
                key={`${char}-${index}`}
                aria-hidden="true"
                className={play ? visibleClassName : "reveal-letter--pending"}
                style={{
                  animationDelay: `${delay + (reverse ? chars.length - 1 - index : index) * gap}ms`,
                }}
              >
                {char}
              </span>
            ))}
          </span>
        </Fragment>
      ))}
    </span>
  );
}
