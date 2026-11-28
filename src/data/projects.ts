// src/data/projects.ts
//
// Images live in src/assets/projects/<project-id>/
//   cover.jpg          -> card thumbnail and hero image
//   01.jpg, 02.png ... -> gallery, shown in filename order
// Add a photo by dropping it into the folder; no code change needed.

const covers = import.meta.glob("../assets/projects/*/cover.jpg", {
  eager: true,
  import: "default",
}) as Record<string, string>;

const gallery = import.meta.glob("../assets/projects/*/[0-9]*.{jpg,png}", {
  eager: true,
  import: "default",
}) as Record<string, string>;

const coverFor = (id: string) => covers[`../assets/projects/${id}/cover.jpg`];

const galleryFor = (id: string) =>
  Object.entries(gallery)
    .filter(([path]) => path.startsWith(`../assets/projects/${id}/`))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, src]) => src);

type ProjectInput = {
  id: string;
  title: string;
  subtitle: string;
  location: string;
  tag: string;
  tags: string[];
  summary: string;
  scope: string[];
};

const entries: ProjectInput[] = [
  {
    id: "mep-admin",
    title: "Award-Winning MEP Design",
    subtitle: "Four-Floor Administrative Building",
    location: "Nigeria",
    tag: "MEP Design",
    tags: ["Electrical", "Plumbing", "HVAC", "MEP Design"],
    summary:
      "An award-winning MEP design for a four-floor administrative building, bringing mechanical, electrical and plumbing systems together in one coordinated solution. The design earned recognition in a prestigious MEP design competition for its innovative approach and holistic engineering.",
    scope: [
      "Comprehensive electrical power distribution design",
      "HVAC system design for all four floors",
      "Plumbing and drainage layout",
      "Fire protection and alarm systems",
      "ELV and communication infrastructure",
    ],
  },
  {
    id: "osogbo-commercial",
    title: "Commercial Development",
    subtitle: "Osogbo Shopping Complex",
    location: "Osogbo",
    tag: "Commercial",
    tags: ["MEP Design", "Commercial", "AutoCAD"],
    summary:
      "MEP engineering for a large-scale commercial shopping complex in Osogbo. The project required careful coordination of all mechanical, electrical and plumbing systems to serve high foot traffic and complex tenant requirements.",
    scope: [
      "High-capacity power distribution",
      "Central HVAC design",
      "Plumbing for multiple retail units",
      "Fire detection and suppression",
      "Emergency lighting and safety systems",
    ],
  },
  {
    id: "elv-lagos",
    title: "ELV Services Integration",
    subtitle: "Residential Development, Lagos",
    location: "Lagos",
    tag: "ELV Services",
    tags: ["CCTV", "Home Cinema", "ICT", "Video Entry"],
    summary:
      "ICT infrastructure, CCTV, a home cinema and advanced video entry systems were integrated into a residential development in Lagos, enhancing the modern living experience through seamless, well-coordinated ELV design and installation.",
    scope: [
      "ICT rack installation and configuration",
      "CCTV systems with full site coverage",
      "Video entry systems",
      "Home cinema setup",
      "User experience and smart home integration",
    ],
  },
  {
    id: "garment-ilorin",
    title: "Garment Factory",
    subtitle: "Ilorin",
    location: "Ilorin",
    tag: "Industrial",
    tags: ["Industrial", "M&E", "Power Systems"],
    summary:
      "Full M&E engineering design for a garment manufacturing facility in Ilorin, delivering reliable power, HVAC and plumbing systems to support continuous industrial operations.",
    scope: [
      "Industrial power distribution",
      "Mechanical ventilation and HVAC",
      "Plumbing and drainage",
      "Lighting design for production floors",
      "Fire protection systems",
    ],
  },
  {
    id: "hostel-ikorodu",
    title: "Hostel Development",
    subtitle: "Ikorodu, Lagos",
    location: "Ikorodu, Lagos",
    tag: "Residential",
    tags: ["Residential", "MEP", "HVAC"],
    summary:
      "MEP systems for a 30-room hostel building were designed for functionality, efficiency and safety. HVAC, electrical, plumbing and fire protection systems were integrated with a focus on cost-effectiveness and sustainability, and budget and space constraints were resolved through innovative design and close collaboration.",
    scope: [
      "ELV systems integration",
      "Medium and low voltage power (MLVP)",
      "Power distribution",
      "Drainage and plumbing",
      "Lighting layout",
      "Water supply systems",
    ],
  },
  {
    id: "fcmb-ikeja",
    title: "M&E Engineering Solutions",
    subtitle: "FCMB DRC, Ikeja",
    location: "Ikeja, Lagos",
    tag: "Commercial",
    tags: ["Electrical", "Mechanical", "Commercial"],
    summary:
      "Comprehensive mechanical and electrical engineering solutions for FCMB's Data Recovery Centre in Ikeja. The project demanded high-reliability power systems, precision cooling and robust infrastructure to meet data centre standards.",
    scope: [
      "High-availability power distribution",
      "Precision cooling and HVAC",
      "UPS and standby generator integration",
      "Cable management and containment",
      "Electrical schematics and documentation",
    ],
  },
  {
    id: "residential-ibadan",
    title: "Residential Development",
    subtitle: "Ibadan",
    location: "Ibadan",
    tag: "Residential",
    tags: ["Residential", "Plumbing", "Electrical"],
    summary:
      "Complete MEP design for a residential property in Ibadan, covering electrical, plumbing and drainage systems to deliver a comfortable and energy-efficient home.",
    scope: [
      "Domestic electrical installation design",
      "Plumbing and water supply",
      "Drainage systems",
      "Lighting design",
      "Safety and fire protection",
    ],
  },
  {
    id: "school-osogbo",
    title: "Three-Floor School Project",
    subtitle: "Oshogbo",
    location: "Oshogbo",
    tag: "Educational",
    tags: ["Educational", "MEP", "Fire Protection"],
    summary:
      "MEP design for a three-floor school, providing complete systems for ventilation, lighting, plumbing and fire protection. Space and budget constraints were overcome through innovative design strategies, delivering a safe, comfortable and sustainable learning environment.",
    scope: [
      "Heating, ventilation and air conditioning",
      "Electrical distribution and lighting",
      "Plumbing and drainage",
      "Fire detection and protection",
      "Compliance with educational building standards",
    ],
  },
];

export const projects = entries.map((p, i) => {
  const images = galleryFor(p.id);
  return {
    ...p,
    number: String(i + 1).padStart(2, "0"),
    img: coverFor(p.id) ?? images[0],
    gallery: images,
  };
});

export type Project = (typeof projects)[number];
