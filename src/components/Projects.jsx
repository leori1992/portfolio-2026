import React from 'react';
import { profileData } from '../data/profile';
import { ExternalLink, Github } from 'lucide-react';

const Projects = () => {
  const { projects } = profileData;

  return (
    <section id="projects" className="py-20 bg-slate-900 text-slate-100">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-blue-400 font-semibold tracking-wider uppercase text-sm">Portfolio</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 text-white">Proyectos Destacados</h2>
          <div className="w-16 h-1 bg-blue-500 mt-4 rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-slate-800 rounded-xl overflow-hidden hover:transform hover:-translate-y-2 transition-all duration-300 shadow-xl border border-slate-700 group">
              {/* Project Image Placeholder - Could be replaced with real screenshots */}
              <div className="h-48 bg-slate-700 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-60"></div>
                <span className="text-4xl group-hover:scale-110 transition-transform duration-300">💻</span>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-400 mb-6 text-sm leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech) => (
                    <span key={tech} className="px-3 py-1 bg-slate-700 text-blue-300 text-xs rounded-full font-medium">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4 pt-4 border-t border-slate-700">
                  <a 
                    href={project.link} 
                    className="flex items-center gap-2 text-sm font-medium text-white hover:text-blue-400 transition-colors"
                  >
                    <ExternalLink size={16} /> Demo
                  </a>
                  <a 
                    href={project.repo} 
                    className="flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-white transition-colors"
                  >
                    <Github size={16} /> Código
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
