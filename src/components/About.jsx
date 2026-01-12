import React from 'react';
import { profileData } from '../data/profile';
import { Code, Database, Terminal, User } from 'lucide-react';

const About = () => {
  const { summary, skills } = profileData;

  return (
    <section id="about" className="py-20 bg-slate-50 text-slate-900">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center text-center mb-16">
          <span className="text-blue-600 font-semibold tracking-wider uppercase text-sm">Sobre Mí</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 text-slate-800">Perfil Profesional</h2>
          <div className="w-16 h-1 bg-blue-600 mt-4 rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100">
            <div className="flex items-center gap-3 mb-6">
              <User className="text-blue-600" size={28} />
              <h3 className="text-2xl font-bold text-slate-800">¿Quién soy?</h3>
            </div>
            <p className="text-slate-600 leading-relaxed text-lg">
              {summary}
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              {skills.soft.map((skill, index) => (
                <div key={index} className="flex items-center gap-2 text-slate-700">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-slate-800 mb-6">Habilidades Técnicas</h3>
            
            <div className="space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-3 text-blue-700 font-semibold">
                  <Code size={20} /> Frontend
                </div>
                <div className="flex flex-wrap gap-2">
                  {skills.frontend.map((skill) => (
                    <span key={skill} className="px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium border border-blue-100">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3 text-emerald-700 font-semibold">
                  <Database size={20} /> Backend
                </div>
                <div className="flex flex-wrap gap-2">
                  {skills.backend.map((skill) => (
                    <span key={skill} className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-lg text-sm font-medium border border-emerald-100">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3 text-purple-700 font-semibold">
                  <Terminal size={20} /> Herramientas & Otros
                </div>
                <div className="flex flex-wrap gap-2">
                  {[...skills.tools, ...skills.other].map((skill) => (
                    <span key={skill} className="px-4 py-2 bg-purple-50 text-purple-700 rounded-lg text-sm font-medium border border-purple-100">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
