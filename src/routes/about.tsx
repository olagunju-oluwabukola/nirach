// src/routes/about.tsx
import { createFileRoute } from "@tanstack/react-router";
import { Check, Eye, Handshake, Lightbulb, ShieldCheck, Target } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { PageHeader } from "@/components/PageHeader";
import { About } from "@/components/About";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/footer";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | Nirach Engineering" },
      {
        name: "description",
        content:
          "Learn about Nirach Engineering, our story, values and the team behind our projects.",
      },
    ],
  }),
  component: AboutPage,
});

const stats = [
  { value: "10+", label: "Years of Experience" },
  { value: "100+", label: "Projects Delivered" },
  { value: "25+", label: "Skilled Professionals" },
  { value: "50+", label: "Happy Clients" },
];

const values = [
  {
    icon: ShieldCheck,
    title: "Integrity",
    body: "We do honest work, price fairly and stand behind every project we deliver.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    body: "We apply modern, sustainable engineering to real-world problems.",
  },
  {
    icon: Handshake,
    title: "Client-first",
    body: "Your goals shape every decision, from concept to commissioning.",
  },
  {
    icon: Check,
    title: "Safety",
    body: "Every design and site meets recognised safety and regulatory standards.",
  },
];

const reasons = [
  {
    title: "Multi-discipline expertise",
    body: "Mechanical, electrical and plumbing specialists under one roof.",
  },
  {
    title: "End-to-end delivery",
    body: "From first sketch to final commissioning, with one accountable team.",
  },
  {
    title: "Clear communication",
    body: "Regular updates and on-time delivery, with no surprises.",
  },
  {
    title: "Sustainable solutions",
    body: "Energy-efficient designs that lower running costs and environmental impact.",
  },
];

function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <PageHeader
        eyebrow="About Us"
        title="Engineering that earns trust."
        description="A multidisciplinary engineering team delivering innovative, sustainable and cost-effective solutions across Nigeria."
      />

      <About showLink={false} />

      {/* Stats */}
      <section className="bg-navy py-14">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-display text-4xl font-bold text-navy-foreground">{s.value}</p>
              <p className="mt-2 text-xs uppercase tracking-wider text-navy-foreground/70">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Story, Mission, Vision */}
      <section className="bg-background py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <p className="eyebrow">Our Story</p>
              <h2 className="mt-3 text-2xl font-semibold text-navy sm:text-3xl lg:text-4xl">
                Built on reliability and transparency.
              </h2>
            </div>
            <div className="space-y-4 lg:col-span-7">
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                Nirach Engineering was founded on a simple idea: engineering should be reliable,
                transparent and built to last. We began as a small team of MEP specialists and have
                grown into a multidisciplinary firm serving residential, commercial and industrial
                clients.
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                Today we design, build and manage projects from first sketch to final commissioning.
              </p>
            </div>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            <div className="rounded-sm bg-navy p-8 sm:p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <Target className="h-5 w-5" />
              </div>
              <h3 className="mt-6 font-display text-xl font-semibold text-navy-foreground">
                Our Mission
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-navy-foreground/75 sm:text-base">
                To deliver safe, efficient and sustainable engineering solutions that improve the
                way people live and work.
              </p>
            </div>
            <div className="rounded-sm border border-border bg-surface p-8 sm:p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
                <Eye className="h-5 w-5" />
              </div>
              <h3 className="mt-6 font-display text-xl font-semibold text-navy">Our Vision</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                To be the most trusted engineering partner in Nigeria, known for quality, integrity
                and lasting results.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-surface py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="eyebrow">Our Values</p>
            <h2 className="mt-3 text-2xl font-semibold text-navy sm:text-3xl lg:text-4xl">
              What we stand for.
            </h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <div
                key={v.title}
                className="group rounded-sm border border-border bg-background p-6 transition-colors hover:border-accent"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-navy text-navy-foreground transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                    <v.icon className="h-5 w-5" />
                  </div>
                  <span className="font-display text-sm font-semibold text-muted-foreground/60">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-lg font-semibold text-navy">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="bg-background py-20 lg:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="eyebrow">Why Choose Us</p>
            <h2 className="mt-3 text-2xl font-semibold text-navy sm:text-3xl lg:text-4xl">
              A partner you can rely on.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
              We combine technical depth with clear communication, so your project stays on budget,
              on schedule and built to standard.
            </p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {reasons.map((r) => (
              <li key={r.title} className="rounded-sm border border-border bg-surface p-6">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-accent-foreground">
                  <Check className="h-4 w-4" />
                </span>
                <h3 className="mt-4 font-display text-base font-semibold text-navy">{r.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{r.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTA />
      <Footer />
    </div>
  );
}
