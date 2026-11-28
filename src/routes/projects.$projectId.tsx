import { useEffect, useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ChevronLeft, ChevronRight, MapPin, X } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/footer";
import { projects } from "@/data/projects";

export const Route = createFileRoute("/projects/$projectId")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.id === params.projectId);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.project.title ?? "Project"} | Nexora Engineering` },
      { name: "description", content: loaderData?.project.summary ?? "" },
    ],
  }),
  component: ProjectPage,
});

// Engineering drawings are PNGs on a white background: show them whole instead of cropping.
const isDrawing = (src: string) => /\.png(\?|$)/i.test(src);

function Lightbox({
  images,
  title,
  index,
  onClose,
  onChange,
}: {
  images: string[];
  title: string;
  index: number;
  onClose: () => void;
  onChange: (i: number) => void;
}) {
  const prev = () => onChange((index - 1 + images.length) % images.length);
  const next = () => onChange((index + 1) % images.length);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  });

  const current = images[index];
  if (!current) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${title} gallery`}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-navy/95 p-4"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close gallery"
        className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
      >
        <X className="h-5 w-5" />
      </button>

      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label="Previous image"
            className="absolute left-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label="Next image"
            className="absolute right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </>
      )}

      <img
        src={current}
        alt={`${title} image ${index + 1}`}
        onClick={(e) => e.stopPropagation()}
        className={`max-h-[85vh] max-w-full object-contain ${isDrawing(current) ? "bg-white" : ""}`}
      />
      <p className="absolute bottom-5 text-xs tracking-wider text-white/70">
        {index + 1} / {images.length}
      </p>
    </div>
  );
}

function ProjectPage() {
  const { project } = Route.useLoaderData();
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Title block */}
      <section className="bg-surface-alt pb-12 pt-36">
        <div className="mx-auto max-w-6xl px-6">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 font-display text-[0.7rem] font-semibold uppercase tracking-wider text-navy hover:text-accent"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> All Projects
          </Link>

          <p className="eyebrow mt-10">
            {project.number} / {project.tag}
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight text-navy sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-3 text-lg text-muted-foreground">{project.subtitle}</p>
        </div>
      </section>

      {/* Case study: info on the left, images on the right */}
      <section className="bg-background py-14 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <dl className="grid grid-cols-2 gap-6 border-b border-border pb-8">
              <div>
                <dt className="eyebrow">Location</dt>
                <dd className="mt-2 flex items-center gap-1.5 text-sm text-navy">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-accent" />
                  {project.location}
                </dd>
              </div>
              <div>
                <dt className="eyebrow">Category</dt>
                <dd className="mt-2 text-sm text-navy">{project.tag}</dd>
              </div>
            </dl>

            <div className="mt-8">
              <p className="eyebrow">Overview</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {project.summary}
              </p>
            </div>

            <div className="mt-8">
              <p className="eyebrow">Scope of Work</p>
              <ul className="mt-4 space-y-3">
                {project.scope.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-navy">
                    <span className="mt-2 h-px w-4 shrink-0 bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {project.tags.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-accent/10 px-3 py-1 text-[0.65rem] font-medium uppercase tracking-wider text-accent"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 self-start">
            {project.gallery.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setLightbox(i)}
                aria-label={`Open image ${i + 1} of ${project.gallery.length}`}
                className={`group relative overflow-hidden rounded-sm border border-border bg-white ${
                  i === 0 ? "col-span-2 aspect-[16/10]" : "aspect-[4/3]"
                }`}
              >
                <img
                  src={src}
                  alt={`${project.title} image ${i + 1}`}
                  loading={i === 0 ? "eager" : "lazy"}
                  className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.03] ${
                    isDrawing(src) ? "object-contain p-2" : "object-cover"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {lightbox !== null && (
        <Lightbox
          images={project.gallery}
          title={project.title}
          index={lightbox}
          onClose={() => setLightbox(null)}
          onChange={setLightbox}
        />
      )}

      <CTA />
      <Footer />
    </div>
  );
}
