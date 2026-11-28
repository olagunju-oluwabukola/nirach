import React from "react";
import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Twitter } from "lucide-react";
import { Logo } from "./logo";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Projects", to: "/projects" },
  { label: "Contact", to: "/contact" },
] as const;

const services = ["MEP Design", "AutoCAD MEP Drafting", "Renewable Energy", "ELV Services"];

export function Footer() {
  return (
    <footer className="bg-navy pt-14 text-navy-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 pb-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-5 max-w-[15rem] text-xs leading-relaxed text-navy-foreground/60">
            Engineering solutions that empower communities and shape a better future.
          </p>
          <div className="mt-6 flex gap-3">
            {[Linkedin, Facebook, Instagram, Twitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social link"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-navy-foreground/10 transition-colors hover:bg-accent"
              >
                <Icon className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold">Quick Links</h3>
          <ul className="mt-4 space-y-2.5 text-xs text-navy-foreground/60">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="transition-colors hover:text-accent">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold">Services</h3>
          <ul className="mt-4 space-y-2.5 text-xs text-navy-foreground/60">
            {services.map((s) => (
              <li key={s}>
                <Link to="/services" className="transition-colors hover:text-accent">
                  {s}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold">Contact Us</h3>
          <ul className="mt-4 space-y-3.5 text-xs text-navy-foreground/60">
            <li className="flex gap-3">
              <MapPin className="h-4 w-4 shrink-0" />
              123 Engineering Way, Lagos, Nigeria
            </li>
            <li className="flex gap-3">
              <Phone className="h-4 w-4 shrink-0" />
              +234 800 123 4567
            </li>
            <li className="flex gap-3">
              <Mail className="h-4 w-4 shrink-0" />
              hello@Nirach.com
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-navy-foreground/10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-5 text-[0.7rem] text-navy-foreground/50">
          <p>© {new Date().getFullYear()} Nirach Engineering. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-accent">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-accent">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
