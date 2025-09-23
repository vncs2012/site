export default function AboutSection() {
  const skills = [
    { name: "PHP", level: 98, color: "cyber-blue" },
    { name: "Python", level: 95, color: "cyber-pink" },
    { name: "SQL", level: 95, color: "cyber-orange" },
    { name: "JavaScript/TypeScript", level: 90, color: "cyber-blue" },
    { name: "React/Next.js", level: 85, color: "cyber-green" },
    { name: "UI/UX Design", level: 80, color: "cyber-orange" },
  ];

  return (
    <section id="sobre" className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="font-orbitron font-bold text-4xl md:text-5xl mb-4 text-cyber-purple neon-text" data-testid="about-title">
            SOBRE MIM
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyber-blue to-cyber-pink mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Profile info */}
          <div className="space-y-6">
            <div className="cyber-card p-8 rounded-lg">
              <h3 className="font-orbitron font-bold text-2xl mb-4 text-cyber-green" data-testid="profile-title">
               ENGENHEIRO DE SOFTWARE
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-6" data-testid="profile-description">
                Apaixonado por tecnologia e inovação, crio soluções digitais que unem funcionalidade, performance e design moderno. 
                Especializado em backend com <strong>Python</strong>, tenho também 11 anos de experiência com <strong>PHP</strong> e forte atuação em <strong>PostgreSQL e Oracle</strong>. 
                Meu foco é desenvolver sistemas robustos, escaláveis e eficientes.
              </p>

              {/* Stats */}
              {/* <div className="grid grid-cols-2 gap-4">
                <div className="text-center border border-cyber-blue/30 p-4 rounded" data-testid="stat-years">
                  <div className="text-2xl font-bold text-cyber-blue">3+</div>
                  <div className="text-sm text-muted-foreground">Anos</div>
                </div>
                <div className="text-center border border-cyber-pink/30 p-4 rounded" data-testid="stat-projects">
                  <div className="text-2xl font-bold text-cyber-pink">50+</div>
                  <div className="text-sm text-muted-foreground">Projetos</div>
                </div>
              </div> */}
            </div>
          </div>

          {/* Skills */}
          <div className="space-y-6">
            <div className="cyber-card p-8 rounded-lg">
              <h3 className="font-orbitron font-bold text-2xl mb-6 text-cyber-orange" data-testid="skills-title">
                TECNOLOGIAS
              </h3>

              <div className="space-y-4">
                {skills.map((skill, index) => (
                  <div key={index} data-testid={`skill-${skill.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}>
                    <div className="flex justify-between mb-2">
                      <span className={`text-${skill.color}`}>{skill.name}</span>
                      <span className={`text-${skill.color}`}>{skill.level}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className={`bg-gradient-to-r from-${skill.color} to-cyber-purple h-2 rounded-full cyber-glow`}
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
