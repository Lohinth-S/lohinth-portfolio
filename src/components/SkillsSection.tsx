import React, { useState, useMemo } from 'react';
import { Search, CheckCircle2, Layers, Cpu, Database, Cloud, Code, Sparkles } from 'lucide-react';
import { skillsData } from '../data/PortfolioData';

export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', ...skillsData.map((c) => c.title)];

  const filteredSkills = useMemo(() => {
    return skillsData.map((cat) => {
      if (selectedCategory !== 'All' && cat.title !== selectedCategory) {
        return { ...cat, skills: [] };
      }
      const matchingSkills = cat.skills.filter(
        (s) =>
          s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          s.tag.toLowerCase().includes(searchQuery.toLowerCase())
      );
      return {
        ...cat,
        skills: matchingSkills,
      };
    }).filter((cat) => cat.skills.length > 0);
  }, [selectedCategory, searchQuery]);

  return (
    <section id="skills" className="py-24 border-t border-slate-800/60 relative bg-[#090d12]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-6 h-[2px] bg-cyan-400" />
              <span className="text-xs font-semibold tracking-[0.2em] text-cyan-400 uppercase font-mono">
                TECHNICAL ARSENAL
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white font-heading">
              Skills & Tech Stack
            </h2>
            <p className="text-slate-400 text-sm sm:text-base max-w-xl mt-2">
              Proficiency across programming languages, client-side web development, database management, and version control.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search skill (e.g. Go, React, Redis)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#111827] border border-slate-700/80 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all font-mono"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-500 hover:text-slate-300"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                selectedCategory === category
                  ? 'bg-cyan-500 text-slate-950 shadow-[0_0_15px_rgba(56,189,248,0.35)]'
                  : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800 border border-slate-800'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Skills Display Grid */}
        <div className="space-y-10">
          {filteredSkills.length === 0 ? (
            <div className="p-12 text-center border border-slate-800 rounded-2xl bg-slate-900/40">
              <p className="text-slate-400 text-sm font-mono">No skills found matching "{searchQuery}".</p>
              <button
                onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
                className="mt-3 text-xs text-cyan-400 hover:underline font-mono"
              >
                Reset filters
              </button>
            </div>
          ) : (
            filteredSkills.map((categoryGroup, idx) => (
              <div
                key={idx}
                className="p-8 rounded-2xl bg-[#0f172a]/40 border border-slate-800/80 shadow-md"
              >
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-white font-heading flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-cyan-400" />
                      {categoryGroup.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1">
                      {categoryGroup.description}
                    </p>
                  </div>
                  <span className="text-[11px] font-mono text-slate-500 hidden sm:inline">
                    {categoryGroup.skills.length} competencies
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {categoryGroup.skills.map((skill, sIdx) => (
                    <div
                      key={sIdx}
                      className="p-4 rounded-xl bg-[#111827]/80 border border-slate-800 hover:border-cyan-500/40 transition-all duration-200 group hover:shadow-[0_0_20px_rgba(56,189,248,0.1)]"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-slate-100 group-hover:text-cyan-300 transition-colors">
                            {skill.name}
                          </span>
                        </div>
                        <span className="text-[11px] font-mono text-slate-400">
                          {skill.experience}
                        </span>
                      </div>

                      {/* Progress Bar */}
                      <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden mb-2">
                        <div
                          className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full transition-all duration-1000"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>

                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-slate-500 font-mono">{skill.tag}</span>
                        <span className="text-cyan-400/80 font-mono font-medium">{skill.level}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </section>
  );
};
