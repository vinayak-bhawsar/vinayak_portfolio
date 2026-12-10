import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ProfessionalExperience from "@/components/ProfessionalExperience";
import FeaturedProjects from "@/components/FeaturedProjects";
import EngineeringApproach from "@/components/EngineeringApproach";
import SkillsSection from "@/components/SkillsSection";
import ProfessionalJourney from "@/components/ProfessionalJourney";
import ContactNote from "@/components/ContactNote";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F9F8F4]">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <ProfessionalExperience />
        <FeaturedProjects />
        <EngineeringApproach />
        <SkillsSection />
        <ProfessionalJourney />
        <ContactNote />
      </main>
      <Footer />
    </div>
  );
}
