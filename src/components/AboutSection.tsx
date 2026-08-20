import React from 'react';
import { Cpu, Server, Layout, ShieldCheck, Award, GraduationCap, Sparkles, CheckCircle2, Code2, Database } from 'lucide-react';
import { statsData, profileData, educationData, certificationsData } from '../data/portfolioData';

interface AboutSectionProps {
  onContactMe: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onContactMe }) => {
  const pillars = [
    {
      icon: <Code2 className="w-6 h-6 text-cyan-400" />,
      title: 'Core Programming & Logic',
      description:
        'Writing clean, structured code in Java and Python with strong fundamentals in Object-Oriented Programming (OOP), algorithmic reasoning, and problem solving.',
    },
    {
      icon: <Layout className="w-6 h-6 text-cyan-400" />,
      title: 'Web & Full-Stack Development',
      description:
        'Building responsive, user-friendly web platforms using HTML, CSS, JavaScript, and MERN stack concepts (React, Node.js, Express, MongoDB).',
    },
    {
      icon: <Database className="w-6 h-6 text-cyan-400" />,
      title: 'Database Management & SQL',
      description:
        'Designing relational schemas, crafting optimized SQL queries, and ensuring data integrity for scalable software systems and web applications.',
    },
    {
      icon: <Cpu className="w-6 h-6 text-cyan-400" />,
      title: 'AI/ML & Continuous Learning',
      description:
        'Applying machine learning fundamentals through MATLAB Onramp and industry internship training at Inetz Technologies to solve real-world technical problems.',
    },
  ];

  return (
    <section id="about-details" className="py-24 border-t border-slate-800/60 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="flex items-center gap-3 mb-3">
            <span className="w-6 h-[2px] bg-cyan-400" />
            <span className="text-xs font-semibold tracking-[0.2em] text-cyan-400 uppercase font-mono">
              CAREER PROFILE & OBJECTIVE
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white font-heading">
            Software Development & Engineering Focus
          </h2>
          <p className="text-slate-300 text-base max-w-3xl mt-3 leading-relaxed">
            {profileData.subheadline}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-16">
          {statsData.map((stat, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-[#0f172a]/70 border border-slate-800/80 hover:border-cyan-500/40 transition-all duration-300 group shadow-lg"
            >
              <div className="text-2xl sm:text-3xl font-extrabold text-white group-hover:text-cyan-400 transition-colors font-heading mb-1">
                {stat.value}
              </div>
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1">
                {stat.label}
              </div>
              <div className="text-[11px] text-slate-500 font-mono">
                {stat.suffix}
              </div>
            </div>
          ))}
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {pillars.map((pillar, idx) => (
            <div
              key={idx}
              className="p-8 rounded-2xl bg-[#0d131c]/80 border border-slate-800/90 hover:border-cyan-500/30 transition-all duration-300 relative overflow-hidden group"
            >
              <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center mb-6 group-hover:border-cyan-400/50 group-hover:bg-cyan-950/30 transition-colors">
                {pillar.icon}
              </div>
              <h3 className="text-lg font-bold text-white mb-2 font-heading group-hover:text-cyan-300 transition-colors">
                {pillar.title}
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        {/* Academic Journey & Certifications Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          {/* Education list */}
          <div className="lg:col-span-2 p-8 rounded-2xl bg-gradient-to-r from-slate-900/90 via-[#0b1320]/90 to-slate-900/90 border border-slate-800/90 space-y-6">
            <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono tracking-wider uppercase">
              <GraduationCap className="w-4 h-4" />
              <span>Academic Background</span>
            </div>

            <div className="space-y-4">
              {educationData.map((edu, idx) => (
                <div key={idx} className="border-l-2 border-cyan-500/40 pl-4 py-1 space-y-1">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <h4 className="text-base font-bold text-white">{edu.degree}</h4>
                    <span className="text-xs font-mono text-cyan-400">{edu.period}</span>
                  </div>
                  <p className="text-xs text-slate-300">{edu.institution}</p>
                  <p className="text-xs font-mono text-emerald-400 font-medium">{edu.score}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications Card */}
          <div className="p-8 rounded-2xl bg-slate-900/80 border border-slate-800/90 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono tracking-wider uppercase">
                <Award className="w-4 h-4" />
                <span>Certifications</span>
              </div>

              <div className="space-y-4">
                {certificationsData.map((cert, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-1">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <h4 className="text-xs font-bold text-white">{cert.title}</h4>
                    </div>
                    <p className="text-xs text-cyan-400 font-mono pl-6">{cert.issuer}</p>
                    <p className="text-[11px] text-slate-400 pl-6 leading-relaxed">{cert.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={onContactMe}
              className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-medium text-xs tracking-wider uppercase border border-slate-700 hover:border-cyan-500/50 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-cyan-400" />
              <span>Connect with Lohinth</span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
