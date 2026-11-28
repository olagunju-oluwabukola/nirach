// src/routes/services.tsx
import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { HardHat, PencilRuler, Search, ShieldCheck, type LucideIcon } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { PageHeader } from "@/components/PageHeader";
import { Services } from "@/components/services";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/footer";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services | Nirach Engineering" },
      {
        name: "description",
        content:
          "MEP design, AutoCAD drafting, renewable energy, ELV, project engineering and electrical installations.",
      },
    ],
  }),
  component: ServicesPage,
});

const steps: { step: string; title: string; body: string; icon: LucideIcon }[] = [
  {
    step: "01",
    title: "Consult",
    body: "We listen, review the brief and visit the site.",
    icon: Search,
  },
  {
    step: "02",
    title: "Design",
    body: "We develop coordinated designs and drawings.",
    icon: PencilRuler,
  },
  {
    step: "03",
    title: "Deliver",
    body: "We install, supervise and manage the build.",
    icon: HardHat,
  },
  {
    step: "04",
    title: "Support",
    body: "We commission, hand over and stay available after.",
    icon: ShieldCheck,
  },
];

function ProcessStepper() {
  const [active, setActive] = useState(0);

  return (
    <ol className="mt-14 grid gap-10 lg:grid-cols-4 lg:gap-6">
      {steps.map((s, i) => {
        const Icon = s.icon;
        const isActive = i === active;
        const isDone = i < active;
        const isLast = i === steps.length - 1;

        return (
          <li key={s.step} className="relative">
            {/* Connector to the next step: vertical on mobile, horizontal on desktop */}
            {!isLast && (
              <span
                aria-hidden="true"
                className={`absolute -bottom-10 left-8 top-16 w-px -translate-x-1/2 transition-colors duration-500 lg:bottom-auto lg:left-1/2 lg:top-8 lg:ml-8 lg:h-px lg:w-[calc(100%-2.5rem)] lg:translate-x-0 ${
                  isDone ? "bg-accent" : "bg-border"
                }`}
              />
            )}

            <button
              type="button"
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              aria-current={isActive ? "step" : undefined}
              className="flex w-full items-start gap-5 text-left lg:flex-col lg:items-center lg:text-center"
            >
              <span
                className={`relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                  isActive
                    ? "scale-110 border-accent bg-accent text-accent-foreground shadow-lg shadow-accent/30"
                    : isDone
                      ? "border-navy bg-navy text-navy-foreground"
                      : "border-border bg-background text-navy/50"
                }`}
              >
                <Icon className="h-6 w-6" />
              </span>

              <span className="block lg:mt-2">
                <span className="eyebrow">Step {s.step}</span>
                <span
                  className={`mt-1 block font-display text-lg font-semibold transition-colors ${
                    isActive ? "text-accent" : "text-navy"
                  }`}
                >
                  {s.title}
                </span>
                <span className="mt-2 block text-sm leading-relaxed text-muted-foreground">
                  {s.body}
                </span>
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}

function ServicesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <PageHeader
        eyebrow="Our Services"
        title="Full-spectrum engineering services."
        description="From design and drafting to installation and commissioning, we cover every discipline your project needs."
      />

      <Services />

      {/* Process */}
      <section className="bg-background py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">How We Work</p>
            <h2 className="mt-3 text-2xl font-semibold text-navy sm:text-3xl">
              A simple, clear process.
            </h2>
          </div>
          <ProcessStepper />
        </div>
      </section>

      <CTA />
      <Footer />
    </div>
  );
}
