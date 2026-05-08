import { ChevronDown } from "lucide-react";

const metrics = [
  { value: "11+", label: "anos com PHP" },
  { value: "95%", label: "foco backend" },
  { value: "SQL", label: "PostgreSQL + Oracle" },
];

export default function HeroSection() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center px-6 pt-20">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1518709268805-4e9042af2176?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080"
          alt="Paisagem futurista noturna"
          className="w-full h-full object-cover opacity-35"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-cyber-dark/75 via-cyber-dark/60 to-cyber-dark/95"></div>
      </div>

      <div className="relative z-10 text-center max-w-5xl mx-auto">
        <div className="text-cyber-green font-mono text-sm mb-4 opacity-80" data-testid="japanese-text">
          ビニシウス・ミランダ // ENGINEERING SYSTEMS
        </div>

        <h1 className="font-orbitron font-bold text-5xl md:text-7xl lg:text-8xl mb-6 glitch-text neon-text text-cyber-blue" data-text="VINÍCIUS MIRANDA" data-testid="main-title">
          VINÍCIUS MIRANDA
        </h1>

        <div className="text-xl md:text-2xl lg:text-3xl mb-8 text-cyber-pink font-medium" data-testid="subtitle">
          <span className="text-cyber-green">&lt;</span>
          ENGENHEIRO DE SOFTWARE BACKEND
          <span className="text-cyber-green">/&gt;</span>
        </div>

        <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-3xl mx-auto font-light leading-relaxed" data-testid="description">
          Construo sistemas robustos e escaláveis com foco em performance, arquitetura limpa e integração de dados para produtos digitais de alto impacto.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-10" data-testid="proof-bar">
          {metrics.map((metric) => (
            <div key={metric.label} className="cyber-card rounded-lg px-4 py-3">
              <p className="text-cyber-blue font-orbitron text-2xl">{metric.value}</p>
              <p className="text-sm text-muted-foreground">{metric.label}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a href="#contato" className="border border-cyber-pink px-8 py-4 text-cyber-pink hover:bg-cyber-pink hover:text-cyber-dark transition-all duration-300 font-semibold text-lg cyber-glow" data-testid="button-contact">
            AGENDAR CONVERSA
          </a>
          <a href="#projetos" className="border border-cyber-blue px-8 py-4 text-cyber-blue hover:bg-cyber-blue hover:text-cyber-dark transition-all duration-300 font-semibold text-lg" data-testid="button-projects">
            VER ESTUDOS DE CASO
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-cyber-green animate-bounce" data-testid="scroll-indicator">
        <ChevronDown className="w-8 h-8" />
      </div>
    </section>
  );
}
