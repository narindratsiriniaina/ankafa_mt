"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { texts } from "@/app/lib/texts";
import LetterReveal from "@/app/components/ui/LetterReveal";

/* Chronologie d'entrée de la section (déclenchée à la visibilité) */
const TIMING = {
  photo: 0,
  eyebrow: 120,
  eyebrowStep: 25,
  heading: 350,
  quote: 1950,
  bio: 2550,
  infoStart: 3150,
  infoStagger: 60,
} as const;

export default function About() {
  const a = texts.about;
  const personalInfo = a.personalInfo;

  const rootRef = useRef<HTMLDivElement>(null);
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

  return (
    <section id="apropos" className="px-5 py-20 sm:px-8 lg:py-28 xl:px-0">
      <div
        ref={rootRef}
        className={`mx-auto max-w-7xl ${revealed ? "about-revealed" : ""}`}
      >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Photo de profil */}
          <div className="lg:col-span-5">
            <div
              className="about-photo relative mx-auto w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[360px]"
              style={{ animationDelay: `${TIMING.photo}ms` }}
            >
              <span
                aria-hidden="true"
                className="about-photo-halo absolute -inset-3 rounded-[26px] border border-accent/30 sm:-inset-4"
              />
              <div className="about-photo-frame relative aspect-square w-full overflow-hidden rounded-[22px] bg-gradient-to-br from-[#FCF9F3] via-[#F6EFE2] to-[#EFE3CF] shadow-[0_18px_45px_rgba(46,31,20,0.14)]">
                <Image
                  src="/images/tsiry.png"
                  alt={a.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 80vw, 30vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>

          {/* Présentation, citation, biographie et informations */}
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
              className="about-wipe mb-5 text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl"
              style={{ animationDelay: `${TIMING.heading}ms` }}
            >
              <LetterReveal
                text={a.heading}
                delay={TIMING.heading}
                duration={1500}
                className="about-letter"
              />
            </h2>

            <blockquote
              className="about-quote mb-6 border-l-2 border-accent/70 pl-5 text-sm italic leading-relaxed text-foreground/75 sm:text-base"
              style={{ animationDelay: `${TIMING.quote}ms` }}
            >
              {a.quote}
            </blockquote>

            <p
              className="about-fade-up mb-9 max-w-2xl text-[15px] leading-relaxed text-foreground/70"
              style={{ animationDelay: `${TIMING.bio}ms` }}
            >
              {a.bio}
            </p>

            {/* Informations personnelles — deux colonnes */}
            <div className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
              {personalInfo.map((info, index) => {
                const label = info.label.toLowerCase();
                const isEmail = label.includes("email");
                const isPhone =
                  label.includes("téléphone") || label.includes("telephone");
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
