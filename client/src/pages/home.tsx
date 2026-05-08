import { useEffect, useState } from "react";
import CyberpunkNavigation from "@/components/cyberpunk-navigation";
import HeroSection from "@/components/hero-section";
import AboutSection from "@/components/about-section";
import ProjectsSection from "@/components/projects-section";
import ContactSection from "@/components/contact-section";
import CyberpunkFooter from "@/components/cyberpunk-footer";
import ParticlesBackground from "@/components/particles-background";

export default function Home() {
  const [navSolid, setNavSolid] = useState(false);

  useEffect(() => {
    // Smooth scrolling for navigation links
    const handleAnchorClick = (e: Event) => {
      const target = (e.target as HTMLElement).closest('a');
      if (target?.getAttribute('href')?.startsWith('#')) {
        e.preventDefault();
        const targetElement = document.querySelector(target.getAttribute('href')!);
        if (targetElement) {
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    };

    document.addEventListener('click', handleAnchorClick);

    // Navbar background on scroll
    const handleScroll = () => {
      setNavSolid(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="bg-cyber-dark min-h-screen font-rajdhani text-foreground overflow-x-hidden relative">
      <ParticlesBackground />
      
      {/* Matrix Grid Background */}
      <div className="matrix-bg fixed inset-0 opacity-20 z-0"></div>
      
      <CyberpunkNavigation navSolid={navSolid} />
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <ContactSection />
      <CyberpunkFooter />
    </div>
  );
}
