import React, { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/data/projects";

function ProjectCard({ project }: { project: Project }) {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      to="/projects/$projectId"
      params={{ projectId: project.id }}
      className="group relative flex flex-col"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Large Number */}
      <span className="font-display text-6xl font-light leading-none text-navy/10 transition-colors duration-300 group-hover:text-accent/20 sm:text-7xl">
        {project.number}
      </span>

      {/* Image Container */}
      <div className="relative -mt-6 ml-4 overflow-hidden rounded-sm">
        <div className="relative aspect-[3/5] w-full overflow-hidden sm:aspect-[3/4]">
          <img
            src={project.img}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          {/* Overlay on hover */}
          <div
            className={`absolute inset-0 bg-navy/20 transition-opacity duration-500 ${
              hovered ? "opacity-100" : "opacity-0"
            }`}
          />
        </div>

        {/* Floating tag badge */}
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[0.65rem] font-medium uppercase tracking-wider text-navy backdrop-blur-sm">
          {project.tag}
        </span>
      </div>

      {/* Info */}
      <div className="mt-5 flex items-start justify-between gap-3 pl-4">
        <div>
          <h3 className="font-display text-sm font-semibold text-navy">{project.title}</h3>
          <p className="mt-0.5 text-xs text-muted-foreground">{project.subtitle}</p>
        </div>
        <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border transition-all duration-300 group-hover:border-accent group-hover:bg-accent">
          <ArrowUpRight className="h-3.5 w-3.5 text-navy transition-colors duration-300 group-hover:text-white" />
        </div>
      </div>
    </Link>
  );
}

export function Projects({ limit }: { limit?: number }) {
  const visible = limit ? projects.slice(0, limit) : projects;

  return (
    <section id="projects" className="pb-20 pt-10">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className="mb-12 flex items-end justify-between">
          <div>
            <p className="eyebrow">Selected Projects</p>
            <h2 className="mt-3 text-2xl font-semibold text-navy sm:text-3xl">
              Built with Purpose. Designed to Last.
            </h2>
          </div>
          {limit && limit < projects.length && (
            <Link
              to="/projects"
              className="hidden items-center gap-2 font-display text-[0.7rem] font-semibold uppercase tracking-wider text-navy transition-colors hover:text-accent sm:inline-flex"
            >
              View All Projects <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>

        {/* Projects Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
