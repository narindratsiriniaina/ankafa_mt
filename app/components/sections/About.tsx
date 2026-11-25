"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { texts } from "@/app/lib/texts";
import LetterReveal from "@/app/components/ui/LetterReveal";

/* Chronologie d'entrée de la section (déclenchée à la visibilité) — ~3 s au total */
const TIMING = {
  photo: 0,
  eyebrow: 50,
  eyebrowStep: 25,
  heading: 350,
  headingStep: 35,
  quote: 1300,
  skillsTitle: 1500,
  barStart: 1700,
  barStagger: 90,
  barDuration: 800,
  infoStart: 1750,
  infoStagger: 60,
} as const;

export default function About() {
  const a = texts.about;
  const personalInfo = a.personalInfo;
  const skillBars = a.skillBars;

  const rootRef = useRef<HTMLDivElement>(null);
  const valueRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const [revealed, setRevealed] = useState(false);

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
      { threshold: 0.12 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!revealed) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      skillBars.forEach((skill, index) => {
        const node = valueRefs.current[index];
        if (node) node.textContent = `${skill.value}%`;
      });
      return;
    }

    const timers: number[] = [];
    const frames: number[] = [];

    valueRefs.current.forEach((node) => {
      if (node) node.textContent = "0%";
    });

    skillBars.forEach((skill, index) => {
      const timer = window.setTimeout(() => {
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / TIMING.barDuration);
          const eased = 1 - Math.pow(1 - progress, 3);
          const node = valueRefs.current[index];
          if (node) node.textContent = `${Math.round(skill.value * eased)}%`;
          if (progress < 1) frames.push(window.requestAnimationFrame(tick));
        };
        frames.push(window.requestAnimationFrame(tick));
      }, TIMING.barStart + index * TIMING.barStagger);
      timers.push(timer);
    });

    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      frames.forEach((frame) => window.cancelAnimationFrame(frame));
    };
  }, [revealed, skillBars]);

  return (
    <section id="apropos" className="px-5 py-20 sm:px-8 lg:py-28 xl:px-0">
      <div
        ref={rootRef}
        className={`mx-auto max-w-7xl ${revealed ? "about-revealed" : ""}`}
      >
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Photo de profil */}
          <div className="lg:col-span-5">
            <div
              className="about-photo mx-auto w-full max-w-md"
              style={{ animationDelay: `${TIMING.photo}ms` }}
            >
              <div className="about-photo-frame relative aspect-square w-full overflow-hidden rounded-3xl shadow-[0_18px_45px_rgba(46,31,20,0.14)]">
                <Image
                  src="/images/tsiry.png"
                  alt={a.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 40vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Présentation, citation, compétences, informations */}
          <div className="lg:col-span-7">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-accent">
              <LetterReveal
                text={a.title}
                delay={TIMING.eyebrow}
                step={TIMING.eyebrowStep}
                className="about-letter"
              />
            </p>

            <h2
              className="about-wipe mb-6 text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl"
              style={{ animationDelay: `${TIMING.heading}ms` }}
            >
              <LetterReveal
                text={a.heading}
                delay={TIMING.heading}
                step={TIMING.headingStep}
                className="about-letter"
              />
            </h2>

            <blockquote
              className="about-quote mb-9 border-l-2 border-accent/70 pl-5 text-sm italic leading-relaxed text-foreground/75 sm:text-base"
              style={{ animationDelay: `${TIMING.quote}ms` }}
            >
              {a.quote}
            </blockquote>

            {/* Barres de progression */}
            <div
              className="about-fade-up mb-10"
              style={{ animationDelay: `${TIMING.skillsTitle}ms` }}
            >
              <h3 className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-accent">
                {a.skillsTitle}
              </h3>
              <div className="space-y-4">
                {skillBars.map((skill, index) => (
                  <div key={skill.label}>
                    <div className="mb-1.5 flex items-baseline justify-between gap-4">
                      <span className="text-sm font-medium text-foreground">
                        {skill.label}
                      </span>
                      <span
                        ref={(node) => {
                          valueRefs.current[index] = node;
                        }}
                        className="text-sm font-semibold tabular-nums text-accent"
                      >
                        {skill.value}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-foreground/10">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-accent to-orange transition-[width] ease-out"
                        style={{
                          width: revealed ? `${skill.value}%` : "0%",
                          transitionDuration: `${TIMING.barDuration}ms`,
                          transitionDelay: `${TIMING.barStart + index * TIMING.barStagger}ms`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Informations personnelles */}
            <div className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
              {personalInfo.map((info, index) => {
                const label = info.label.toLowerCase();
                const isEmail = label.includes("email");
                const isPhone = label.includes("téléphone") || label.includes("telephone");
                const valueClassName =
                  "block text-[15px] font-semibold text-foreground transition-colors duration-300 hover:text-accent";

                return (
                  <div
                    key={info.label}
                    className="about-info"
                    style={{
                      animationDelay: `${TIMING.infoStart + index * TIMING.infoStagger}ms`,
                    }}
                  >
                    <span className="about-info-marker" aria-hidden="true" />
                    <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-foreground/45">
                      {info.label}
                    </p>
                    {isEmail ? (
                      <a href={`mailto:${info.value}`} className={valueClassName}>
                        {info.value}
                      </a>
                    ) : isPhone ? (
                      <a
                        href={`tel:${info.value.replace(/\s+/g, "")}`}
                        className={valueClassName}
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p className={valueClassName}>{info.value}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
