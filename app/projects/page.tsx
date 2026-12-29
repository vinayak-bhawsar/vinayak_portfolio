import type { Metadata } from "next";
import Header from "@/components/Header";
import ProjectsCatalog from "@/components/ProjectsCatalog";
import ContactNote from "@/components/ContactNote";
import Footer from "@/components/Footer";
import SubpageHero from "@/components/SubpageHero";

export const metadata: Metadata = {
  title: "All Projects | Vinayak Bhawsar",
  description:
    "Explore full-stack web applications, RAG chatbots, AI interview platforms, and computer vision projects built by Vinayak Bhawsar.",
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      <Header showBanner={false} />
      <main className="flex-1">
        <SubpageHero eyebrow="Selected Work" title="Selected Projects that" emphasis="Ship What’s Possible." />
        <ProjectsCatalog />
        <ContactNote />
      </main>
      <Footer />
    </div>
  );
}
