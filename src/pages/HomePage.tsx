import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { HeroBento } from '../components/sections/HeroBento';
import { SkillsBento } from '../components/sections/SkillsBento';
import { ProjectsSection } from '../components/sections/ProjectsSection';
import { TimelineSection } from '../components/sections/TimelineSection';
import { ResumeSection } from '../components/sections/ResumeSection';
import { BlogSection } from '../components/sections/BlogSection';
import { ContactSection } from '../components/sections/ContactSection';

export function HomePage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const id = hash.replace('#', '');
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
    return () => window.clearTimeout(timer);
  }, [hash]);

  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-6">
      <HeroBento />
      <SkillsBento />
      <ProjectsSection />
      <TimelineSection />
      <ResumeSection />
      <BlogSection />
      <ContactSection />
    </main>
  );
}
