import { useEffect, useRef } from "react";

export default function ParticlesBackground() {
  const particlesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const particlesContainer = particlesRef.current;
    if (!particlesContainer) return;

    // Create initial particles
    const colors = ['#00d4ff', '#ff0080', '#8b5cf6', '#00ff41', '#ff6b35'];
    
    for (let i = 0; i < 30; i++) {
      const particle = document.createElement('div');
      particle.className = 'absolute w-0.5 h-0.5 rounded-full opacity-70';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      particle.style.animationDelay = Math.random() * 3 + 's';
      particle.style.animationDuration = (2 + Math.random() * 3) + 's';
      particle.style.animation = 'matrix-rain 3s linear infinite';
      
      particlesContainer.appendChild(particle);
    }

    return () => {
      if (particlesContainer) {
        particlesContainer.innerHTML = '';
      }
    };
  }, []);

  return (
    <div 
      ref={particlesRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-10"
    />
  );
}
