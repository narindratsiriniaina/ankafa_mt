"use client";

import { useEffect, useRef, useState } from "react";
import { texts } from "@/app/lib/texts";
import LetterReveal from "@/app/components/ui/LetterReveal";
import SectionDescription from "@/app/components/ui/SectionDescription";

const ICON_SIZE = 22;
const REVEAL_STAGGER = 90;

const icons: Record<string, React.ReactNode> = {
  spring: (
    <svg width={ICON_SIZE} height={ICON_SIZE} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M18 8h1a4 4 0 010 8h-1" />
      <path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z" />
      <path d="M6 1v3M10 1v3M14 1v3" />
    </svg>
  ),
  angular: (
    <svg width={ICON_SIZE} height={ICON_SIZE} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M12 2L2.5 5.5l1.5 13L12 22l8-3.5 1.5-13L12 2z" />
      <path d="M12 6l-3.5 11M12 6l3.5 11M8.5 14h7" />
    </svg>
  ),
  next: (
    <svg width={ICON_SIZE} height={ICON_SIZE} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="10" />
      <path d="M8.5 8v8M8.5 8l7 8.5M15.5 8v5" />
    </svg>
  ),
  scrum: (
    <svg width={ICON_SIZE} height={ICON_SIZE} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <circle cx="9" cy="7" r="3" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M3 20v-1a5 5 0 015-5h2a5 5 0 015 5v1" />
      <path d="M17 14a4 4 0 013.5 4v2" />
    </svg>
  ),
  git: (
    <svg width={ICON_SIZE} height={ICON_SIZE} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <circle cx="6" cy="6" r="2.5" />
      <circle cx="6" cy="18" r="2.5" />
      <circle cx="18" cy="8" r="2.5" />
      <path d="M6 8.5v7M8.5 6h5a4 4 0 014 4v0M18 10.5c0 4-4 4.5-8 5.5" />
    </svg>
  ),
  docker: (
    <svg width={ICON_SIZE} height={ICON_SIZE} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <rect x="3" y="10" width="4" height="4" />
      <rect x="8" y="10" width="4" height="4" />
      <rect x="13" y="10" width="4" height="4" />
      <rect x="8" y="5" width="4" height="4" />
      <path d="M2 14.5c3 3 6.5 4 11 4 4.5 0 7.5-2 8.5-5.5-1.5-.5-3-.5-4-1.5" />
    </svg>
  ),
  jenkins: (
    <svg width={ICON_SIZE} height={ICON_SIZE} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1" />
    </svg>
  ),
  actions: (
    <svg width={ICON_SIZE} height={ICON_SIZE} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="10" />
      <path d="M10 8.5l6 3.5-6 3.5v-7z" />
    </svg>
  ),
};

const skills = texts.skills.items;
const skillCount = skills.length;
const trackItems = [...skills, ...skills];

export default function Skills() {
  const s = texts.skills;
  const [pos, setPos] = useState({ i: 0, d: 1 });
  const [paused, setPaused] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = rootRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setPos(({ i, d }) => {
        const n = i + d;
        if (n >= skillCount - 1) return { i: skillCount - 1, d: -1 };
        if (n <= 0) return { i: 0, d: 1 };
        return { i: n, d };
      });
    }, 3000);
    return () => window.clearInterval(id);
  }, [paused]);

  const prev = () =>
    setPos(({ i }) => {
      const n = Math.max(0, i - 1);
      return { i: n, d: n <= 0 ? 1 : -1 };
    });

  const next = () =>
    setPos(({ i }) => {
      const n = Math.min(skillCount - 1, i + 1);
      return { i: n, d: n >= skillCount - 1 ? -1 : 1 };
    });

  const goTo = (target: number) =>
    setPos((p) => ({
      i: target,
      d: target === p.i ? p.d : target > p.i ? 1 : -1,
    }));

  return (
    <section id="competences" className="px-5 py-20 sm:px-8 lg:py-28 xl:px-0">
      <div
        ref={rootRef}
        className={`mx-auto max-w-7xl ${revealed ? "skills-revealed" : ""}`}
      >
        <div className="mb-14 max-w-3xl">
          <span className="inline-block text-xs font-semibold tracking-widest text-accent mb-4 uppercase">
            {s.title}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 leading-tight">
            <LetterReveal text={s.heading} duration={1500} />
          </h2>
          <SectionDescription className="text-base sm:text-lg text-foreground/70 leading-relaxed">
            {s.description}
          </SectionDescription>
        </div>

        <div
          className="overflow-hidden"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div
            className="skills-track"
            style={{ transform: `translateX(calc(${-pos.i} * var(--skill-card-w)))` }}
          >
            {trackItems.map((skill, i) => (
              <div
                key={`${skill.name}-${i}`}
                className="skills-card"
                style={{ animationDelay: `${(i % skillCount) * REVEAL_STAGGER}ms` }}
              >
                <article className="group flex h-full flex-col items-center rounded-2xl border border-foreground/10 bg-white/70 p-5 text-center shadow-[0_2px_12px_rgba(46,31,20,0.05)] transition-all duration-500 ease-out hover:-translate-y-[5px] hover:border-accent/40 hover:shadow-[0_16px_34px_rgba(46,31,20,0.12)]">
                  <div className="mb-4 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent transition-all duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-105 group-hover:bg-accent group-hover:text-white">
                    {icons[skill.icon]}
                  </div>
                  <h3 className="text-sm font-semibold leading-snug text-foreground sm:text-[15px]">
                    {skill.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-foreground/60">
                    {skill.category}
                  </p>
                </article>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-7 flex items-center justify-center gap-4">
          <button
            onClick={prev}
            aria-label="Compétence précédente"
            className="w-9 h-9 rounded-lg border border-accent text-accent flex items-center justify-center transition-colors hover:bg-accent hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>

          <div className="flex items-center gap-2" aria-label="Pagination des compétences">
            {skills.map((skill, i) => (
              <button
                key={skill.name}
                onClick={() => goTo(i)}
                aria-current={pos.i === i}
                aria-label={`Aller à la compétence ${skill.name}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  pos.i === i ? "w-5 bg-accent" : "w-1.5 bg-foreground/20 hover:bg-accent/50"
                }`}
              />
            ))}
          </div>

          <button
            onClick={next}
            aria-label="Compétence suivante"
            className="w-9 h-9 rounded-lg border border-accent text-accent flex items-center justify-center transition-colors hover:bg-accent hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
