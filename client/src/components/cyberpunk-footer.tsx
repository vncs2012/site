import { Github, Instagram, Linkedin } from "lucide-react";

export default function CyberpunkFooter() {
  return (
    <footer className="border-t border-cyber-blue/30 py-8 px-6 bg-cyber-dark/80" data-testid="footer">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <div className="text-cyber-blue font-orbitron font-bold text-2xl neon-text mb-2" data-testid="footer-logo">
              VM.DEV
            </div>
            <div className="text-muted-foreground text-sm" data-testid="footer-copyright">
              © 2024 Vinícius Miranda. Todos os direitos reservados.
            </div>
          </div>
          
          <div className="flex space-x-6" data-testid="footer-social-links">
            <a 
              href="https://github.com/viniciusmiranda" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-cyber-blue hover:text-cyber-green transition-colors text-2xl"
              data-testid="footer-link-github"
            >
              <Github className="w-6 h-6" />
            </a>
            <a 
              href="https://instagram.com/viniciusmiranda.dev" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-cyber-pink hover:text-cyber-orange transition-colors text-2xl"
              data-testid="footer-link-instagram"
            >
              <Instagram className="w-6 h-6" />
            </a>
            <a 
              href="#" 
              className="text-cyber-purple hover:text-cyber-blue transition-colors text-2xl"
              data-testid="footer-link-linkedin"
            >
              <Linkedin className="w-6 h-6" />
            </a>
          </div>
        </div>
        
        {/* Japanese text */}
        <div className="text-center mt-6 text-cyber-green font-mono text-sm opacity-60" data-testid="footer-japanese">
          デジタルの未来を創造する // Creating the Digital Future
        </div>
      </div>
    </footer>
  );
}
