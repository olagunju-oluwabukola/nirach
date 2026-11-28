import React from "react";
import { Link } from "@tanstack/react-router";
import ctaMep from "@/assets/cta-mep.jpg";

export function CTA() {
  return (
    <section id="contact" className="relative overflow-hidden bg-surface-alt">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-16 lg:grid-cols-2">
        <div className="max-w-md">
          <h2 className="text-3xl font-semibold leading-tight text-navy sm:text-4xl">
            Let's Build Something Great <span className="text-accent">Together.</span>
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            Have a project in mind? Let's discuss how we can turn your vision into reality.
          </p>
          <Link
            to="/contact"
            className="mt-8 inline-flex items-center rounded-sm bg-accent px-6 py-3.5 font-display text-[0.7rem] font-semibold uppercase tracking-wider text-accent-foreground transition-colors hover:bg-primary"
          >
            Get In Touch
          </Link>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 lg:block">
        <img
          src={ctaMep}
          alt="Exposed MEP services: ductwork, conduit and piping in a ceiling"
          width={1200}
          height={700}
          loading="lazy"
          className="h-full w-full object-cover [clip-path:polygon(22%_0,100%_0,100%_100%,0_100%)]"
        />
      </div>
    </section>
  );
}
