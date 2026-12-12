import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { personalInfo } from '../data/personalInfo';
import HeroSection from '../components/hero/HeroSection';
import AboutSection from '../components/about/AboutSection';
import SkillsSection from '../components/skills/SkillsSection';
import ExperienceSection from '../components/experience/ExperienceSection';
import ProjectsSection from '../components/projects/ProjectsSection';
import EducationSection from '../components/education/EducationSection';
import AchievementsSection from '../components/achievements/AchievementsSection';
import GitHubSection from '../components/github/GitHubSection';
import ContactSection from '../components/contact/ContactSection';

export default function HomePage() {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.replace('#', '');
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const timer = window.setTimeout(() => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 80);
    return () => window.clearTimeout(timer);
  }, [location.hash]);

  return (
    <>
      <Helmet>
        <title>{personalInfo.siteMeta.title}</title>
        <meta name="description" content={personalInfo.siteMeta.description} />
        <link rel="canonical" href={personalInfo.siteMeta.siteUrl} />
        <meta property="og:title" content={personalInfo.siteMeta.title} />
        <meta property="og:description" content={personalInfo.siteMeta.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={personalInfo.siteMeta.siteUrl} />
        <meta property="og:image" content={`${personalInfo.siteMeta.siteUrl}${personalInfo.profileImage}`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={personalInfo.siteMeta.title} />
        <meta name="twitter:description" content={personalInfo.siteMeta.description} />
      </Helmet>

      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <EducationSection />
        <AchievementsSection />
        <GitHubSection />
        <ContactSection />
      </main>
    </>
  );
}
