import React, { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Building2, Home } from "lucide-react";

import heroElectrical1 from "@/assets/hero-image.png";
import heroElectrical2 from "@/assets/img2.jpg";
import heroElectrical3 from "@/assets/img3.jpg";
import heroElectrical4 from "@/assets/img4.jpg";

const heroSlides = [
  {
    image: heroElectrical1,
    alt: "Electrical engineering and infrastructure project",
  },
  {
    image: heroElectrical2,
    alt: "Engineering construction project",
  },
  {
    image: heroElectrical3,
    alt: "Commercial engineering project",
  },
  {
    image: heroElectrical4,
    alt: "Modern construction and engineering project",
  },
];

export function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);

  const goToPreviousSlide = () => {
    setActiveSlide((current) => (current === 0 ? heroSlides.length - 1 : current - 1));
  };

  const goToNextSlide = () => {
    setActiveSlide((current) => (current === heroSlides.length - 1 ? 0 : current + 1));
  };

  // Automatic slideshow
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((current) => (current === heroSlides.length - 1 ? 0 : current + 1));
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="overflow-hidden bg-surface-alt">
      <div className="mx-auto max-w-[1600px] px-5 pb-0 pt-32 sm:px-6 sm:pt-36 lg:px-10 lg:pt-40">
        {/* HEADLINE */}
        <div className="max-w-4xl">
          <h1 className="font-display text-3xl font-bold leading-[1.05] tracking-tight text-navy sm:text-3xl md:text-6xl lg:text-7xl">
            Building Tomorrow.
            <br />
            Engineering <span className="text-accent">Excellence.</span>
          </h1>
        </div>

        {/* CONTENT + IMAGE */}
        <div className="relative mt-5 lg:mt-6">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-10">
            {/* LEFT CONTENT */}
            <div className="relative z-10 w-full lg:w-[32%] lg:pt-0">
              <p className="max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base lg:text-lg">
                We design, build, and deliver innovative engineering solutions that shape
                communities and improve lives.
              </p>

              <Link
                to="/contact"
                className="mt-7 inline-flex items-center gap-3 bg-accent px-6 py-3.5 font-display text-xs font-semibold uppercase tracking-wider text-accent-foreground transition-all hover:bg-primary sm:mt-8 sm:px-8 sm:py-4"
              >
                Start a Project
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {/* HERO IMAGE */}
            <div className="relative h-[330px] w-full overflow-hidden sm:h-[430px] lg:h-[520px] lg:flex-1">
              {heroSlides.map((slide, index) => (
                <img
                  key={index}
                  src={slide.image}
                  alt={slide.alt}
                  className={`absolute inset-0 h-full w-full object-cover transition-all duration-1000 ease-in-out ${
                    index === activeSlide ? "scale-100 opacity-100" : "scale-105 opacity-0"
                  }`}
                />
              ))}

              <div className="pointer-events-none absolute inset-0 bg-navy/10" />
            </div>
          </div>

          {/* SERVICE CARDS — HIDDEN ON MOBILE */}
          <div
            className="
              relative
              z-20
              mt-[-90px]
              hidden
              w-full
              max-w-[520px]
              grid-cols-2
              gap-1
              bg-surface-alt
              p-1
              sm:mt-[-110px]
              lg:absolute
              lg:bottom-0
              lg:left-[24%]
              lg:mt-0
              lg:grid
            "
          >
            {/* RESIDENTIAL */}
            <div className="min-h-[280px] bg-accent p-6 text-accent-foreground sm:min-h-[320px] sm:p-7">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30">
                <Home className="h-5 w-5" />
              </div>

              <h3 className="mt-8 font-display text-base font-semibold sm:mt-10 sm:text-lg">
                Residential
                <br />
                Construction
              </h3>

              <p className="mt-5 max-w-[190px] text-xs leading-relaxed text-white/80 sm:mt-6 sm:text-sm">
                We offer comprehensive residential construction services, from new homes to
                remodeling projects.
              </p>
            </div>

            {/* COMMERCIAL */}
            <div className="min-h-[280px] bg-navy p-6 text-white sm:min-h-[320px] sm:p-7">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30">
                <Building2 className="h-5 w-5 text-accent" />
              </div>

              <h3 className="mt-8 font-display text-base font-semibold sm:mt-10 sm:text-lg">
                Commercial
                <br />
                Construction
              </h3>

              <p className="mt-5 max-w-[190px] text-xs leading-relaxed text-white/70 sm:mt-6 sm:text-sm">
                We provide expertise in constructing commercial spaces such as offices, retail
                outlets, and business facilities.
              </p>
            </div>
          </div>

          {/* NAVIGATION ARROWS — HIDDEN ON MOBILE */}
          <div className="relative z-30 mt-5 hidden gap-1 bg-surface-alt p-1 lg:absolute lg:bottom-32 lg:left-0 lg:mt-0 lg:flex lg:flex-col">
            <button
              type="button"
              onClick={goToPreviousSlide}
              aria-label="Previous image"
              className="flex h-11 w-11 items-center justify-center bg-background text-navy transition-all duration-300 hover:bg-navy hover:text-white"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={goToNextSlide}
              aria-label="Next image"
              className="flex h-11 w-11 items-center justify-center bg-accent text-accent-foreground transition-all duration-300 hover:bg-primary"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
