import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F9F8F4]">
      <Header />
      <main className="flex-1">
        <HeroSection />
      </main>
    </div>
  );
}
