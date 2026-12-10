import type { Metadata } from "next";
import Header from "@/components/Header";
import ContactPageContent from "@/components/ContactPageContent";
import ContactNote from "@/components/ContactNote";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Contact | Vinayak Bhawsar",
  description:
    "Get in touch with Vinayak Bhawsar for Full-Stack Development, AI & RAG systems, or project collaboration.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      <Header showBanner={false} />
      <main className="flex-1">
        <ContactPageContent />
        <ContactNote />
      </main>
      <Footer />
    </div>
  );
}
