import React, { useState, useEffect } from 'react';
import { Terminal, FileText, Menu, X, Code2 } from 'lucide-react';
import { profileData } from '../data/portfolioData';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  onResumeClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  onResumeClick,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'about', label: 'ABOUT' },
    { id: 'skills', label: 'SKILLS' },
    { id: 'projects', label: 'PROJECTS' },
    { id: 'experience', label: 'EXPERIENCE' },
    { id: 'contact', label: 'CONTACT' },
  ];

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0b0f14]/90 backdrop-blur-md border-b border-slate-800/80 shadow-lg shadow-black/40 py-3.5'
          : 'bg-[#0b0f14]/40 backdrop-blur-sm border-b border-slate-900/50 py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex items-center justify-between">
        {/* Brand Logo matching screenshot */}
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('about');
          }}
          id="brand-logo-link"
          className="flex items-center gap-3.5 group cursor-pointer focus:outline-none"
        >
          <div
            id="brand-logo-badge"
            className="w-10 h-10 rounded-lg bg-[#111827] border border-cyan-500/30 flex items-center justify-center text-cyan-400 group-hover:border-cyan-400 group-hover:shadow-[0_0_15px_rgba(56,189,248,0.35)] transition-all duration-300"
          >
            <div className="relative flex items-center justify-center">
              <Code2 className="w-5 h-5 text-cyan-400 transform group-hover:scale-110 transition-transform duration-200" />
            </div>
          </div>
          <span
            id="brand-name-text"
            className="text-lg font-bold tracking-wider text-white uppercase font-heading group-hover:text-cyan-300 transition-colors"
          >
            SOFTWARE DEVELOPER
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav id="desktop-navigation" className="hidden md:flex items-center gap-8 lg:gap-10">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                id={`nav-link-${link.id}`}
                onClick={() => handleLinkClick(link.id)}
                className={`text-xs font-semibold tracking-widest uppercase transition-all duration-200 py-1 relative ${
                  isActive
                    ? 'text-cyan-400'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-cyan-400 rounded-full shadow-[0_0_8px_#38bdf8]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Action Group: Resume Button & Avatar */}
        <div id="navbar-actions" className="hidden md:flex items-center gap-4">
          <button
            id="resume-modal-button"
            onClick={onResumeClick}
            className="px-5 py-2 rounded-full bg-[#38bdf8] hover:bg-[#0ea5e9] text-[#08121e] font-bold text-xs tracking-wider uppercase transition-all duration-200 shadow-[0_0_20px_rgba(56,189,248,0.25)] hover:shadow-[0_0_25px_rgba(56,189,248,0.45)] transform hover:-translate-y-0.5 cursor-pointer flex items-center gap-1.5"
          >
            <FileText className="w-3.5 h-3.5" />
            RESUME
          </button>

          {/* Profile Avatar Pill matching screenshot */}
          <div
            id="header-profile-avatar"
            className="w-9 h-9 rounded-full ring-2 ring-slate-700/60 p-0.5 overflow-hidden hover:ring-cyan-400 transition-all cursor-pointer bg-slate-800"
            onClick={() => handleLinkClick('about')}
            title="Lohinth Profile"
          >
            <img
              src={profileData.avatarUrl}
              alt={profileData.name}
              className="w-full h-full object-cover rounded-full"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex md:hidden items-center gap-3">
          <button
            id="mobile-resume-button"
            onClick={onResumeClick}
            className="px-3.5 py-1.5 rounded-full bg-[#38bdf8] text-[#08121e] font-bold text-xs tracking-wider uppercase"
          >
            RESUME
          </button>
          <button
            id="mobile-menu-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-slate-800/80 text-slate-300 hover:text-white border border-slate-700/60"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="md:hidden bg-[#0b0f14]/98 border-b border-slate-800 px-6 py-6 space-y-4 animate-in slide-in-from-top-2 duration-200 backdrop-blur-xl"
        >
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  id={`mobile-nav-link-${link.id}`}
                  onClick={() => handleLinkClick(link.id)}
                  className={`text-left text-sm font-semibold tracking-wider uppercase py-2 px-3 rounded-lg transition-colors flex items-center justify-between ${
                    isActive
                      ? 'bg-cyan-500/10 text-cyan-400 border-l-2 border-cyan-400'
                      : 'text-slate-300 hover:bg-slate-800/50 hover:text-white'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#38bdf8]" />}
                </button>
              );
            })}
          </div>

          <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src={profileData.avatarUrl}
                alt={profileData.name}
                className="w-8 h-8 rounded-full ring-1 ring-cyan-400"
                referrerPolicy="no-referrer"
              />
              <span className="text-xs text-slate-300 font-medium">{profileData.email}</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
