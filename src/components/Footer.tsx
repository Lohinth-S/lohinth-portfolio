import React from 'react';
import { ArrowUp } from 'lucide-react';

interface FooterProps {
  onBackToTop: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onBackToTop }) => {
  return (
    <footer
      id="main-footer"
      className="border-t border-slate-800/80 bg-[#080c10] py-8 text-xs text-slate-400 font-mono"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Copyright notice matching screenshot */}
        <div id="footer-copyright" className="tracking-widest uppercase font-semibold text-slate-400 text-center sm:text-left">
          © 2024 LOHINTH S • DEVELOPER PORTFOLIO. ALL RIGHTS RESERVED.
        </div>

        {/* Back to top button matching screenshot */}
        <button
          id="footer-back-to-top-btn"
          onClick={onBackToTop}
          className="flex items-center gap-2 font-bold tracking-widest text-slate-300 hover:text-cyan-400 uppercase transition-colors cursor-pointer group"
          aria-label="Back to Top"
        >
          <ArrowUp className="w-4 h-4 transform group-hover:-translate-y-0.5 transition-transform text-cyan-400" />
          <span>BACK TO TOP</span>
        </button>
      </div>
    </footer>
  );
};
