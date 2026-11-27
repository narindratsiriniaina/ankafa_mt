"use client";

import { useState } from "react";
import Image from "next/image";
import { projectsData, Project } from "@/app/lib/projectsData";
import { texts } from "@/app/lib/texts";
import ProjectDrawer from "@/app/components/ui/ProjectDrawer";
import Carousel from "@/app/components/ui/Carousel";
import LetterReveal from "@/app/components/ui/LetterReveal";
import SectionDescription from "@/app/components/ui/SectionDescription";

const IMAGE_SIZES =
  "(max-width: 640px) 60vw, (max-width: 1024px) 320px, 450px";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const p = texts.projects;

  const handleOpenDrawer = (project: Project) => {
    setSelectedProject(project);
    setIsDrawerOpen(true);
  };

  const handleCloseDrawer = () => {
    setIsDrawerOpen(false);
  };

  const handleDiscussProject = (project: Project) => {
    setIsDrawerOpen(false);
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => {
        const messageTextarea = document.getElementById(
          "contact-message"
        ) as HTMLTextAreaElement | null;
        if (messageTextarea) {
          messageTextarea.value = p.projectMessage(project.title);
          messageTextarea.focus();
        }
      }, 400);
    }
  };

  const projectItems = projectsData.map((project) => (
    <article
      key={project.id}
      className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-foreground/10 bg-white/85 shadow-[0_18px_45px_rgba(46,31,20,0.12)] backdrop-blur-xl transition-[box-shadow,border-color] duration-300 hover:border-accent/45 hover:shadow-[0_24px_56px_rgba(46,31,20,0.18)]"
    >
      <button
        type="button"
        onClick={() => handleOpenDrawer(project)}
        aria-label={`${p.preview} : ${project.title}`}
        className="relative block h-[180px] w-full shrink-0 overflow-hidden border-b border-foreground/10 bg-foreground/5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent sm:h-[196px] lg:h-[224px]"
      >
        <Image
          src={project.primaryImage}
          alt={project.title}
          fill
          sizes={IMAGE_SIZES}
          style={{ objectPosition: project.imagePosition ?? "center" }}
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        <span className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-black/65 px-3 py-1 text-[11px] font-semibold text-white opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
          <svg className="h-3.5 w-3.5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          </svg>
          {p.preview}
        </span>
      </button>

      <div className="flex min-h-0 flex-1 flex-col gap-1.5 px-4 pt-3.5 pb-3 lg:px-5 lg:pt-4">
        <div className="flex items-center justify-between gap-2">
          <span className="min-w-0 truncate rounded-full bg-accent/12 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-accent">
            {project.category}
          </span>
          {project.period && (
            <span className="max-w-[46%] shrink-0 truncate text-right text-[11px] font-medium text-foreground/55">
              {project.period}
            </span>
          )}
        </div>

        <h3 className="line-clamp-1 text-[18px] font-bold leading-snug text-foreground transition-colors duration-300 group-hover:text-accent sm:text-[19px] lg:text-[20px]">
          {project.title}
        </h3>

        <p className="line-clamp-2 text-[14px] leading-[1.5] text-foreground/75 sm:line-clamp-3 sm:text-[15px]">
          {project.description}
        </p>

        <div className="mt-auto flex max-h-[56px] flex-wrap items-center gap-1 overflow-hidden pt-1.5 sm:gap-1.5">
          {project.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-foreground/10 bg-background/80 px-1.5 py-0.5 text-[10px] font-medium text-foreground/80 sm:px-2 sm:text-[11px]"
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 4 && (
            <span className="px-1 text-[10px] font-semibold text-accent sm:text-[11px]">
              +{project.tags.length - 4}
            </span>
          )}
        </div>
      </div>

      <div className="flex shrink-0 items-center justify-between gap-3 border-t border-foreground/10 bg-background/45 px-4 py-2.5 lg:px-5 lg:py-3">
        <span className="min-w-0 truncate text-xs font-medium text-foreground/60">
          {project.role}
        </span>

        {project.link ? (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-accent px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:bg-orange hover:shadow"
          >
            Voir le projet
            <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        ) : (
          <button
            type="button"
            onClick={() => handleOpenDrawer(project)}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-accent px-3.5 py-1.5 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:bg-orange hover:shadow"
          >
            {p.seeDetail}
            <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        )}
      </div>
    </article>
  ));

  return (
    <section
      id="projet"
      className="relative overflow-x-clip bg-background/50 px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="mb-10 max-w-7xl">
        <span className="mb-3 inline-block text-xs font-semibold uppercase tracking-widest text-accent">
          {p.title}
        </span>
        <h2 className="mb-4 text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
          <LetterReveal text={p.heading} duration={1500} />
        </h2>
        <SectionDescription className="max-w-3xl text-base leading-relaxed text-foreground/75 sm:text-lg">
          {p.description}
        </SectionDescription>
      </div>

      <div className="mx-auto w-full max-w-[1400px]">
        <Carousel
          items={projectItems}
          label={p.heading}
          className="mx-auto"
        />
      </div>

      <ProjectDrawer
        project={selectedProject}
        isOpen={isDrawerOpen}
        onClose={handleCloseDrawer}
        onDiscussProject={handleDiscussProject}
      />
    </section>
  );
}
