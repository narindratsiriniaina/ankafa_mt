"use client";

import { useEffect, useRef, useState } from "react";
import { texts } from "@/app/lib/texts";
import LetterReveal from "@/app/components/ui/LetterReveal";
import SectionDescription from "@/app/components/ui/SectionDescription";

interface ServiceItem {
  step: string;
  title: string;
  description: string;
  tags: string[];
}

const SERVICES_DATA: ServiceItem[] = [
  {
    step: "01",
    title: "Architecture & Conception",
    description:
      "Analyse des besoins, architecture logicielle, modélisation UML et conception technique des projets.",
    tags: ["UML", "Analyse", "Agile / Scrum"],
  },
  {
    step: "02",
    title: "UI / UX & Design",
    description:
      "Conception d'interfaces, expérience utilisateur, maquettes et prototypes responsive et ergonomiques.",
    tags: ["Figma", "Design System", "Prototypage"],
  },
  {
    step: "03",
    title: "Développement Web & Mobile",
    description:
      "Développement d'applications Web et mobile, intégration Frontend et Backend, création d'applications performantes.",
    tags: ["Next.js", "Flutter", "React", "Backend"],
  },
  {
    step: "04",
    title: "Hébergement & DevOps",
    description:
      "Configuration serveur, hébergement d'applications, déploiement et mise en production, maintenance et intégration continue.",
    tags: ["Docker", "CI/CD", "Serveur", "VPS"],
  },
];

function ServiceIllustration({ index }: { index: number }) {
  switch (index) {
    case 0:
      return (
        <svg viewBox="0 0 220 112" className="h-full w-full" aria-hidden="true">
          <rect x="18" y="14" width="128" height="84" rx="10" fill="var(--accent)" fillOpacity="0.1" />
          <rect x="28" y="24" width="46" height="8" rx="4" fill="var(--accent)" />
          <rect x="28" y="39" width="66" height="7" rx="3.5" fill="var(--foreground)" fillOpacity="0.75" />
          <rect x="28" y="52" width="54" height="7" rx="3.5" fill="var(--foreground)" fillOpacity="0.45" />
          <rect x="28" y="68" width="44" height="18" rx="5" fill="#FFFFFF" stroke="var(--accent)" strokeOpacity="0.35" strokeWidth="1.5" />
          <rect x="78" y="68" width="44" height="18" rx="5" fill="#FFFFFF" stroke="var(--foreground)" strokeOpacity="0.15" strokeWidth="1.5" />
          <path d="M50 62 V68 M100 62 V68 M50 62 H100" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          <rect x="156" y="22" width="44" height="76" rx="10" fill="#FFFFFF" stroke="var(--foreground)" strokeOpacity="0.14" strokeWidth="1.5" />
          <rect x="164" y="33" width="28" height="14" rx="4" fill="var(--accent)" fillOpacity="0.2" />
          <rect x="164" y="53" width="28" height="5" rx="2.5" fill="var(--foreground)" fillOpacity="0.4" />
          <rect x="164" y="63" width="20" height="5" rx="2.5" fill="var(--foreground)" fillOpacity="0.22" />
          <circle cx="186" cy="83" r="5" fill="var(--orange)" />
        </svg>
      );
    case 1:
      return (
        <svg viewBox="0 0 220 112" className="h-full w-full" aria-hidden="true">
          <rect x="18" y="14" width="132" height="84" rx="10" fill="var(--accent)" fillOpacity="0.1" />
          <rect x="28" y="24" width="112" height="14" rx="5" fill="#FFFFFF" stroke="var(--foreground)" strokeOpacity="0.1" strokeWidth="1.2" />
          <circle cx="38" cy="31" r="3" fill="var(--orange)" />
          <circle cx="48" cy="31" r="3" fill="var(--accent)" />
          <circle cx="58" cy="31" r="3" fill="var(--foreground)" fillOpacity="0.25" />
          <rect x="28" y="45" width="52" height="42" rx="6" fill="var(--accent)" fillOpacity="0.22" />
          <circle cx="54" cy="66" r="10" fill="var(--accent)" fillOpacity="0.45" />
          <rect x="88" y="46" width="52" height="11" rx="4" fill="var(--foreground)" fillOpacity="0.7" />
          <rect x="88" y="62" width="44" height="7" rx="3.5" fill="var(--foreground)" fillOpacity="0.3" />
          <rect x="88" y="74" width="34" height="12" rx="6" fill="var(--orange)" />
          <rect x="158" y="28" width="42" height="70" rx="9" fill="#FFFFFF" stroke="var(--foreground)" strokeOpacity="0.14" strokeWidth="1.5" />
          <rect x="165" y="38" width="28" height="22" rx="4" fill="var(--orange)" fillOpacity="0.2" />
          <rect x="165" y="66" width="28" height="5" rx="2.5" fill="var(--foreground)" fillOpacity="0.45" />
          <rect x="165" y="76" width="18" height="5" rx="2.5" fill="var(--accent)" />
        </svg>
      );
    case 2:
      return (
        <svg viewBox="0 0 220 112" className="h-full w-full" aria-hidden="true">
          <rect x="18" y="14" width="132" height="84" rx="10" fill="var(--foreground)" fillOpacity="0.92" />
          <circle cx="31" cy="25" r="2.8" fill="var(--orange)" />
          <circle cx="41" cy="25" r="2.8" fill="var(--accent)" />
          <circle cx="51" cy="25" r="2.8" fill="#FFFFFF" fillOpacity="0.35" />
          <rect x="29" y="38" width="38" height="6" rx="3" fill="var(--accent)" />
          <rect x="73" y="38" width="44" height="6" rx="3" fill="#FFFFFF" fillOpacity="0.45" />
          <rect x="38" y="50" width="64" height="6" rx="3" fill="#FFFFFF" fillOpacity="0.75" />
          <rect x="38" y="62" width="48" height="6" rx="3" fill="var(--orange)" fillOpacity="0.85" />
          <rect x="29" y="74" width="78" height="6" rx="3" fill="#FFFFFF" fillOpacity="0.35" />
          <rect x="158" y="24" width="42" height="74" rx="9" fill="#FFFFFF" stroke="var(--foreground)" strokeOpacity="0.16" strokeWidth="1.5" />
          <rect x="165" y="34" width="28" height="16" rx="4" fill="var(--accent)" fillOpacity="0.22" />
          <rect x="165" y="56" width="28" height="6" rx="3" fill="var(--foreground)" fillOpacity="0.5" />
          <rect x="165" y="67" width="22" height="6" rx="3" fill="var(--foreground)" fillOpacity="0.25" />
          <circle cx="179" cy="84" r="4.5" fill="var(--accent)" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 220 112" className="h-full w-full" aria-hidden="true">
          <rect x="18" y="14" width="124" height="84" rx="10" fill="var(--accent)" fillOpacity="0.1" />
          <rect x="30" y="25" width="100" height="17" rx="5" fill="#FFFFFF" stroke="var(--foreground)" strokeOpacity="0.12" strokeWidth="1.2" />
          <circle cx="41" cy="33.5" r="3" fill="var(--accent)" />
          <rect x="50" y="31" width="44" height="5" rx="2.5" fill="var(--foreground)" fillOpacity="0.55" />
          <rect x="30" y="48" width="100" height="17" rx="5" fill="#FFFFFF" stroke="var(--foreground)" strokeOpacity="0.12" strokeWidth="1.2" />
          <circle cx="41" cy="56.5" r="3" fill="var(--orange)" />
          <rect x="50" y="54" width="54" height="5" rx="2.5" fill="var(--foreground)" fillOpacity="0.55" />
          <rect x="30" y="71" width="100" height="17" rx="5" fill="#FFFFFF" stroke="var(--foreground)" strokeOpacity="0.12" strokeWidth="1.2" />
          <circle cx="41" cy="79.5" r="3" fill="var(--accent)" />
          <rect x="50" y="77" width="38" height="5" rx="2.5" fill="var(--foreground)" fillOpacity="0.55" />
          <path
            d="M142 54 Q153 42 164 54 T186 54"
            stroke="var(--orange)"
            strokeWidth="2.5"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="186" cy="54" r="14" fill="var(--accent)" fillOpacity="0.18" stroke="var(--accent)" strokeWidth="1.8" />
          <path
            d="M180 54 l4 4 l8 -8"
            stroke="var(--accent)"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </svg>
      );
  }
}

export default function Services() {
  const s = texts.services;
  const gridRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = gridRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.16, rootMargin: "0px 0px -40px" }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" className="px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-3xl">
          <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-widest text-accent">
            {s.title}
          </span>
          <h2 className="mb-4 text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl">
            <LetterReveal text={s.heading} duration={1500} />
          </h2>
          <SectionDescription className="text-base leading-relaxed text-foreground/75 sm:text-lg">
            {s.description}
          </SectionDescription>
        </div>

        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6"
        >
          {SERVICES_DATA.map((service, index) => (
            <div
              key={service.title}
              style={{
                transitionDelay: isVisible ? `${index * 150}ms` : "0ms",
              }}
              className={`h-full transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[opacity,transform] ${
                isVisible
                  ? "translate-x-0 scale-100 opacity-100"
                  : "-translate-x-7 scale-[0.95] opacity-0"
              }`}
            >
              <article className="group flex h-full flex-col rounded-2xl border border-foreground/10 bg-[#FBF8F2] p-5 shadow-[0_12px_34px_rgba(46,31,20,0.08)] transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/45 hover:shadow-[0_20px_44px_rgba(46,31,20,0.13)]">
                <div className="relative mb-5 h-32 w-full overflow-hidden rounded-xl border border-foreground/8 bg-background/70 p-2.5">
                  <span className="absolute left-2.5 top-2.5 rounded-full bg-accent/15 px-2.5 py-0.5 text-[11px] font-bold tracking-wider text-accent">
                    {service.step}
                  </span>
                  <ServiceIllustration index={index} />
                </div>

                <h3 className="text-lg font-bold leading-snug text-foreground transition-colors duration-300 group-hover:text-accent">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-foreground/75">
                  {service.description}
                </p>

                <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-accent/20 bg-accent/10 px-2.5 py-1 text-[11px] font-semibold text-foreground/80 transition-colors duration-200 group-hover:border-accent/35 group-hover:bg-accent/15"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
