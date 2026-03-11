import { HeroSection } from "@/components/sections/Hero/HeroSection";
import { AboutSection } from "@/components/sections/About/AboutSection";
import { SkillsSection } from "@/components/sections/Skills/SkillsSection";
import { ProjectsSection } from "@/components/sections/Projects/ProjectsSection";
import { GitHubSection } from "@/components/sections/GitHub/GitHubSection";
import { ExperienceSection } from "@/components/sections/Experience/ExperienceSection";
import { EducationSection } from "@/components/sections/Education/EducationSection";
import { CertificationsSection } from "@/components/sections/Certifications/CertificationsSection";
import { AchievementsSection } from "@/components/sections/Achievements/AchievementsSection";
import { ContactSection } from "@/components/sections/Contact/ContactSection";
import { GSAPProvider } from "@/components/providers/GSAPProvider";

export default function Home() {
  return (
    <GSAPProvider>
      <main className="relative">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <GitHubSection />
        <ExperienceSection />
        <EducationSection />
        <CertificationsSection />
        <AchievementsSection />
        <ContactSection />
      </main>
    </GSAPProvider>
  );
}
