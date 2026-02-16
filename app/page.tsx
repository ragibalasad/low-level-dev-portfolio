import HeroSection from "@/components/HeroSection";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillsSection";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-green-500 selection:bg-green-500/30">
      <HeroSection />
      <ProjectsSection />
      <SkillsSection />
      <ContactSection />
      
      <footer className="py-8 text-center text-gray-600 text-sm border-t border-gray-900">
        <p>SYSTEM HALTED. OK TO TURN OFF.</p>
        <p className="mt-2 text-xs">© {new Date().getFullYear()} [USER_NAME]</p>
      </footer>
    </main>
  );
}
