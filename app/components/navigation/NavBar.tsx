"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { texts } from "@/app/lib/texts";

const navLinks = [
  { href: "#accueil", label: texts.nav.home },
  { href: "#apropos", label: texts.nav.about },
  { href: "#formation", label: texts.nav.training },
  { href: "#projet", label: texts.nav.projects },
  { href: "#contact", label: texts.nav.contact },
];

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("#accueil");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.href.slice(1)))
      .filter((element): element is HTMLElement => element !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const desktop = window.matchMedia("(min-width: 768px)");
    const handleClose = () => {
      if (desktop.matches) setIsOpen(false);
    };
    desktop.addEventListener("change", handleClose);
    return () => desktop.removeEventListener("change", handleClose);
  }, [isOpen]);

  return (
    <nav
      className={`site-header fixed inset-x-0 top-0 z-50 transition-shadow duration-300 ${
        isScrolled ? "shadow-[0_10px_30px_rgba(46,31,20,0.10)]" : ""
      }`}
      role="navigation"
      aria-label="Navigation principale"
    >
      <div
        className={`relative flex items-center justify-between gap-3 border-b px-4 backdrop-blur-md transition-all duration-300 ease-out sm:px-6 lg:px-8 ${
          isScrolled
            ? "h-14 border-foreground/10 bg-background/95 shadow-[0_10px_30px_rgba(46,31,20,0.10)]"
            : "h-16 border-transparent bg-background/85"
        }`}
      >
        {/* Logo à gauche (sans texte) */}
        <Link
          href="#accueil"
          className="group relative z-10 shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          aria-label={texts.nav.backToHome}
          title={texts.nav.logo}
        >
          <span className="relative inline-flex transition-transform duration-300 group-hover:scale-105">
            <Image
              src="/images/logo.png"
              alt="Ankafa MT"
              width={44}
              height={44}
              className="h-10 w-10 rounded-full object-cover transition-all duration-300 sm:h-11 sm:w-11"
              priority
            />
            <span aria-hidden="true" className="nav-logo-ring" />
          </span>
        </Link>

        {/* Liens de navigation centrés (Contact géré par le bouton pilule) */}
        <ul className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-5 md:flex lg:gap-7">
          {navLinks
            .filter((link) => link.href !== "#contact")
            .map((link) => {
            const isActive = activeSection === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative inline-block whitespace-nowrap py-1 text-[13px] font-semibold uppercase tracking-wider transition-all duration-300 after:absolute after:-bottom-0.5 after:left-0 after:h-[2px] after:bg-accent after:transition-all after:duration-300 hover:-translate-y-px focus-visible:rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
                    isActive
                      ? "text-accent after:w-full"
                      : "text-foreground/80 after:w-0 hover:text-accent hover:after:w-full"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Bouton CTA pilule à droite */}
        <a
          href="#contact"
          className="relative z-10 hidden min-h-11 items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-[13px] font-bold uppercase tracking-wider text-white shadow-[0_8px_20px_rgba(192,138,62,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent/90 hover:shadow-[0_12px_26px_rgba(192,138,62,0.45)] active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:inline-flex"
        >
          Me contacter
          <svg
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"
            />
          </svg>
        </a>

        {/* Bouton menu mobile */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="relative z-10 rounded-lg p-2 transition-colors duration-300 hover:bg-accent/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:hidden"
          aria-label={isOpen ? texts.nav.closeMenu : texts.nav.openMenu}
          aria-expanded={isOpen}
        >
          <div className="relative flex h-5 w-6 flex-col justify-between">
            <span
              className={`h-0.5 w-full bg-foreground transition-all duration-300 ${
                isOpen ? "translate-y-[9px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-0.5 w-full bg-foreground transition-all duration-300 ${
                isOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-0.5 w-full bg-foreground transition-all duration-300 ${
                isOpen ? "-translate-y-[9px] -rotate-45" : ""
              }`}
            />
          </div>
        </button>
      </div>

      {/* Menu responsive mobile */}
      <div
        className={`overflow-hidden px-4 transition-all duration-300 ease-out sm:px-6 md:hidden ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="mt-2 space-y-1 border border-foreground/10 bg-background/95 px-3 py-3 shadow-[0_14px_35px_rgba(46,31,20,0.08)] backdrop-blur-md">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  aria-current={isActive ? "true" : undefined}
                  className={`block rounded-lg px-4 py-2.5 transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                    isActive
                      ? "bg-accent/10 font-medium text-accent"
                      : "text-foreground hover:bg-accent/10 hover:text-accent"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
          <li>
            <a
              href="/cv/Modele%20CV%20tsiry%202.0.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="mt-1 flex items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-accent/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:hidden"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              <span>Télécharger</span>
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
