import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function CyberpunkNavigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-cyber-dark/80 backdrop-blur-md border-b border-cyber-blue/30">
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <div className="text-cyber-blue font-orbitron font-bold text-xl neon-text" data-testid="logo">
            VINICIUSMIRANDA.DEV
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-6">
            <a 
              href="#inicio" 
              className="text-foreground hover:text-cyber-pink transition-colors duration-300 font-medium"
              data-testid="nav-inicio"
            >
              INÍCIO
            </a>
            <a 
              href="#sobre" 
              className="text-foreground hover:text-cyber-pink transition-colors duration-300 font-medium"
              data-testid="nav-sobre"
            >
              SOBRE
            </a>
            {/* <a 
              href="#projetos" 
              className="text-foreground hover:text-cyber-pink transition-colors duration-300 font-medium"
              data-testid="nav-projetos"
            >
              PROJETOS
            </a> */}
            <a 
              href="#contato" 
              className="text-foreground hover:text-cyber-pink transition-colors duration-300 font-medium"
              data-testid="nav-contato"
            >
              CONTATO
            </a>
          </div>
          
          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-cyber-blue"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="mobile-menu-toggle"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        
        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-cyber-blue/30">
            <div className="flex flex-col space-y-3 mt-4">
              <a 
                href="#inicio" 
                className="text-foreground hover:text-cyber-pink transition-colors duration-300 font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
                data-testid="mobile-nav-inicio"
              >
                INÍCIO
              </a>
              <a 
                href="#sobre" 
                className="text-foreground hover:text-cyber-pink transition-colors duration-300 font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
                data-testid="mobile-nav-sobre"
              >
                SOBRE
              </a>
              <a 
                href="#projetos" 
                className="text-foreground hover:text-cyber-pink transition-colors duration-300 font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
                data-testid="mobile-nav-projetos"
              >
                PROJETOS
              </a>
              <a 
                href="#contato" 
                className="text-foreground hover:text-cyber-pink transition-colors duration-300 font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
                data-testid="mobile-nav-contato"
              >
                CONTATO
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
