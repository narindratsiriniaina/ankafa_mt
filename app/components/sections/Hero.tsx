"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { texts } from "@/app/lib/texts";
import LetterReveal from "@/app/components/ui/LetterReveal";

/* Démarre juste avant la fin du splash (2 s), puis entrée rapide ≈ 2 s */
const START = 1900;
const TIMING = {
  name: START + 300,
  nameUnderline: START + 850,
  specialty: START + 900,
  tagline: START + 1300,
  photo: START + 350,
  leftEyebrow: START + 750,
  leftTitle: START + 900,
  leftText: START + 1050,
  leftDivider: START + 1200,
  cta: START + 1450,
  socials: START + 1350,
  socialStagger: 130,
  decor: START + 150,
} as const;

function ArrowIcon() {
  return (
    <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  );
}

function SocialIcon({ name }: { name: "facebook" | "mail" | "github" | "linkedin" }) {
  if (name === "mail") {
    return <svg aria-hidden="true" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="m3 7 9 6 9-6M5 19h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2Z" /></svg>;
  }

  if (name === "github") {
    return <svg aria-hidden="true" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03A9.56 9.56 0 0 1 12 6.84a9.6 9.6 0 0 1 2.5.34c1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.56 4.94.36.31.68.92.68 1.86v2.73c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" /></svg>;
  }

  if (name === "linkedin") {
    return <svg aria-hidden="true" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M5.5 3A2.5 2.5 0 1 0 5.5 8 2.5 2.5 0 0 0 5.5 3ZM3.5 9.5h4v11h-4v-11Zm6.5 0h3.8v1.5h.05c.53-1 1.83-2 3.77-2 4.03 0 4.78 2.65 4.78 6.1v5.4h-4v-4.8c0-1.15-.02-2.63-1.6-2.63-1.6 0-1.85 1.25-1.85 2.55v4.88h-4v-11Z" /></svg>;
  }

  return <svg aria-hidden="true" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M14 8h3V5h-3c-2.21 0-4 1.79-4 4v2H7v3h3v5h3v-5h3l1-3h-4V9c0-.55.45-1 1-1Z" /></svg>;
}

const socials = [
  { name: "facebook" as const, label: "Facebook", href: "#contact", configured: false },
  { name: "mail" as const, label: "Gmail", href: "mailto:Narindratsiry18@gmail.com", configured: true },
  { name: "github" as const, label: "GitHub", href: "https://github.com/Narindratsiry-218I24", configured: true },
  { name: "linkedin" as const, label: "LinkedIn", href: "https://linkedin.com/in/narindra-tsiriniaina-698b90303", configured: true },
];

export default function Hero() {
  const h = texts.hero;

  return (
    <section id="accueil" className="relative isolate overflow-hidden bg-background pt-28 sm:pt-32 lg:pt-32">
      <div
        aria-hidden="true"
        className="hero-in-up absolute -left-32 top-40 -z-10 h-80 w-80 rounded-full bg-accent/10 blur-3xl"
        style={{ animationDelay: `${TIMING.decor}ms` }}
      />
      <div
        aria-hidden="true"
        className="hero-in-up absolute right-[-10rem] top-24 -z-10 h-[34rem] w-[34rem] rounded-full border-[3rem] border-accent/10"
        style={{ animationDelay: `${TIMING.decor + 150}ms` }}
      />

      <div className="mx-auto grid max-w-7xl items-start gap-4 px-5 pb-4 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,520px)_minmax(0,1fr)] lg:gap-4 lg:px-8 lg:pb-0 xl:px-0">
        {/* Texte à gauche de la photo */}
        <div className="order-2 mx-auto max-w-md text-center lg:order-1 lg:mt-48 lg:-translate-x-12 lg:justify-self-end lg:text-left">
          <div className="hero-bio-float">
            <span
              className="hero-in-left mb-4 block text-xs font-semibold uppercase tracking-[0.24em] text-accent"
              style={{ animationDelay: `${TIMING.leftEyebrow}ms` }}
            >
              Des idées aux solutions numériques.
            </span>
            <h2
              className="hero-in-left text-xl font-bold leading-tight text-foreground transition-colors duration-300 hover:text-accent sm:text-2xl"
              style={{ animationDelay: `${TIMING.leftTitle}ms` }}
            >
              Je transforme vos idées en expériences utiles.
            </h2>
            <p
              className="hero-in-left mt-4 text-sm leading-6 text-foreground/70 sm:text-[15px]"
              style={{ animationDelay: `${TIMING.leftText}ms` }}
            >
              Je conçois des applications web et mobiles intuitives, performantes et bien pensées.
            </p>
            <div
              className="hero-divider mx-auto mt-7 h-0.5 w-24 origin-left bg-gradient-to-r from-accent to-orange lg:mx-0"
              style={{ animationDelay: `${TIMING.leftDivider}ms` }}
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Colonne centrale : textes animés + photo */}
        <div className="order-1 flex flex-col items-center text-center lg:order-2">
          <h1
            className="hero-wipe max-w-[22ch] text-[22px] font-extrabold leading-[1.15] tracking-tight text-foreground sm:text-3xl lg:text-[32px]"
            style={{ animationDelay: `${TIMING.name}ms` }}
          >
            <LetterReveal
              text={h.name}
              delay={TIMING.name}
              duration={1400}
              className="reveal-letter reveal-letter--name"
            />
          </h1>
          <div
            className="hero-divider mx-auto mt-3 h-0.5 w-28 origin-center bg-gradient-to-r from-accent via-orange to-accent"
            style={{ animationDelay: `${TIMING.nameUnderline}ms` }}
            aria-hidden="true"
          />
          <p className="mt-3 text-lg font-bold text-accent sm:text-xl">
            <LetterReveal text={h.specialty} delay={TIMING.specialty} step={22} />
          </p>
          <p
            className="hero-in-up mt-1 text-xs text-foreground/65 sm:text-sm"
            style={{ animationDelay: `${TIMING.tagline}ms` }}
          >
            Architecture et conception de projets
          </p>

          {/* Photo de profil + cercle décoratif rotatif */}
          <div
            className="hero-photo-enter relative mt-6 h-[330px] w-full max-w-[460px] sm:h-[390px] lg:-mt-1 lg:h-[430px]"
            style={{ animationDelay: `${TIMING.photo}ms` }}
          >
            <div className="hero-photo-frame group absolute inset-0">
              <div
                aria-hidden="true"
                className="absolute bottom-4 left-1/2 h-[82%] w-[82%] -translate-x-1/2 rounded-[48%_52%_45%_55%/52%_45%_55%_48%] bg-accent/15"
              />
              <div
                aria-hidden="true"
                className="absolute bottom-7 left-1/2 h-[70%] w-[70%] -translate-x-1/2 rounded-full border border-accent/25"
              />

              {/* Cercle décoratif : rotation lente (la photo ne tourne pas) */}
              <div
                aria-hidden="true"
                className="absolute bottom-7 left-1/2 h-[70%] w-[70%] -translate-x-1/2"
              >
                <div className="hero-ring absolute inset-0">
                  <div className="absolute inset-0 rounded-full border border-dashed border-accent/55 shadow-[0_0_22px_rgba(192,138,62,0.28)] transition-shadow duration-500 group-hover:shadow-[0_0_36px_rgba(210,118,47,0.5)]" />
                  <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange shadow-[0_0_14px_var(--orange)]" />
                  <span className="absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 translate-y-1/2 rounded-full bg-accent shadow-[0_0_12px_var(--accent)]" />
                  <span className="absolute left-0 top-1/2 h-1.5 w-1.5 -translate-y-1/2 -translate-x-1/2 rounded-full bg-orange/80 shadow-[0_0_10px_var(--orange)]" />
                </div>
              </div>

              <Image
                src="/images/narindra.png"
                alt={h.imageAlt}
                fill
                priority
                sizes="(max-width: 768px) 90vw, 480px"
                className="relative z-10 object-contain object-bottom"
              />
            </div>

          <div
            className="hero-in-up absolute bottom-1 left-1/2 z-20 flex w-max max-w-[calc(100%-1rem)] -translate-x-1/2 gap-2 rounded-full border border-white/70 bg-background/95 p-1.5 shadow-lg backdrop-blur-sm sm:gap-3"
              style={{ animationDelay: `${TIMING.cta}ms` }}
            >
              <a href="#projet" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 py-3 text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent/90 hover:shadow-[0_8px_20px_rgba(192,138,62,0.4)] active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:px-6 sm:text-sm">Voir mes projets <ArrowIcon /></a>
              <a href="#contact" className="inline-flex min-h-11 items-center rounded-full border border-foreground/20 bg-white/90 px-5 py-3 text-xs font-semibold text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-accent hover:bg-white hover:text-accent active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:px-6 sm:text-sm">Me contacter</a>
            </div>
          </div>
        </div>

        {/* Réseaux sociaux */}
        <div className="order-3 flex flex-row justify-center gap-3 lg:mt-48 lg:translate-x-12 lg:flex-col lg:items-start lg:justify-self-start">
          <p className="sr-only">Réseaux sociaux</p>
          {socials.map((social, index) => {
            const style = { "--d": `${TIMING.socials + index * TIMING.socialStagger}ms` } as CSSProperties;

            return social.configured ? (
              <div key={social.label} className="hero-social" style={style}>
                <a
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={social.label}
                  title={social.label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-foreground/15 bg-white/60 text-foreground transition-all duration-300 ease-out hover:-translate-y-1 hover:rotate-6 hover:scale-110 hover:border-accent hover:bg-accent hover:text-white hover:shadow-[0_10px_24px_rgba(192,138,62,0.35)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                >
                  <SocialIcon name={social.name} />
                </a>
              </div>
            ) : (
              <div key={social.label} className="hero-social" style={style}>
                <span
                  title="Lien Facebook non configuré"
                  aria-label="Facebook, lien non configuré"
                  className="flex h-11 w-11 cursor-not-allowed items-center justify-center rounded-full border border-foreground/10 bg-white/40 text-foreground/40"
                >
                  <SocialIcon name={social.name} />
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
