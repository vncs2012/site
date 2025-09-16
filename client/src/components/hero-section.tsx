import { ChevronDown } from "lucide-react";

export default function HeroSection() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center px-6 pt-20">
      {/* Cyberpunk cityscape background */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080" 
          alt="Cyberpunk cityscape" 
          className="w-full h-full object-cover opacity-40" 
        />
        <div className="absolute inset-0 bg-gradient-to-b from-cyber-dark/70 via-cyber-dark/50 to-cyber-dark/90"></div>
      </div>

      <div className="relative z-10 text-center max-w-4xl mx-auto">
        {/* Japanese characters */}
        <div className="text-cyber-green font-mono text-sm mb-4 opacity-80" data-testid="japanese-text">
          ビニシウス・ミランダ // DEVELOPER
        </div>
        
        {/* Main title with glitch effect */}
        <h1 
          className="font-orbitron font-bold text-5xl md:text-7xl lg:text-8xl mb-6 glitch-text neon-text text-cyber-blue" 
          data-text="VINÍCIUS MIRANDA"
          data-testid="main-title"
        >
          VINÍCIUS MIRANDA
        </h1>
        
        {/* Subtitle */}
        <div className="text-xl md:text-2xl lg:text-3xl mb-8 text-cyber-pink font-medium" data-testid="subtitle">
          <span className="text-cyber-green">&lt;</span>
          FULL STACK DEVELOPER
          <span className="text-cyber-green">/&gt;</span>
        </div>
        
        {/* Description */}
        <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto font-light leading-relaxed" data-testid="description">
          Criando experiências digitais inovadoras com tecnologias de ponta. 
          Especializado em desenvolvimento web moderno e interfaces futuristas.
        </p>
        
        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a 
            href="#projetos" 
            className="cyber-card px-8 py-4 text-cyber-blue hover:text-cyber-pink transition-all duration-300 font-semibold text-lg cyber-glow"
            data-testid="button-projects"
          >
            VER PROJETOS
          </a>
          <a 
            href="#contato" 
            className="border border-cyber-pink px-8 py-4 text-cyber-pink hover:bg-cyber-pink hover:text-cyber-dark transition-all duration-300 font-semibold text-lg cyber-glow"
            data-testid="button-contact"
          >
            CONECTAR
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-cyber-green animate-bounce" data-testid="scroll-indicator">
        <ChevronDown className="w-8 h-8" />
      </div>
    </section>
  );
}
