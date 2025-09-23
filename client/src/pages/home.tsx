import { useEffect } from "react";
import CyberpunkNavigation from "@/components/cyberpunk-navigation";
import HeroSection from "@/components/hero-section";
import AboutSection from "@/components/about-section";
import ProjectsSection from "@/components/projects-section";
import ContactSection from "@/components/contact-section";
import CyberpunkFooter from "@/components/cyberpunk-footer";
import ParticlesBackground from "@/components/particles-background";

export default function Home() {
  useEffect(() => {
    // Smooth scrolling for navigation links
    const handleAnchorClick = (e: Event) => {
      const target = e.target as HTMLAnchorElement;
      if (target.getAttribute('href')?.startsWith('#')) {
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
      const nav = document.querySelector('nav');
      if (nav) {
        if (window.scrollY > 50) {
          nav.style.backgroundColor = 'rgba(10, 10, 10, 0.95)';
        } else {
          nav.style.backgroundColor = 'rgba(10, 10, 10, 0.8)';
        }
      }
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
      
      <CyberpunkNavigation />
      <HeroSection />
      <AboutSection />
      {/* <ProjectsSection /> */}
      <ContactSection />
      <CyberpunkFooter />
    </div>
  );
}
