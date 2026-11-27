"use client";

import { useCallback, useEffect, useState, type MouseEvent } from "react";
import Image from "next/image";
import { Project, projectsData } from "@/app/lib/projectsData";
import { texts } from "@/app/lib/texts";

interface ProjectDrawerProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
  onDiscussProject?: (project: Project) => void;
}

function getProjectStatus(period?: string) {
  if (period && period.toLowerCase().includes("depuis")) {
    return "En cours";
  }
  return "Réalisé";
}

function formatCounter(index: number) {
  return String(index + 1).padStart(2, "0");
}

function ShowcaseModal({
  initialProject,
  onClose,
  onDiscussProject,
}: {
  initialProject: Project;
  onClose: () => void;
  onDiscussProject?: (project: Project) => void;
}) {
  const initialIndex = Math.max(
    0,
    projectsData.findIndex((item) => item.id === initialProject.id)
  );

  const [projectIndex, setProjectIndex] = useState(initialIndex);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState("50% 50%");

  const p = texts.projects;
  const totalProjects = projectsData.length;
  const currentProject = projectsData[projectIndex] ?? initialProject;
  const images =
    currentProject.images.length > 0
      ? currentProject.images
      : [currentProject.primaryImage];
  const safeImageIndex =
    selectedImageIndex < images.length ? selectedImageIndex : 0;
  const currentImage = images[safeImageIndex] || currentProject.primaryImage;
  const statusLabel = getProjectStatus(currentProject.period);

  const goToProject = useCallback(
    (targetIndex: number) => {
      if (totalProjects === 0) return;
      const wrapped =
        ((targetIndex % totalProjects) + totalProjects) % totalProjects;
      setProjectIndex(wrapped);
      setSelectedImageIndex(0);
      setIsZoomed(false);
      setZoomOrigin("50% 50%");
    },
    [totalProjects]
  );

  const goToImage = useCallback(
    (targetIndex: number) => {
      if (images.length === 0) return;
      const wrapped =
        ((targetIndex % images.length) + images.length) % images.length;
      setSelectedImageIndex(wrapped);
      setIsZoomed(false);
      setZoomOrigin("50% 50%");
    },
    [images.length]
  );

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft" && images.length > 1) {
        goToImage(safeImageIndex - 1);
      } else if (e.key === "ArrowRight" && images.length > 1) {
        goToImage(safeImageIndex + 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose, goToImage, safeImageIndex, images.length]);

  const handleImageClick = (e: MouseEvent<HTMLButtonElement>) => {
    if (!isZoomed) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = (((e.clientX - rect.left) / rect.width) * 100).toFixed(1);
      const y = (((e.clientY - rect.top) / rect.height) * 100).toFixed(1);
      setZoomOrigin(`${x}% ${y}%`);
      setIsZoomed(true);
    } else {
      setIsZoomed(false);
      setZoomOrigin("50% 50%");
    }
  };

  const handleImageMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    if (!isZoomed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (((e.clientX - rect.left) / rect.width) * 100).toFixed(1);
    const y = (((e.clientY - rect.top) / rect.height) * 100).toFixed(1);
    setZoomOrigin(`${x}% ${y}%`);
  };

  const handleDiscussClick = () => {
    if (onDiscussProject) {
      onDiscussProject(currentProject);
    } else {
      onClose();
      const contactElem = document.getElementById("contact");
      if (contactElem) {
        contactElem.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 lg:p-8"
      onClick={onClose}
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#1B120C]/65 backdrop-blur-md animate-fade-in"
        aria-hidden="true"
      />

      {/* Centered Premium Showcase Dialog */}
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="showcase-title"
        onClick={(e) => e.stopPropagation()}
        className="relative z-10 flex max-h-[86vh] w-full max-w-[1120px] flex-col overflow-hidden rounded-[22px] border border-foreground/12 bg-[#FBF8F2] text-foreground shadow-[0_32px_90px_rgba(27,18,12,0.34)] animate-showcase-in"
      >
        {/* Editorial Header */}
        <header className="flex shrink-0 items-start justify-between gap-4 border-b border-foreground/10 bg-[#FBF8F2]/95 px-5 py-4 sm:px-7 sm:py-5">
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="font-mono text-xs font-semibold tracking-widest text-accent">
                {formatCounter(projectIndex)}
              </span>
              <span className="h-3 w-px bg-foreground/15" aria-hidden="true" />
              <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
                {currentProject.category}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/25 bg-accent/10 px-2.5 py-0.5 text-[11px] font-semibold text-foreground/80">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                {statusLabel}
              </span>
            </div>

            <h2
              id="showcase-title"
              className="truncate text-xl font-bold tracking-tight text-foreground sm:text-2xl"
            >
              {currentProject.title}
            </h2>

            {currentProject.subtitle && (
              <p className="truncate text-xs font-medium text-foreground/60 sm:text-sm">
                {currentProject.subtitle}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la présentation du projet"
            className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-foreground/12 bg-white/70 text-foreground/65 transition-colors duration-200 hover:border-accent/40 hover:bg-accent hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </header>

        {/* Main 2-Zone Body: Visual Gallery + Editorial Details */}
        <div className="min-h-0 flex-1 overflow-y-auto lg:grid lg:grid-cols-[1.22fr_1fr] lg:overflow-hidden">
          {/* Left Zone: Visual Gallery */}
          <div className="flex flex-col justify-between gap-3 border-b border-foreground/10 bg-[#F3EDE1]/60 p-4 sm:p-6 lg:min-h-0 lg:border-b-0 lg:border-r">
            <div className="group relative flex h-[250px] w-full items-center justify-center overflow-hidden rounded-2xl border border-foreground/10 bg-white shadow-[0_12px_32px_rgba(46,31,20,0.08)] sm:h-[320px] lg:min-h-0 lg:flex-1">
              <button
                type="button"
                onClick={handleImageClick}
                onMouseMove={handleImageMouseMove}
                aria-label={
                  isZoomed
                    ? "Réduire l'aperçu"
                    : "Agrandir légèrement l'aperçu"
                }
                className={`relative h-full w-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent ${
                  isZoomed ? "cursor-zoom-out" : "cursor-zoom-in"
                }`}
              >
                <Image
                  src={currentImage}
                  alt={`${currentProject.title} — Capture ${safeImageIndex + 1}`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 92vw, 620px"
                  style={{ transformOrigin: zoomOrigin }}
                  className={`object-contain p-2 transition-transform duration-300 ease-out sm:p-3 ${
                    isZoomed ? "scale-[1.35]" : "scale-100"
                  }`}
                />
              </button>

              {/* Position Indicator */}
              <span className="pointer-events-none absolute bottom-3 right-3 rounded-full border border-foreground/10 bg-[#FBF8F2]/92 px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-foreground/80 shadow-sm backdrop-blur-sm">
                {formatCounter(safeImageIndex)} / {formatCounter(images.length - 1)}
              </span>

              {/* Subtle Zoom Hint */}
              <span className="pointer-events-none absolute bottom-3 left-3 hidden items-center gap-1.5 rounded-full border border-foreground/10 bg-[#FBF8F2]/92 px-2.5 py-1 text-[11px] font-medium text-foreground/70 opacity-0 shadow-sm backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100 sm:inline-flex">
                <svg
                  className="h-3.5 w-3.5 text-accent"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14z"
                  />
                </svg>
                {isZoomed ? "Cliquer pour réinitialiser" : "Cliquer pour zoomer"}
              </span>

              {/* Gallery Prev / Next Arrows */}
              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => goToImage(safeImageIndex - 1)}
                    aria-label="Capture précédente"
                    className="absolute left-2.5 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full border border-foreground/12 bg-[#FBF8F2]/90 text-foreground/75 shadow-sm backdrop-blur-sm transition-all duration-200 hover:border-accent hover:bg-accent hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
                  >
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M15 19l-7-7 7-7"
                      />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={() => goToImage(safeImageIndex + 1)}
                    aria-label="Capture suivante"
                    className="absolute right-2.5 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full border border-foreground/12 bg-[#FBF8F2]/90 text-foreground/75 shadow-sm backdrop-blur-sm transition-all duration-200 hover:border-accent hover:bg-accent hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
                  >
                    <svg
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </button>
                </>
              )}
            </div>

            {/* Horizontal Thumbnails */}
            {images.length > 1 && (
              <div className="flex shrink-0 items-center gap-2.5 overflow-x-auto py-0.5">
                {images.map((img, idx) => {
                  const isActiveThumb = safeImageIndex === idx;
                  return (
                    <button
                      key={`${currentProject.id}-thumb-${idx}`}
                      type="button"
                      onClick={() => goToImage(idx)}
                      aria-label={`Afficher la capture ${idx + 1} sur ${images.length}`}
                      aria-current={isActiveThumb}
                      className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border bg-white transition-all duration-200 sm:h-15 sm:w-22 ${
                        isActiveThumb
                          ? "border-accent ring-2 ring-accent/30 shadow-sm"
                          : "border-foreground/12 opacity-65 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={img}
                        alt={`Miniature ${idx + 1}`}
                        fill
                        sizes="88px"
                        className="object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Zone: Editorial Case-Study Information */}
          <div className="divide-y divide-foreground/10 px-5 py-5 sm:px-7 sm:py-6 lg:min-h-0 lg:overflow-y-auto">
            {/* Short Presentation */}
            <div className="pb-4">
              <h3 className="mb-2 text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
                {p.presentation}
              </h3>
              <p className="text-sm leading-relaxed text-foreground/80">
                {currentProject.fullDescription || currentProject.description}
              </p>
            </div>

            {/* Role & Context / Period */}
            <div className="grid grid-cols-1 gap-4 py-4 sm:grid-cols-2">
              <div>
                <span className="mb-1 block text-[11px] font-bold uppercase tracking-[0.14em] text-foreground/50">
                  {p.role}
                </span>
                <p className="text-sm font-semibold leading-snug text-foreground">
                  {currentProject.role}
                </p>
              </div>
              {currentProject.period && (
                <div>
                  <span className="mb-1 block text-[11px] font-bold uppercase tracking-[0.14em] text-foreground/50">
                    {p.context}
                  </span>
                  <p className="text-sm font-semibold leading-snug text-foreground">
                    {currentProject.period}
                  </p>
                </div>
              )}
            </div>

            {/* Objectives & Key Features */}
            {currentProject.features && currentProject.features.length > 0 && (
              <div className="py-4">
                <h3 className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
                  {p.features}
                </h3>
                <ul className="space-y-2">
                  {currentProject.features.map((feat, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm leading-snug text-foreground/80"
                    >
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Technologies */}
            <div className="pt-4">
              <h3 className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
                {p.technologies}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {currentProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-foreground/12 bg-background/80 px-2.5 py-1 text-xs font-medium text-foreground/85"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Action & Project Navigation Footer */}
        <footer className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-foreground/10 bg-[#FBF8F2]/95 px-5 py-3.5 sm:px-7">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => goToProject(projectIndex - 1)}
              aria-label="Projet précédent"
              className="inline-flex items-center gap-1.5 rounded-lg border border-foreground/12 bg-white/80 px-3 py-2 text-xs font-semibold text-foreground/80 transition-colors duration-200 hover:border-accent/45 hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
            >
              <svg
                className="h-3.5 w-3.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              <span className="hidden sm:inline">Précédent</span>
            </button>

            <span className="px-1.5 font-mono text-xs font-medium text-foreground/55 tabular-nums">
              {formatCounter(projectIndex)} / {formatCounter(totalProjects - 1)}
            </span>

            <button
              type="button"
              onClick={() => goToProject(projectIndex + 1)}
              aria-label="Projet suivant"
              className="inline-flex items-center gap-1.5 rounded-lg border border-foreground/12 bg-white/80 px-3 py-2 text-xs font-semibold text-foreground/80 transition-colors duration-200 hover:border-accent/45 hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
            >
              <span className="hidden sm:inline">Suivant</span>
              <svg
                className="h-3.5 w-3.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>

          <div className="flex items-center gap-2.5">
            {currentProject.link && (
              <a
                href={currentProject.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-accent/35 bg-accent/10 px-4 py-2.5 text-xs font-semibold text-accent transition-colors duration-200 hover:bg-accent hover:text-white sm:text-sm"
              >
                <span>Visiter</span>
                <svg
                  className="h-3.5 w-3.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </a>
            )}

            <button
              type="button"
              onClick={handleDiscussClick}
              className="group inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:bg-orange hover:shadow sm:px-5 sm:text-sm"
            >
              <svg
                className="h-4 w-4 transition-transform duration-200 group-hover:scale-110"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                />
              </svg>
              <span>{p.discussProject}</span>
            </button>
          </div>
        </footer>
      </section>
    </div>
  );
}

export default function ProjectDrawer({
  project,
  isOpen,
  onClose,
  onDiscussProject,
}: ProjectDrawerProps) {
  if (!isOpen || !project) return null;

  return (
    <ShowcaseModal
      key={project.id}
      initialProject={project}
      onClose={onClose}
      onDiscussProject={onDiscussProject}
    />
  );
}
