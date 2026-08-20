import React, { useState } from 'react';
import { ArrowRight, Github, Linkedin, Globe, Mail, Phone, Copy, Check, Terminal as TerminalIcon, Sparkles } from 'lucide-react';
import { profileData } from '../data/portfolioData';

interface HeroSectionProps {
  onViewProjects: () => void;
  onContactMe: () => void;
  onOpenTerminal?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onViewProjects,
  onContactMe,
  onOpenTerminal,
}) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [codeHovered, setCodeHovered] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(profileData.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section
      id="about"
      className="relative min-h-[92vh] pt-32 pb-20 md:pt-40 md:pb-28 flex flex-col justify-center overflow-hidden bg-grid-pattern"
    >
      {/* Ambient background glow orbs */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Headline, Bio, Buttons, and Socials */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            
            {/* Eyebrow */}
            <div id="hero-eyebrow" className="flex items-center gap-3 mb-6">
              <span className="w-8 h-[2px] bg-cyan-400 inline-block" />
              <span className="text-xs sm:text-sm font-semibold tracking-[0.25em] text-cyan-400 uppercase font-mono">
                HELLO, WORLD. I AM {profileData.name}
              </span>
            </div>

            {/* Giant Display Headline */}
            <h1
              id="hero-main-heading"
              className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.08] mb-8 font-heading"
            >
              Building <br />
              <span className="text-[#38bdf8] drop-shadow-[0_0_35px_rgba(56,189,248,0.25)]">
                Scalable Systems
              </span> <br />
              & Digital Solutions.
            </h1>

            {/* Left Accent Border Description */}
            <div className="relative mb-10 pl-6 border-l-2 border-slate-700/80">
              <p
                id="hero-subheadline"
                className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed max-w-2xl"
              >
                {profileData.subheadline}
              </p>
            </div>

            {/* CTA Buttons */}
            <div id="hero-cta-buttons" className="flex flex-wrap items-center gap-4 mb-12">
              <button
                id="hero-view-projects-btn"
                onClick={onViewProjects}
                className="px-7 py-4 rounded-xl bg-[#38bdf8] hover:bg-[#0ea5e9] text-[#08121e] font-bold text-sm tracking-wider uppercase transition-all duration-200 shadow-[0_0_25px_rgba(56,189,248,0.3)] hover:shadow-[0_0_35px_rgba(56,189,248,0.5)] transform hover:-translate-y-0.5 flex items-center gap-2.5 cursor-pointer group"
              >
                <span>VIEW PROJECTS</span>
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                id="hero-contact-me-btn"
                onClick={onContactMe}
                className="px-7 py-4 rounded-xl bg-[#111827]/80 hover:bg-[#1f2937] text-slate-200 hover:text-white font-semibold text-sm tracking-wider uppercase border border-slate-700/80 hover:border-slate-500 transition-all duration-200 transform hover:-translate-y-0.5 cursor-pointer flex items-center gap-2"
              >
                <span>CONTACT ME</span>
              </button>

              {onOpenTerminal && (
                <button
                  id="hero-open-terminal-btn"
                  onClick={onOpenTerminal}
                  className="px-4 py-4 rounded-xl bg-slate-900/60 hover:bg-slate-800 text-cyan-400 font-mono text-xs border border-slate-800 hover:border-cyan-500/40 transition-all flex items-center gap-2 cursor-pointer"
                  title="Open Interactive CLI Terminal"
                >
                  <TerminalIcon className="w-4 h-4" />
                  <span className="hidden sm:inline">CLI Mode</span>
                </button>
              )}
            </div>

            {/* Social Icons & Email Quick Copy below subtle separator */}
            <div className="pt-8 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-4">
              <div id="hero-social-links" className="flex items-center gap-5">
                <a
                  href={profileData.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="hero-social-github"
                  className="text-slate-400 hover:text-cyan-400 transition-colors p-1 hover:scale-110 duration-200"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-6 h-6" />
                </a>

                <a
                  href={profileData.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  id="hero-social-linkedin"
                  className="text-slate-400 hover:text-cyan-400 transition-colors p-1 hover:scale-110 duration-200"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-6 h-6" />
                </a>

                <a
                  href={`mailto:${profileData.email}`}
                  id="hero-social-email"
                  className="text-slate-400 hover:text-cyan-400 transition-colors p-1 hover:scale-110 duration-200"
                  aria-label="Send Direct Email"
                >
                  <Mail className="w-6 h-6" />
                </a>

                <a
                  href={`tel:${profileData.phone}`}
                  id="hero-social-phone"
                  className="text-slate-400 hover:text-cyan-400 transition-colors p-1 hover:scale-110 duration-200 flex items-center gap-1.5 text-xs font-mono"
                  aria-label="Call Direct Phone"
                >
                  <Phone className="w-5 h-5" />
                  <span className="hidden sm:inline">{profileData.phone}</span>
                </a>
              </div>

              {/* Status pill */}
              <div className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-emerald-950/40 border border-emerald-500/30 text-emerald-400 text-xs font-medium">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Open for Opportunities</span>
              </div>
            </div>

          </div>

          {/* Right Column: Profile Frame & Floating Code Card */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            
            {/* Floating Code Snippet Card positioned at the left bottom of picture */}
            <div
              id="hero-floating-code-card"
              onMouseEnter={() => setCodeHovered(true)}
              onMouseLeave={() => setCodeHovered(false)}
              className={`absolute -left-4 sm:-left-8 md:-left-10 bottom-2 sm:bottom-4 md:bottom-6 z-20 transition-all duration-300 transform ${
                codeHovered
                  ? '-rotate-1 scale-105 shadow-[0_20px_50px_rgba(56,189,248,0.25)]'
                  : '-rotate-3 hover:-rotate-1 shadow-2xl'
              }`}
            >
              <div className="bg-[#0f172a]/95 backdrop-blur-xl border border-slate-700/80 rounded-xl p-4 sm:p-5 shadow-black/80 font-mono text-xs sm:text-sm text-slate-200 max-w-[280px] sm:max-w-[320px]">
                
                {/* macOS style dots */}
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
                  <span className="ml-auto text-[10px] text-slate-500 font-sans font-medium">lohinth.s</span>
                </div>

                {/* Code Body */}
                <pre className="text-slate-300 leading-relaxed overflow-x-auto text-[11px] sm:text-xs">
                  <code>
                    <span className="text-purple-400">const</span>{' '}
                    <span className="text-cyan-300">dev</span> = &#123;{'\n'}
                    {'  '}name:{' '}
                    <span className="text-emerald-300">"{profileData.name}"</span>,{'\n'}
                    {'  '}skills:{' '}
                    <span className="text-sky-300">["Java", "Python", "SQL"]</span>,{'\n'}
                    {'  '}web:{' '}
                    <span className="text-amber-300">["HTML", "CSS", "JS"]</span>,{'\n'}
                    {'  '}focus:{' '}
                    <span className="text-emerald-300">"Software Development"</span>
                    {'\n'}&#125;;
                  </code>
                </pre>

                {/* Subtle Interactive Chip */}
                <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex items-center justify-between text-[10px] text-slate-400">
                  <span className="flex items-center gap-1 text-cyan-400">
                    <Sparkles className="w-3 h-3" /> Ready to Build
                  </span>
                  <button
                    onClick={handleCopyEmail}
                    className="hover:text-white transition-colors flex items-center gap-1 cursor-pointer"
                    title="Copy developer email"
                  >
                    {copiedEmail ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedEmail ? 'Copied!' : 'Copy contact'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Main Portrait Frame */}
            <div
              id="hero-portrait-frame"
              className="relative w-full max-w-[380px] sm:max-w-[420px] aspect-[4/4.8] rounded-3xl overflow-hidden bg-gradient-to-b from-slate-800/60 via-slate-900/80 to-[#0b0f14] p-1.5 border border-slate-800/80 shadow-[0_0_60px_rgba(0,0,0,0.8)] group"
            >
              {/* Inner glowing edge */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-cyan-500/20 via-transparent to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              
              <div className="w-full h-full rounded-[22px] overflow-hidden relative bg-[#0d131a]">
                <img
                  id="hero-developer-image"
                  src={profileData.avatarUrl}
                  alt={profileData.name}
                  className="w-full h-full object-cover object-center transform group-hover:scale-102 transition-transform duration-700 filter contrast-[1.05]"
                  referrerPolicy="no-referrer"
                />
                
                {/* Subtle dark vignette overlay at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f14]/80 via-transparent to-transparent pointer-events-none" />
                
                {/* Tech Badge Overlay */}
                <div className="absolute bottom-4 right-4 bg-[#0b0f14]/90 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-cyan-500/30 text-[11px] font-mono text-cyan-300 flex items-center gap-1.5 shadow-lg">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  <span>B.Tech IT</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
