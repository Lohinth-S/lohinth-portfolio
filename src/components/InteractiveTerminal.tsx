import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, X, Maximize2, Minimize2, CornerDownLeft, Sparkles } from 'lucide-react';
import { profileData, skillsData, projectsData, statsData, educationData, certificationsData } from '../data/portfolioData';

interface InteractiveTerminalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const InteractiveTerminal: React.FC<InteractiveTerminalProps> = ({ isOpen, onClose }) => {
  const [history, setHistory] = useState<{ command: string; output: React.ReactNode }[]>([
    {
      command: 'init',
      output: (
        <div className="space-y-1 text-slate-300">
          <p className="text-cyan-400 font-bold">LOHINTH S — Portfolio CLI Shell v2.4.0</p>
          <p>Type <span className="text-cyan-300 font-semibold">'help'</span> to inspect available developer commands.</p>
        </div>
      ),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  if (!isOpen) return null;

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = inputValue.trim().toLowerCase();
    if (!cmd) return;

    let output: React.ReactNode = null;

    switch (cmd) {
      case 'help':
        output = (
          <div className="space-y-1 text-slate-300">
            <p className="text-cyan-400 font-semibold mb-1">Available System Commands:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-xs">
              <div><span className="text-emerald-400 font-mono">whoami</span> - Display developer profile</div>
              <div><span className="text-emerald-400 font-mono">skills</span> - List all technical skills</div>
              <div><span className="text-emerald-400 font-mono">projects</span> - View projects (RAIL 360, etc.)</div>
              <div><span className="text-emerald-400 font-mono">education</span> - View academic degrees & marks</div>
              <div><span className="text-emerald-400 font-mono">certifications</span> - View verified certifications</div>
              <div><span className="text-emerald-400 font-mono">contact</span> - Get direct email & phone</div>
              <div><span className="text-emerald-400 font-mono">cat dev.ts</span> - Read core developer object</div>
              <div><span className="text-emerald-400 font-mono">hire</span> - Check current availability</div>
              <div><span className="text-emerald-400 font-mono">clear</span> - Clear terminal window</div>
            </div>
          </div>
        );
        break;

      case 'whoami':
        output = (
          <div className="space-y-1 text-slate-300">
            <p className="text-cyan-400 font-bold">{profileData.name} — {profileData.title}</p>
            <p className="text-xs text-slate-300">{profileData.subheadline}</p>
            <p className="text-xs text-slate-400 mt-1">📍 {profileData.location} | 📞 {profileData.phone} | ✉️ {profileData.email}</p>
          </div>
        );
        break;

      case 'skills':
        output = (
          <div className="space-y-2">
            <p className="text-cyan-400 font-semibold">Core Technical Stack:</p>
            {skillsData.map((cat, idx) => (
              <div key={idx} className="text-xs">
                <span className="text-slate-400 font-semibold">{cat.title}: </span>
                <span className="text-slate-200">{cat.skills.map((s) => s.name).join(', ')}</span>
              </div>
            ))}
          </div>
        );
        break;

      case 'projects':
        output = (
          <div className="space-y-2">
            <p className="text-cyan-400 font-semibold">Engineering Projects:</p>
            {projectsData.map((p) => (
              <div key={p.id} className="text-xs border-l-2 border-cyan-500/40 pl-2">
                <p className="text-emerald-400 font-bold">{p.title} <span className="text-slate-500 font-normal">({p.category})</span></p>
                <p className="text-slate-300">{p.tagline}</p>
                <p className="text-slate-400 font-mono">Stack: {p.tags.join(' • ')}</p>
              </div>
            ))}
          </div>
        );
        break;

      case 'education':
        output = (
          <div className="space-y-2">
            <p className="text-cyan-400 font-semibold">Education Credentials:</p>
            {educationData.map((edu, idx) => (
              <div key={idx} className="text-xs border-l-2 border-slate-700 pl-2">
                <p className="text-white font-bold">{edu.degree} ({edu.period})</p>
                <p className="text-slate-400">{edu.institution}</p>
                <p className="text-emerald-400 font-mono">{edu.score}</p>
              </div>
            ))}
          </div>
        );
        break;

      case 'certifications':
        output = (
          <div className="space-y-2">
            <p className="text-cyan-400 font-semibold">Certifications:</p>
            {certificationsData.map((cert, idx) => (
              <div key={idx} className="text-xs">
                <p className="text-emerald-400 font-bold">• {cert.title} ({cert.issuer})</p>
                <p className="text-slate-400 pl-3">{cert.description}</p>
              </div>
            ))}
          </div>
        );
        break;

      case 'stats':
        output = (
          <div className="grid grid-cols-2 gap-2 text-xs">
            {statsData.map((s, i) => (
              <div key={i} className="p-2 rounded bg-slate-900 border border-slate-800">
                <div className="text-cyan-400 font-bold">{s.value}</div>
                <div className="text-slate-300">{s.label}</div>
              </div>
            ))}
          </div>
        );
        break;

      case 'contact':
        output = (
          <div className="text-xs space-y-1 text-slate-300">
            <p>Name: {profileData.name}</p>
            <p>Phone: <a href={`tel:${profileData.phone}`} className="text-cyan-400 underline">{profileData.phone}</a></p>
            <p>Email: <a href={`mailto:${profileData.email}`} className="text-cyan-400 underline">{profileData.email}</a></p>
            <p>LinkedIn: <a href={profileData.socials.linkedin} target="_blank" rel="noreferrer" className="text-cyan-400 underline">{profileData.socials.linkedin}</a></p>
            <p>GitHub: <a href={profileData.socials.github} target="_blank" rel="noreferrer" className="text-cyan-400 underline">{profileData.socials.github}</a></p>
          </div>
        );
        break;

      case 'cat dev.ts':
      case 'cat dev.s':
      case 'cat dev.json':
      case 'cat lohinth.s':
        output = (
          <pre className="text-xs text-slate-300 bg-slate-950 p-2 rounded border border-slate-800">
            <code>
{`const dev = {
  name: "${profileData.name}",
  role: "${profileData.title}",
  education: "B.Tech IT (2023-2027) - KSRIET",
  cgpa: "7.97",
  languages: ["Java", "Python", "SQL"],
  web: ["HTML", "CSS", "JavaScript"],
  internships: ["Inetz Technologies (AI/ML)", "Xplore IT Corp (MERN)"],
  certifications: ["AI & Claude Workshop (BE10X)", "MATLAB Onramp", "Wadhwani Foundation"],
  status: "Open for Opportunities"
};`}
            </code>
          </pre>
        );
        break;

      case 'hire':
        output = (
          <div className="text-xs p-2 rounded bg-emerald-950/40 border border-emerald-500/40 text-emerald-300">
            🟢 Status: {profileData.status}. Ready to contribute to software engineering teams, build clean features, and solve real-world problems!
          </div>
        );
        break;

      case 'clear':
        setHistory([]);
        setInputValue('');
        return;

      default:
        output = (
          <div className="text-xs text-rose-400">
            Command not recognized: "{cmd}". Type <span className="text-cyan-300 font-semibold">'help'</span> for available commands.
          </div>
        );
    }

    setHistory((prev) => [...prev, { command: inputValue, output }]);
    setInputValue('');
  };

  return (
    <div
      id="interactive-cli-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
    >
      <div
        className={`w-full bg-[#0b0f14] border border-cyan-500/40 rounded-2xl shadow-2xl flex flex-col overflow-hidden transition-all duration-300 ${
          isExpanded ? 'max-w-5xl h-[85vh]' : 'max-w-3xl h-[520px]'
        }`}
      >
        {/* Terminal Header Bar */}
        <div className="px-4 py-3 bg-[#0f172a] border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              <button onClick={onClose} className="w-3 h-3 rounded-full bg-rose-500 hover:opacity-80" />
              <button onClick={() => setIsExpanded(!isExpanded)} className="w-3 h-3 rounded-full bg-amber-500 hover:opacity-80" />
              <button onClick={() => setIsExpanded(!isExpanded)} className="w-3 h-3 rounded-full bg-emerald-500 hover:opacity-80" />
            </div>
            <span className="ml-3 text-xs font-mono text-slate-400 flex items-center gap-1.5">
              <TerminalIcon className="w-3.5 h-3.5 text-cyan-400" />
              lohinth@system: ~
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-1 text-slate-400 hover:text-white"
              title={isExpanded ? 'Minimize' : 'Maximize'}
            >
              {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
            <button onClick={onClose} className="p-1 text-slate-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Terminal Output Area */}
        <div className="flex-1 p-5 font-mono text-xs sm:text-sm overflow-y-auto space-y-4">
          {history.map((item, idx) => (
            <div key={idx} className="space-y-1.5">
              <div className="flex items-center gap-2 text-cyan-400">
                <span className="text-slate-500">guest@lohinth:~$</span>
                <span className="text-white font-semibold">{item.command}</span>
              </div>
              <div className="pl-4 text-slate-300">{item.output}</div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Command Input Bar */}
        <form onSubmit={handleCommand} className="p-3 bg-[#0d131c] border-t border-slate-800 flex items-center gap-2">
          <span className="text-slate-500 font-mono text-xs">guest@lohinth:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Type 'help', 'skills', 'projects', 'education', 'cat dev.ts'..."
            className="flex-1 bg-transparent text-cyan-300 font-mono text-xs focus:outline-none placeholder-slate-600"
          />
          <button type="submit" className="text-slate-500 hover:text-cyan-400">
            <CornerDownLeft className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
