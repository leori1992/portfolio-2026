import React from 'react';
import { profileData } from '../data/profile';
import { ArrowRight, Download } from 'lucide-react';

const Hero = () => {
  const { name, role, headline, summary } = profileData;

  return (
    <section id="hero" className="min-h-screen flex items-center pt-16 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-slate-100">
      <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6 animate-fade-in-up">
          <p className="text-blue-400 font-semibold text-lg">Hola, soy</p>
          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            {name}
          </h1>
          <h2 className="text-2xl md:text-3xl text-slate-300 font-medium">
            {role}
          </h2>
          <p className="text-slate-400 text-lg max-w-lg leading-relaxed">
            {headline}
          </p>
          
          <div className="flex flex-wrap gap-4 pt-4">
            <a 
              href="#projects" 
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-all flex items-center gap-2"
            >
              Ver Proyectos <ArrowRight size={20} />
            </a>
            <a 
              href="#contact" 
              className="px-6 py-3 border border-slate-600 hover:border-blue-500 hover:text-blue-400 text-slate-300 rounded-lg font-medium transition-all"
            >
              Contáctame
            </a>
          </div>
        </div>
        
        <div className="hidden md:flex justify-center">
          <div className="relative w-80 h-80 rounded-full bg-slate-700/50 flex items-center justify-center border-4 border-slate-600 shadow-2xl overflow-hidden">
            {/* Placeholder for profile image */}
            <span className="text-6xl">👨‍💻</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
