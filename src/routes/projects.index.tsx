// src/routes/projects.index.tsx
import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/navbar";
import { PageHeader } from "@/components/PageHeader";
import { Projects } from "@/components/Projects";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/footer";

export const Route = createFileRoute("/projects/")({
  head: () => ({
    meta: [
      { title: "Projects | Nirach Engineering" },
      {
        name: "description",
        content:
          "A selection of mechanical, electrical, plumbing and renewable energy projects delivered by Nirach Engineering.",
      },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <PageHeader
        eyebrow="Our Work"
        title="Built with purpose. Designed to last."
        description="A selection of projects we've delivered across mechanical, electrical, plumbing and renewable energy."
      />
      <div className="pt-10">
        <Projects />
      </div>
      <CTA />
      <Footer />
    </div>
  );
}
