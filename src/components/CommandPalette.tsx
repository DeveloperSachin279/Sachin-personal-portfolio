import { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  X,
  ArrowRight,
  Copy,
  FileText,
  Github,
  Linkedin,
  FolderGit2,
  Compass,
  Globe,
} from 'lucide-react';
import { toast } from 'sonner';
import { PROFILE, PROJECTS, type ProjectItem } from '../data/portfolio';
import { downloadResume, scrollToSection } from '../utils/navigation';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function CommandPalette({ open, onClose, onSelectProject }: CommandPaletteProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) {
      setQuery('');
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const sections = [
    { label: 'Home & 3D Studio', href: '#home' },
    { label: 'Journey, Experience & Awards', href: '#about' },
    { label: 'Skills & Engineering Stack', href: '#skills' },
    { label: `All ${PROJECTS.length} Projects`, href: '#projects' },
    { label: 'Auraforge Services', href: '#services' },
    { label: 'Hackathons & Credentials', href: '#credentials' },
    { label: 'Contact & Send Message', href: '#contact' },
  ];

  const q = query.trim().toLowerCase();

  const matchedSections = useMemo(
    () => sections.filter((s) => !q || s.label.toLowerCase().includes(q)),
    [q]
  );

  const matchedProjects = useMemo(
    () =>
      PROJECTS.filter(
        (p) =>
          !q ||
          p.title.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      ).slice(0, 6),
    [q]
  );

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] bg-black/75 backdrop-blur-md flex items-start justify-center pt-[10vh] px-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Quick Command Palette"
            className="w-full max-w-xl glass-panel-accent rounded-2xl border border-white/15 shadow-2xl overflow-hidden"
          >
            {/* Search Bar */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
              <Search size={17} className="text-cyan-400 shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Jump to a section, search ${PROJECTS.length} projects, or run an action...`}
                className="w-full bg-transparent text-sm text-white placeholder:text-zinc-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close palette"
                className="p-1 text-zinc-400 hover:text-white cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-3 space-y-4">
              {/* Quick Actions */}
              {!q && (
                <div>
                  <p className="px-2 pb-1.5 text-[10px] font-mono-tech uppercase tracking-wider text-zinc-500">
                    Quick Actions
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        downloadResume();
                        onClose();
                      }}
                      className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 text-xs text-white cursor-pointer text-left"
                    >
                      <FileText size={14} className="text-amber-400 shrink-0" />
                      <span>Download Resume</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText(PROFILE.email);
                        toast.success('Email copied!');
                        onClose();
                      }}
                      className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 text-xs text-white cursor-pointer text-left"
                    >
                      <Copy size={14} className="text-cyan-400 shrink-0" />
                      <span>Copy Email</span>
                    </button>
                    <a
                      href={PROFILE.studioUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={onClose}
                      className="col-span-2 flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-400/30 text-xs text-amber-200"
                    >
                      <span className="flex items-center gap-2">
                        <Globe size={14} className="text-amber-300 shrink-0" />
                        <span>Visit {PROFILE.studioName} (auraforge.site)</span>
                      </span>
                      <ArrowRight size={13} className="text-amber-300" />
                    </a>
                    <a
                      href={PROFILE.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={onClose}
                      className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 text-xs text-white"
                    >
                      <Github size={14} className="text-zinc-300 shrink-0" />
                      <span>Open GitHub</span>
                    </a>
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={onClose}
                      className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 text-xs text-white"
                    >
                      <Linkedin size={14} className="text-cyan-300 shrink-0" />
                      <span>Open LinkedIn</span>
                    </a>
                  </div>
                </div>
              )}

              {/* Projects */}
              {matchedProjects.length > 0 && (
                <div>
                  <p className="px-2 pb-1.5 text-[10px] font-mono-tech uppercase tracking-wider text-zinc-500">
                    Projects
                  </p>
                  <div className="space-y-1">
                    {matchedProjects.map((project) => (
                      <button
                        key={project.id}
                        type="button"
                        onClick={() => {
                          onClose();
                          scrollToSection('#projects');
                          onSelectProject(project);
                        }}
                        className="w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl hover:bg-white/[0.06] text-left transition-colors cursor-pointer group"
                      >
                        <div className="flex items-center gap-2.5 overflow-hidden">
                          <FolderGit2 size={15} className="text-cyan-400 shrink-0" />
                          <div className="overflow-hidden">
                            <p className="text-sm font-medium text-white truncate group-hover:text-cyan-300">
                              {project.title}
                            </p>
                            <p className="text-[11px] text-zinc-400 truncate">{project.subtitle}</p>
                          </div>
                        </div>
                        <span className="text-[10px] font-mono-tech text-amber-300 shrink-0">
                          {project.language}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Sections */}
              {matchedSections.length > 0 && (
                <div>
                  <p className="px-2 pb-1.5 text-[10px] font-mono-tech uppercase tracking-wider text-zinc-500">
                    Sections
                  </p>
                  <div className="space-y-1">
                    {matchedSections.map((sec) => (
                      <button
                        key={sec.href}
                        type="button"
                        onClick={() => {
                          scrollToSection(sec.href);
                          onClose();
                        }}
                        className="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-white/[0.06] text-sm text-zinc-300 hover:text-white transition-colors cursor-pointer"
                      >
                        <span className="flex items-center gap-2.5">
                          <Compass size={14} className="text-amber-400" />
                          {sec.label}
                        </span>
                        <ArrowRight size={14} className="text-zinc-500" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

