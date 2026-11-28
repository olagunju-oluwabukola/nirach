import React from "react";

const services = [
  {
    title: "MEP Design",
    body: "Comprehensive mechanical, electrical and plumbing systems design for residential, commercial and industrial buildings.",
    image:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "AutoCAD MEP Drafting",
    body: "Precision technical drawings and detailed design documentation for seamless project execution.",
    image:
      "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Renewable Energy",
    body: "Solar and hybrid energy system design integrating sustainable practices into modern engineering.",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "ELV Services",
    body: "Extra Low Voltage systems including CCTV, fire alarms, access control, home cinema and ICT infrastructure.",
    image:
      "https://images.unsplash.com/photo-1558008258-3256797b43f3?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Project Engineering",
    body: "End-to-end project engineering from concept through commissioning for complex multi-discipline projects.",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Electrical Installations",
    body: "Power distribution, lighting design, earthing and electrical systems for all building types.",
    image:
      "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=800&q=80",
  },
];

export function Services() {
  return (
    <section id="services" className="relative overflow-hidden bg-navy py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">What We Do</p>

          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-navy-foreground sm:text-4xl lg:text-5xl">
            Engineering solutions built <span className="text-blue-300">around your project.</span>
          </h2>
        </div>

        {/* Services Grid */}
        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <article
              key={service.title}
              className={`
                group rounded-2xl bg-white p-5 shadow-sm
                transition-all duration-300
                hover:-translate-y-1 hover:shadow-xl

                ${index === 4 ? "lg:col-start-2" : ""}

                ${index === 5 ? "lg:col-start-3" : ""}
              `}
            >
              {/* Image */}
              <div className="h-40 overflow-hidden rounded-xl bg-slate-100">
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="px-2 pb-2 pt-6 text-center">
                <h3 className="text-base font-semibold text-neutral-800">{service.title}</h3>

                <p className="mt-3 text-xs leading-5 text-neutral-500">{service.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
