import React from 'react';
import { profileData } from '../data/profile';
import { Briefcase, GraduationCap, Calendar } from 'lucide-react';

const Experience = () => {
  const { experience, education } = profileData;

  return (
    <section id="experience" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        
        {/* Work Experience */}
        <div className="mb-20">
          <div className="flex flex-col items-center text-center mb-12">
            <span className="text-blue-600 font-semibold tracking-wider uppercase text-sm">Trayectoria</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 text-slate-800">Experiencia Laboral</h2>
            <div className="w-16 h-1 bg-blue-600 mt-4 rounded-full"></div>
          </div>

          <div className="max-w-4xl mx-auto space-y-8">
            {experience.map((job, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md border border-slate-100 hover:shadow-lg transition-shadow">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="flex gap-4">
                    <div className="mt-1 p-2 bg-blue-100 text-blue-600 rounded-lg h-fit">
                      <Briefcase size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-800">{job.title}</h3>
                      {job.company && <p className="text-blue-600 font-medium">{job.company}</p>}
                    </div>
                  </div>
                  {job.period && (
                    <div className="flex items-center gap-2 text-slate-500 text-sm font-medium whitespace-nowrap">
                      <Calendar size={16} />
                      {job.period}
                    </div>
                  )}
                </div>
                <p className="mt-4 text-slate-600 pl-[60px] md:pl-[68px]">
                  {job.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div>
          <div className="flex flex-col items-center text-center mb-12">
            <span className="text-emerald-600 font-semibold tracking-wider uppercase text-sm">Formación</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 text-slate-800">Educación</h2>
            <div className="w-16 h-1 bg-emerald-600 mt-4 rounded-full"></div>
          </div>

          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
            {education.map((edu, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md border border-slate-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <GraduationCap size={80} />
                </div>
                <h3 className="text-lg font-bold text-slate-800 mb-1">{edu.degree}</h3>
                <p className="text-emerald-600 font-medium mb-2">{edu.institution}</p>
                <div className="flex items-center gap-2 text-slate-500 text-sm">
                  <Calendar size={14} />
                  <span>{edu.period}</span>
                  {edu.status && (
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      edu.status.includes('curso') ? 'bg-amber-100 text-amber-700' : 
                      edu.status.includes('Finalizado') ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {edu.status}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Experience;
