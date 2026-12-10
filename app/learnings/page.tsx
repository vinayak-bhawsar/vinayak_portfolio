import type { Metadata } from "next";
import Header from "@/components/Header";
import LearningsCatalog from "@/components/LearningsCatalog";
import ContactNote from "@/components/ContactNote";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Engineering Learnings | Vinayak Bhawsar",
  description:
    "Engineering notes and practical technical deep-dives on full-stack systems, AI & RAG retrieval, FastAPI concurrency, computer vision, and defensive security.",
};

export default function LearningsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      <Header showBanner={false} />
      <main className="flex-1">
        <LearningsCatalog />
        <ContactNote />
      </main>
      <Footer />
    </div>
  );
}
