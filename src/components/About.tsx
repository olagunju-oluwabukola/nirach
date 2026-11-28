import React from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import aboutElectrical from "@/assets/about-electrical.jpg";

export function About({ showLink = true }: { showLink?: boolean }) {
  return (
    <section className="bg-background py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-2">
        <div className="relative">
          <div className="dot-grid absolute -left-6 top-10 hidden h-40 w-16 text-border lg:block" />
          <img
            src={aboutElectrical}
            alt="Engineer inspecting an industrial electrical switchgear panel"
            width={1000}
            height={1000}
            loading="lazy"
            className="relative w-full object-cover"
          />
        </div>
        <div>
          <p className="eyebrow">Who We Are</p>
          <h2 className="mt-4 text-3xl font-semibold leading-tight text-navy sm:text-4xl">
            Engineering with Integrity. Building with <span className="text-accent">Purpose.</span>
          </h2>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
            Nirach Engineering is a multidisciplinary engineering company committed to delivering
            innovative, sustainable, and cost-effective solutions across industries.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Our team of passionate professionals brings together deep technical expertise and a
            client-first approach to turn complex challenges into lasting value.
          </p>
          {showLink && (
            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-3 border-b border-accent pb-1.5 font-display text-[0.7rem] font-semibold uppercase tracking-wider text-navy"
            >
              Learn More About Us <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
