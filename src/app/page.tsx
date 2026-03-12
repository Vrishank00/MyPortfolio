import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { AboutSection } from '@/components/AboutSection';
import { ExperienceSection } from '@/components/ExperienceSection';
import { SkillsAndEducation } from '@/components/SkillsAndEducation';
import { AchievementsSection } from '@/components/AchievementsSection';
import { ContactFooter } from '@/components/ContactFooter';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <ExperienceSection />
        <SkillsAndEducation />
        <AchievementsSection />
        <ContactFooter />
      </main>
    </>
  );
}
