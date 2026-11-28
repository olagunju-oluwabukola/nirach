import React, { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Menu, X } from "lucide-react";
import { Logo } from "./logo";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Projects", to: "/projects" },
] as const;

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <header className="fixed left-1/2 top-5 z-50 w-[calc(100%-3rem)] max-w-6xl -translate-x-1/2">
      <nav className="relative flex items-center justify-between rounded-full bg-navy px-5 py-3 shadow-xl shadow-black/20 sm:px-8 sm:py-3.5">
        <Logo />

        {/* Desktop Navigation */}
        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                activeOptions={{ exact: link.to === "/" }}
                className="font-display text-xs font-medium uppercase tracking-wider text-navy-foreground/70 transition-colors hover:text-navy-foreground"
                activeProps={{
                  className:
                    "font-display text-xs font-medium uppercase tracking-wider border-b-2 border-accent pb-1 text-navy-foreground",
                }}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop Contact Button */}
        <Link
          to="/contact"
          className="hidden items-center gap-2 rounded-full bg-accent px-5 py-3 font-display text-[0.7rem] font-semibold uppercase tracking-wider text-accent-foreground transition-colors hover:bg-primary lg:inline-flex"
        >
          Contact Us
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-navy-foreground transition-colors hover:bg-white/20 lg:hidden"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="absolute left-0 right-0 top-[calc(100%+0.75rem)] rounded-3xl bg-navy p-3 shadow-xl shadow-black/20 lg:hidden">
            <ul className="flex flex-col">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    onClick={handleLinkClick}
                    activeOptions={{ exact: link.to === "/" }}
                    className="block rounded-2xl px-5 py-4 font-display text-xs font-medium uppercase tracking-wider text-navy-foreground/70 transition-colors hover:bg-white/10 hover:text-navy-foreground"
                    activeProps={{
                      className:
                        "block rounded-2xl px-5 py-4 font-display text-xs font-medium uppercase tracking-wider bg-white/10 text-navy-foreground",
                    }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              to="/contact"
              onClick={handleLinkClick}
              className="mt-3 flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3.5 font-display text-[0.7rem] font-semibold uppercase tracking-wider text-accent-foreground transition-colors hover:bg-primary"
            >
              Contact Us
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}
