import React from 'react';
import { Briefcase, Calendar, MapPin, CheckCircle, GraduationCap, Award, CheckCircle2, ChevronRight } from 'lucide-react';
import { experienceData, educationData, certificationsData } from '../data/PortfolioData';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-24 border-t border-slate-800/60 relative bg-[#090d12]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="flex items-center gap-3 mb-3">
            <span className="w-6 h-[2px] bg-cyan-400" />
            <span className="text-xs font-semibold tracking-[0.2em] text-cyan-400 uppercase font-mono">
              JOURNEY & TRACK RECORD
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white font-heading">
            Internships & Education
          </h2>
          <p className="text-slate-400 text-sm sm:text-base max-w-xl mt-2">
            Industry internship training in AI/ML & MERN stack development, and verified academic credentials.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Internships Timeline */}
          <div className="lg:col-span-7 space-y-8">
            <div className="flex items-center gap-2 text-white font-bold text-lg font-heading mb-6">
              <Briefcase className="w-5 h-5 text-cyan-400" />
              <span>Industry Internships</span>
            </div>

            <div className="relative pl-6 sm:pl-8 border-l-2 border-slate-800 space-y-10">
              {experienceData.map((item) => (
                <div key={item.id} className="relative group">
                  {/* Timeline Dot */}
                  <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-[#0b0f14] border-2 border-cyan-400 group-hover:bg-cyan-400 transition-colors shadow-[0_0_10px_rgba(56,189,248,0.5)]" />

                  <div className="p-6 rounded-2xl bg-[#0f172a]/70 border border-slate-800/90 group-hover:border-cyan-500/30 transition-all duration-300 shadow-md">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <h3 className="text-lg font-bold text-white font-heading group-hover:text-cyan-300 transition-colors">
                        {item.role}
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                        {item.type}
                      </span>
                    </div>

                    <div className="text-sm font-semibold text-slate-300 mb-1">
                      {item.company}
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-500 mb-4">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {item.period}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        {item.location}
                      </span>
                    </div>

                    {/* Bullet Points */}
                    <ul className="space-y-2 mb-4 text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {item.description.map((desc, dIdx) => (
                        <li key={dIdx} className="flex items-start gap-2">
                          <span className="text-cyan-400 mt-1">▸</span>
                          <span>{desc}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-800/80">
                      {item.technologies.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="px-2 py-0.5 rounded bg-slate-900 text-[11px] font-mono text-slate-400 border border-slate-800"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Education & Certifications */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Education Box */}
            <div>
              <div className="flex items-center gap-2 text-white font-bold text-lg font-heading mb-6">
                <GraduationCap className="w-5 h-5 text-cyan-400" />
                <span>Education Timeline</span>
              </div>

              <div className="space-y-4">
                {educationData.map((edu, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl bg-[#0f172a]/70 border border-slate-800/90 hover:border-cyan-500/30 transition-all"
                  >
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <h3 className="text-sm sm:text-base font-bold text-white font-heading">
                          {edu.degree}
                        </h3>
                        <p className="text-xs text-slate-300 font-medium mt-0.5">
                          {edu.institution}
                        </p>
                      </div>
                      <span className="text-xs font-mono text-cyan-400 font-semibold whitespace-nowrap">
                        {edu.period}
                      </span>
                    </div>
                    
                    <div className="mt-2.5 inline-block px-2.5 py-0.5 rounded-md bg-cyan-950/40 border border-cyan-500/30 text-cyan-300 text-xs font-mono font-semibold">
                      {edu.score}
                    </div>

                    {edu.details && (
                      <div className="mt-2 space-y-1 text-xs text-slate-400 leading-relaxed">
                        {edu.details.map((detail, dIdx) => (
                          <p key={dIdx} className="flex items-start gap-1.5">
                            <span className="text-cyan-400">•</span>
                            <span>{detail}</span>
                          </p>
                        ))}
                      </div>
                    )}

                    {edu.courses && (
                      <div className="pt-3 mt-3 border-t border-slate-800/80">
                        <div className="flex flex-wrap gap-1.5">
                          {edu.courses.map((course, cIdx) => (
                            <span
                              key={cIdx}
                              className="px-2 py-0.5 rounded bg-slate-900 text-[10px] font-mono text-slate-400 border border-slate-800"
                            >
                              {course}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications Section */}
            <div>
              <div className="flex items-center gap-2 text-white font-bold text-lg font-heading mb-6">
                <Award className="w-5 h-5 text-cyan-400" />
                <span>Verified Certifications</span>
              </div>

              <div className="p-6 rounded-2xl bg-[#0f172a]/70 border border-slate-800/90 space-y-4">
                {certificationsData.map((cert, idx) => (
                  <div key={idx} className={`pb-3 ${idx !== certificationsData.length - 1 ? 'border-b border-slate-800' : ''}`}>
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-sm font-bold text-white">{cert.title}</h4>
                        <p className="text-xs text-cyan-400 font-mono mt-0.5">{cert.issuer}</p>
                        <p className="text-xs text-slate-400 mt-1 leading-relaxed">{cert.description}</p>
                      </div>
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
};
