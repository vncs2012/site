import { ArrowRight } from "lucide-react";

export default function ProjectsSection() {
  const projects = [
    {
      id: 1,
      title: "E-COMMERCE PLATFORM",
      description: "Rearquitetura de loja virtual com foco em desempenho de catálogo e checkout.",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      tags: ["React", "Node.js", "MongoDB"],
      color: "cyber-blue"
    },
    {
      id: 2,
      title: "MOBILE APP",
      description: "Aplicativo de operação com integrações em tempo real e sincronização offline-first.",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      tags: ["React Native", "TypeScript", "Firebase"],
      color: "cyber-green"
    },
    {
      id: 3,
      title: "ANALYTICS DASHBOARD",
      description: "Painel analítico com ETL automatizado e indicadores operacionais para tomada de decisão.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      tags: ["Vue.js", "D3.js", "Python"],
      color: "cyber-pink"
    }
  ];

  return (
    <section id="projetos" className="py-20 px-6 bg-muted/10">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="font-orbitron font-bold text-4xl md:text-5xl mb-4 text-cyber-green neon-text" data-testid="projects-title">
            ESTUDOS DE CASO
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyber-green to-cyber-blue mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div 
              key={project.id}
              className="cyber-card rounded-lg overflow-hidden group hover:scale-105 transition-transform duration-300"
              data-testid={`project-card-${project.id}`}
            >
              <img 
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover" 
                data-testid={`project-image-${project.id}`}
              />
              <div className="p-6">
                <h3 className={`font-orbitron font-bold text-xl mb-2 text-${project.color}`} data-testid={`project-title-${project.id}`}>
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-4 text-sm" data-testid={`project-description-${project.id}`}>
                  {project.description}
                </p>
                <div className="flex space-x-2 mb-4" data-testid={`project-tags-${project.id}`}>
                  {project.tags.map((tag, index) => (
                    <span 
                      key={index}
                      className={`px-2 py-1 bg-${project.color}/20 text-${project.color} text-xs rounded`}
                      data-testid={`project-tag-${project.id}-${index}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <button 
                  className={`text-${project.color} hover:text-cyber-pink transition-colors flex items-center gap-1`}
                  data-testid={`project-button-${project.id}`}
                >
                  Ver caso <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button 
            className="cyber-card px-8 py-4 text-cyber-purple hover:text-cyber-pink transition-all duration-300 font-semibold text-lg cyber-glow"
            data-testid="button-all-projects"
          >
            VER TODOS OS PROJETOS
          </button>
        </div>
      </div>
    </section>
  );
}
