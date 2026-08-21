import React, { useState, useMemo } from 'react';
import { ExternalLink, Github, ArrowUpRight, Server, Layers, Cpu, CheckCircle, Sparkles } from 'lucide-react';
import { projectsData } from '../data/PortfolioData';
import { Project } from '../types';

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onSelectProject }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Web Development'];

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return projectsData;
    return projectsData.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="projects" className="py-24 border-t border-slate-800/60 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-6 h-[2px] bg-cyan-400" />
              <span className="text-xs font-semibold tracking-[0.2em] text-cyan-400 uppercase font-mono">
                ENGINEERING PORTFOLIO
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white font-heading">
              Featured Project
            </h2>
            <p className="text-slate-400 text-sm sm:text-base max-w-xl mt-2">
              Railway station navigation platform engineered with responsive web technologies and interactive client logic.
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  selectedCategory === category
                    ? 'bg-cyan-500 text-slate-950 font-bold shadow-[0_0_15px_rgba(56,189,248,0.3)]'
                    : 'bg-slate-900/80 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="max-w-4xl mx-auto">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="rounded-2xl bg-[#0f172a]/70 border border-slate-800/90 overflow-hidden flex flex-col hover:border-cyan-500/40 transition-all duration-300 group shadow-xl hover:shadow-[0_10px_35px_rgba(0,0,0,0.6)]"
            >
              {/* Project Image & Overlay */}
              <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-slate-950">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 filter brightness-90 contrast-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-[#0f172a]/40 to-transparent" />
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-[#0b0f14]/80 backdrop-blur-md border border-cyan-500/30 text-cyan-300 text-xs font-mono font-medium">
                    {project.category}
                  </span>
                </div>

                {/* Metrics Highlight Pills */}
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
                  {project.metrics.map((metric, mIdx) => (
                    <div
                      key={mIdx}
                      className="px-2.5 py-1 rounded-lg bg-black/75 backdrop-blur-sm border border-slate-700/60 text-[11px] font-mono text-slate-200"
                    >
                      <span className="text-slate-400">{metric.label}: </span>
                      <span className="text-cyan-400 font-semibold">{metric.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Project Info Body */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <h3 className="text-xl sm:text-2xl font-bold text-white font-heading group-hover:text-cyan-300 transition-colors">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-xs text-cyan-400 font-mono mb-3 font-medium">
                    {project.tagline}
                  </p>

                  <p className="text-sm text-slate-300 leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Architecture & Highlights snippet */}
                  <div className="mb-6 p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80 text-xs text-slate-400 font-mono">
                    <div className="flex items-center gap-1.5 text-cyan-400 font-semibold mb-1">
                      <Server className="w-3.5 h-3.5" /> Architecture Core:
                    </div>
                    <p className="text-slate-300 line-clamp-1">{project.architecture}</p>
                  </div>

                  {/* Tech Stack Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 text-xs font-mono"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                  <button
                    onClick={() => onSelectProject(project)}
                    className="text-xs font-bold text-cyan-400 hover:text-cyan-300 flex items-center gap-1.5 uppercase tracking-wider font-mono cursor-pointer"
                  >
                    <span>Inspect Blueprint</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>

                  <div className="flex items-center gap-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors"
                      title="View Source Code"
                    >
                      <Github className="w-4 h-4" />
                    </a>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 transition-colors"
                        title="Live Demo"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
