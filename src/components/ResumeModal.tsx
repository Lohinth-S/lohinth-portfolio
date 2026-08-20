import React from 'react';
import { X, Printer, Mail, MapPin, Phone, GraduationCap, Briefcase, Award, CheckCircle, FolderGit2, FileText } from 'lucide-react';
import { profileData, experienceData, educationData, skillsData, projectsData, certificationsData } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      id="resume-viewer-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto"
    >
      <div className="relative w-full max-w-4xl bg-[#0d131c] border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden my-6 flex flex-col max-h-[92vh]">
        
        {/* Modal Top Bar */}
        <div className="p-4 bg-[#090d12] border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-wider">
              OFFICIAL RESUME • LOHINTH S
            </span>
            <span className="text-xs text-slate-500 font-mono hidden sm:inline">• B.Tech IT</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-mono text-slate-200 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Print or Save as PDF"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Resume Content Body */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-8 bg-[#0b0f14] text-slate-200 print:bg-white print:text-black">
          
          {/* Header matching resume */}
          <div className="border-b border-slate-800 pb-6 text-center sm:text-left">
            <h2 className="text-3xl font-extrabold text-white tracking-wide font-heading uppercase">{profileData.name}</h2>
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs font-mono text-slate-400 mt-2">
              <a href={profileData.socials.phone} className="flex items-center gap-1 text-cyan-400 hover:underline">
                <Phone className="w-3.5 h-3.5" /> {profileData.phone}
              </a>
              <a href={profileData.socials.email} className="flex items-center gap-1 text-slate-300 hover:underline">
                <Mail className="w-3.5 h-3.5" /> {profileData.email}
              </a>
              <a href={profileData.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">
                LinkedIn Profile
              </a>
              <a href={profileData.socials.github} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:underline">
                GitHub
              </a>
            </div>
          </div>

          {/* Career Objective */}
          <div>
            <h3 className="text-xs font-bold text-cyan-400 uppercase font-mono tracking-wider mb-2 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5" /> Career Objective
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed p-3.5 rounded-xl bg-slate-900/40 border border-slate-800/60">
              {profileData.subheadline}
            </p>
          </div>

          {/* Education */}
          <div>
            <h3 className="text-xs font-bold text-cyan-400 uppercase font-mono tracking-wider flex items-center gap-1.5 mb-3">
              <GraduationCap className="w-4 h-4" /> Education
            </h3>
            <div className="space-y-3">
              {educationData.map((edu, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-slate-900/50 border border-slate-800/80">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1">
                    <div>
                      <h4 className="text-sm font-bold text-white">{edu.degree}</h4>
                      <p className="text-xs text-slate-400">{edu.institution}</p>
                    </div>
                    <span className="text-xs font-mono text-cyan-400 whitespace-nowrap">{edu.period}</span>
                  </div>
                  <div className="mt-1.5 text-xs font-mono text-emerald-400 font-semibold">{edu.score}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div>
            <h3 className="text-xs font-bold text-cyan-400 uppercase font-mono tracking-wider flex items-center gap-1.5 mb-3">
              <Award className="w-4 h-4" /> Skills
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="p-3 rounded-lg bg-slate-900/40 border border-slate-800/60 text-xs">
                <span className="text-cyan-400 font-bold font-mono">Programming Languages: </span>
                <span className="text-slate-200">Java, Python</span>
              </div>
              <div className="p-3 rounded-lg bg-slate-900/40 border border-slate-800/60 text-xs">
                <span className="text-cyan-400 font-bold font-mono">Web Development: </span>
                <span className="text-slate-200">HTML, CSS, JavaScript</span>
              </div>
              <div className="p-3 rounded-lg bg-slate-900/40 border border-slate-800/60 text-xs">
                <span className="text-cyan-400 font-bold font-mono">Database Management: </span>
                <span className="text-slate-200">SQL</span>
              </div>
              <div className="p-3 rounded-lg bg-slate-900/40 border border-slate-800/60 text-xs">
                <span className="text-cyan-400 font-bold font-mono">Tools & Technologies: </span>
                <span className="text-slate-200">Git, GitHub</span>
              </div>
              <div className="p-3 rounded-lg bg-slate-900/40 border border-slate-800/60 text-xs sm:col-span-2">
                <span className="text-cyan-400 font-bold font-mono">Soft Skills: </span>
                <span className="text-slate-200">Time Management, Team Collaboration, Adaptability</span>
              </div>
            </div>
          </div>

          {/* Projects */}
          <div>
            <h3 className="text-xs font-bold text-cyan-400 uppercase font-mono tracking-wider flex items-center gap-1.5 mb-3">
              <FolderGit2 className="w-4 h-4" /> Projects
            </h3>
            <div className="space-y-3">
              {projectsData.map((project) => (
                <div key={project.id} className="p-3.5 rounded-xl bg-slate-900/50 border border-slate-800/80 space-y-2">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1">
                    <div>
                      <h4 className="text-sm font-bold text-white">{project.title}</h4>
                      <p className="text-xs text-slate-400">{project.tagline}</p>
                    </div>
                    <span className="text-xs font-mono text-cyan-400">
                      Technologies: {project.tags.slice(0, 3).join(', ')}
                    </span>
                  </div>
                  <ul className="space-y-1 text-xs text-slate-300">
                    {project.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-cyan-400">•</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Internships */}
          <div>
            <h3 className="text-xs font-bold text-cyan-400 uppercase font-mono tracking-wider flex items-center gap-1.5 mb-3">
              <Briefcase className="w-4 h-4" /> Internships
            </h3>
            <div className="space-y-3">
              {experienceData.map((exp) => (
                <div key={exp.id} className="p-3.5 rounded-xl bg-slate-900/50 border border-slate-800/80 space-y-2">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1">
                    <div>
                      <h4 className="text-sm font-bold text-white">{exp.role}</h4>
                      <p className="text-xs text-cyan-400">{exp.company}, {exp.location}</p>
                    </div>
                    <span className="text-xs font-mono text-slate-400">{exp.period}</span>
                  </div>
                  <ul className="space-y-1 text-xs text-slate-300">
                    {exp.description.map((d, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-cyan-400">•</span>
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h3 className="text-xs font-bold text-cyan-400 uppercase font-mono tracking-wider flex items-center gap-1.5 mb-3">
              <CheckCircle className="w-4 h-4" /> Certifications
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {certificationsData.map((cert, idx) => (
                <div key={idx} className="p-3 rounded-lg bg-slate-900/40 border border-slate-800/60">
                  <h4 className="text-xs font-bold text-white">{cert.title}</h4>
                  <p className="text-xs text-cyan-400 font-mono">{cert.issuer}</p>
                  <p className="text-[11px] text-slate-400 mt-1">{cert.description}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
