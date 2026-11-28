import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Services } from "@/components/services";
import { Projects } from "@/components/Projects";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nexora Engineering | Building Tomorrow, Engineering Excellence" },
      {
        name: "description",
        content:
          "Nexora Engineering delivers civil, structural, and mechanical engineering solutions across Nigeria — designed, built, and managed end to end.",
      },
      { property: "og:title", content: "Nexora Engineering | Engineering Excellence" },
      {
        property: "og:description",
        content:
          "Multidisciplinary engineering company delivering innovative, sustainable, and cost-effective solutions across industries.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Projects limit={4} />
      <CTA />
      <Footer />
    </div>
  );
}
