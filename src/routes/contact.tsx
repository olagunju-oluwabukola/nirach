// src/routes/contact.tsx
import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Clock, Mail, MapPin, Phone } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { PageHeader } from "@/components/PageHeader";
import { Footer } from "@/components/footer";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us | Nirach Engineering" },
      {
        name: "description",
        content:
          "Get in touch with Nirach Engineering to discuss your project. We respond within one business day.",
      },
    ],
  }),
  component: ContactPage,
});

const SCRIPT_URL = import.meta.env.VITE_GOOGLE_SCRIPT_URL as string | undefined;

const details = [
  { icon: Mail, label: "Email", value: "hello@Nirach.com", href: "mailto:hello@Nirach.com" },
  { icon: Phone, label: "Phone", value: "+234 000 000 0000", href: "tel:+2340000000000" },
  { icon: MapPin, label: "Office", value: "Lagos, Nigeria" },
  { icon: Clock, label: "Hours", value: "Mon to Fri, 8am to 5pm" },
];

const serviceOptions = [
  "MEP Design",
  "AutoCAD MEP Drafting",
  "Renewable Energy",
  "ELV Services",
  "Project Engineering",
  "Electrical Installations",
  "Other",
];

const fieldClass =
  "mt-2 w-full rounded-sm border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-accent focus:ring-2 focus:ring-accent/20 disabled:opacity-60";

const labelClass = "font-display text-[0.7rem] font-semibold uppercase tracking-wider text-navy";

type Status = "idle" | "submitting" | "success" | "error";

function ContactPage() {
  const [status, setStatus] = useState<Status>("idle");
  const [submittedName, setSubmittedName] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Hidden field that real visitors never fill in; bots often do.
    if (data.get("website")) {
      setStatus("success");
      return;
    }

    if (!SCRIPT_URL) {
      console.error("VITE_GOOGLE_SCRIPT_URL is not set.");
      setStatus("error");
      return;
    }

    const payload = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      phone: String(data.get("phone") ?? "").trim(),
      service: String(data.get("service") ?? ""),
      message: String(data.get("message") ?? "").trim(),
    };

    setStatus("submitting");

    try {
      // text/plain keeps this a "simple" request, so the browser skips the CORS preflight
      // that Google Apps Script doesn't answer.
      const res = await fetch(SCRIPT_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
      });
      const result = await res.json();

      if (result.result !== "success") throw new Error(result.message ?? "Request failed");

      setSubmittedName(payload.name.split(" ")[0]);
      setStatus("success");
      form.reset();
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  const isSubmitting = status === "submitting";

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <PageHeader
        eyebrow="Contact Us"
        title="Let's build something great together."
        description="Have a project in mind? Tell us what you need and we'll respond within one business day."
      />

      <section className="bg-background py-20">
        <div className="mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-[1fr_1.4fr]">
          {/* Contact details */}
          <div>
            <p className="eyebrow">Get In Touch</p>
            <h2 className="mt-3 text-2xl font-semibold text-navy sm:text-3xl">Talk to our team.</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Whether it's a new build, a system upgrade or a quick question, we're happy to help.
            </p>

            <ul className="mt-8 space-y-6">
              {details.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy text-navy-foreground">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="eyebrow">{label}</p>
                    {href ? (
                      <a href={href} className="mt-1 block text-sm text-navy hover:text-accent">
                        {value}
                      </a>
                    ) : (
                      <p className="mt-1 text-sm text-navy">{value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Form / success */}
          <div className="bg-surface p-6 sm:p-10">
            {status === "success" ? (
              <div role="status" className="py-10 text-center">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 text-accent">
                  <CheckCircle2 className="h-8 w-8" />
                </span>
                <h3 className="mt-6 font-display text-2xl font-semibold text-navy">
                  {submittedName ? `Thank you, ${submittedName}.` : "Thank you."}
                </h3>
                <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
                  Your message has been received. A member of our team will get back to you within
                  one business day.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-8 font-display text-[0.7rem] font-semibold uppercase tracking-wider text-accent transition-colors hover:text-primary"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid gap-6 sm:grid-cols-2">
                {/* Honeypot: hidden from people and screen readers */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website">Leave this field empty</label>
                  <input id="website" name="website" tabIndex={-1} autoComplete="off" />
                </div>

                <div>
                  <label htmlFor="name" className={labelClass}>
                    Full Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    required
                    disabled={isSubmitting}
                    placeholder="Jane Doe"
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor="email" className={labelClass}>
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    disabled={isSubmitting}
                    placeholder="jane@company.com"
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor="phone" className={labelClass}>
                    Phone
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    disabled={isSubmitting}
                    placeholder="+234 ..."
                    className={fieldClass}
                  />
                </div>
                <div>
                  <label htmlFor="service" className={labelClass}>
                    Service Needed
                  </label>
                  <select
                    id="service"
                    name="service"
                    defaultValue=""
                    disabled={isSubmitting}
                    className={fieldClass}
                  >
                    <option value="" disabled>
                      Select a service
                    </option>
                    {serviceOptions.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="message" className={labelClass}>
                    Project Details
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    disabled={isSubmitting}
                    placeholder="Tell us about your project, location and timeline."
                    className={fieldClass}
                  />
                </div>

                {status === "error" && (
                  <p
                    role="alert"
                    className="rounded-sm border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive sm:col-span-2"
                  >
                    Something went wrong and your message wasn't sent. Please try again, or email us
                    at hello@Nirach.com.
                  </p>
                )}

                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center rounded-sm bg-accent px-8 py-4 font-display text-xs font-semibold uppercase tracking-wider text-accent-foreground transition-colors hover:bg-primary disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
