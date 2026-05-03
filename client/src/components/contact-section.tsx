import { Github, Instagram, Mail, Linkedin, ExternalLink } from "lucide-react";

export default function ContactSection() {
  return (
    <section id="contato" className="py-20 px-6">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="font-orbitron font-bold text-4xl md:text-5xl mb-4 text-cyber-orange neon-text" data-testid="contact-title">
            CONECTE-SE
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyber-orange to-cyber-pink mx-auto mb-6"></div>
          <p className="text-xl text-muted-foreground" data-testid="contact-subtitle">
            Vamos criar algo incrível juntos?
          </p>
        </div>

        {/* Social Media Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* GitHub Card */}
          <div className="cyber-card p-8 rounded-lg text-center hover:scale-105 transition-all duration-300 group" data-testid="github-card">
            <div className="text-5xl mb-4 text-cyber-blue group-hover:text-cyber-green transition-colors">
              <Github className="w-12 h-12 mx-auto cyber-glow" />
            </div>
            <h3 className="font-orbitron font-bold text-2xl mb-2 text-cyber-blue" data-testid="github-title">GITHUB</h3>
            <p className="text-muted-foreground mb-6" data-testid="github-description">
              Confira meus projetos e contribuições open source
            </p>
            <a 
              href="https://github.com/vncs2012" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-cyber-blue px-6 py-3 text-cyber-blue hover:bg-cyber-blue hover:text-cyber-dark transition-all duration-300 rounded font-semibold"
              data-testid="link-github"
            >
              @vncs2012
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          {/* Instagram Card */}
          <div className="cyber-card p-8 rounded-lg text-center hover:scale-105 transition-all duration-300 group" data-testid="instagram-card">
            <div className="text-5xl mb-4 text-cyber-pink group-hover:text-cyber-orange transition-colors">
              <Instagram className="w-12 h-12 mx-auto cyber-glow" />
            </div>
            <h3 className="font-orbitron font-bold text-2xl mb-2 text-cyber-pink" data-testid="instagram-title">INSTAGRAM</h3>
            <p className="text-muted-foreground mb-6" data-testid="instagram-description">
              Acompanhe minha jornada como desenvolvedor
            </p>
            <a 
              href="https://instagram.com/viniciusmiranda.dev" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-cyber-pink px-6 py-3 text-cyber-pink hover:bg-cyber-pink hover:text-cyber-dark transition-all duration-300 rounded font-semibold"
              data-testid="link-instagram"
            >
              @viniciusmiranda.dev
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Additional Contact Options */}
        <div className="cyber-card p-8 rounded-lg text-center" data-testid="contact-options">
          <h3 className="font-orbitron font-bold text-2xl mb-6 text-cyber-purple" data-testid="contact-options-title">
            OUTRAS FORMAS DE CONTATO
          </h3>
          
          <div className="grid md:grid-cols-2 gap-6 ">
            {/* Email */}
            <div className="text-center group" data-testid="contact-email">
              <div className="text-3xl mb-3 text-cyber-green group-hover:text-cyber-blue transition-colors">
                <Mail className="w-8 h-8 mx-auto cyber-glow" />
              </div>
              <div className="font-semibold text-cyber-green" data-testid="email-label">Email</div>
              <a
                href="mailto:vncs2012@gmail.com"
                className="text-sm text-muted-foreground hover:text-cyber-green transition-colors"
                data-testid="email-value"
              >
                vncs2012@gmail.com
              </a>
            </div>

            {/* LinkedIn */}
            <div className="text-center group" data-testid="contact-linkedin">
              <div className="text-3xl mb-3 text-cyber-blue group-hover:text-cyber-pink transition-colors">
                <Linkedin className="w-8 h-8 mx-auto cyber-glow" />
              </div>
              <div className="font-semibold text-cyber-blue" data-testid="linkedin-label">LinkedIn</div>
              <a
                href="https://www.linkedin.com/in/vncs"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-muted-foreground hover:text-cyber-blue transition-colors"
                data-testid="linkedin-value"
              >
                /in/vncs
              </a>
            </div>

            {/* WhatsApp */}
            {/* <div className="text-center group" data-testid="contact-whatsapp">
              <div className="text-3xl mb-3 text-cyber-green group-hover:text-cyber-orange transition-colors">
                <MessageCircle className="w-8 h-8 mx-auto cyber-glow" />
              </div>
              <div className="font-semibold text-cyber-green" data-testid="whatsapp-label">WhatsApp</div>
              <div className="text-sm text-muted-foreground" data-testid="whatsapp-value">+55 (11) 99999-9999</div>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
}
