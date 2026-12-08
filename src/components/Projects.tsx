import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import {
  ExternalLink,
  Github,
  Sparkles,
  ArrowRight,
  Search,
  Layers,
  X,
  CheckCircle2,
  Terminal,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { TiltCard } from './ui/TiltCard';
import {
  PROFILE,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolio';

interface ProjectsProps {
  selectedProject: ProjectItem | null;
  onSelectProject: (project: ProjectItem | null) => void;
}

const accentStyles: Record<
  ProjectItem['accent'],
  {
    glow: string;
    badge: string;
    border: string;
    dot: string;
  }
> = {
  cyan: {
    glow: 'from-cyan-500/20 via-sky-500/5 to-transparent',
    badge: 'text-cyan-300 bg-cyan-500/15 border-cyan-400/30',
    border: 'hover:border-cyan-400/45',
    dot: 'bg-cyan-400',
  },
  gold: {
    glow: 'from-amber-400/20 via-yellow-500/5 to-transparent',
    badge: 'text-amber-300 bg-amber-500/15 border-amber-400/30',
    border: 'hover:border-amber-400/45',
    dot: 'bg-amber-400',
  },
  emerald: {
    glow: 'from-emerald-400/20 via-teal-500/5 to-transparent',
    badge: 'text-emerald-300 bg-emerald-500/15 border-emerald-400/30',
    border: 'hover:border-emerald-400/45',
    dot: 'bg-emerald-400',
  },
  violet: {
    glow: 'from-violet-400/20 via-fuchsia-500/5 to-transparent',
    badge: 'text-violet-300 bg-violet-500/15 border-violet-400/30',
    border: 'hover:border-violet-400/45',
    dot: 'bg-violet-400',
  },
};

export function Projects({ selectedProject, onSelectProject }: ProjectsProps) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.08 });
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onSelectProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject, onSelectProject]);

  const filterTabs: { id: ProjectCategory; label: string; count: number }[] = [
    { id: 'all', label: 'All Projects', count: PROJECTS.length },
    { id: 'ai', label: 'AI & ML', count: PROJECTS.filter((p) => p.category === 'ai').length },
    { id: 'fullstack', label: 'Full-Stack', count: PROJECTS.filter((p) => p.category === 'fullstack').length },
    { id: 'automation', label: 'Automation', count: PROJECTS.filter((p) => p.category === 'automation').length },
    { id: 'client', label: 'Client & Commerce', count: PROJECTS.filter((p) => p.category === 'client').length },
  ];

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const matchesCat = activeFilter === 'all' || p.category === activeFilter;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.language.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [activeFilter, searchQuery]);

  const flagshipCount = filtered.filter((p) => p.featured).length || 6;
  const isFiltering = activeFilter !== 'all' || searchQuery.trim().length > 0;
  const visibleProjects = isFiltering || showAll ? filtered : filtered.slice(0, flagshipCount);

  return (
    <section
      id="projects"
      aria-label="Featured Projects"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 relative bg-[#050608] overflow-hidden"
    >
      <div className="absolute top-20 left-1/3 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-14"
        >
          <span className="text-xs font-mono-tech uppercase tracking-widest text-cyan-400 font-semibold mb-2 block">
            03 // Shipped Work &amp; Open Source
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white tracking-tight mb-4">
            Projects &amp; Production Builds
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-amber-400 mx-auto rounded-full mb-4" />
          <p className="text-zinc-400 max-w-2xl mx-auto text-sm sm:text-base">
            Real systems synced from GitHub ({PROFILE.publicRepoCount} repos) — spanning Gemini AI tools, EV smart charging, gym SaaS, campus networks, and client platforms.
          </p>

          {/* Search & Category Controls */}
          <div className="mt-8 flex flex-col items-center gap-4">
            <div className="relative w-full max-w-md">
              <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects by name, Gemini, Django, React..."
                aria-label="Search projects"
                className="w-full pl-11 pr-10 py-2.5 rounded-full bg-[#0b0e15] border border-white/10 focus:border-cyan-400/50 focus:outline-none text-sm text-white placeholder:text-zinc-500 transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white cursor-pointer"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              {filterTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                    activeFilter === tab.id
                      ? 'bg-gradient-to-r from-cyan-300 to-amber-400 text-black font-bold shadow-md shadow-cyan-500/15'
                      : 'bg-white/[0.04] text-zinc-400 hover:text-white border border-white/10 hover:border-white/20'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`text-[10px] font-mono-tech px-1.5 py-0.5 rounded-full ${
                      activeFilter === tab.id ? 'bg-black/15 text-black' : 'bg-white/5 text-zinc-400'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Projects Grid */}
        {visibleProjects.length === 0 ? (
          <div className="glass-panel rounded-3xl p-12 text-center border border-white/10 max-w-lg mx-auto">
            <p className="text-white font-display font-semibold text-lg mb-2">No matching projects</p>
            <p className="text-zinc-400 text-sm mb-5">
              Try clearing your search or switching category filters.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveFilter('all');
              }}
              className="px-5 py-2.5 rounded-full text-xs font-bold bg-cyan-400 text-black cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleProjects.map((project, index) => {
              const style = accentStyles[project.accent];
              const repoSlug = project.githubUrl.split('/').pop() ?? project.id;

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.45, delay: 0.04 * Math.min(index, 6) }}
                  className="h-full"
                >
                  <TiltCard maxTilt={6}>
                    <div
                      className={`glass-panel rounded-2xl overflow-hidden border border-white/10 ${style.border} transition-all flex flex-col justify-between h-full group`}
                    >
                      <div>
                        {/* Architectural Blueprint Header */}
                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="w-full text-left relative h-40 bg-[#080b10] bg-dot-matrix border-b border-white/[0.07] p-5 flex flex-col justify-between overflow-hidden cursor-pointer"
                        >
                          <div
                            className={`absolute inset-0 bg-gradient-to-br ${style.glow} opacity-80 group-hover:opacity-100 transition-opacity`}
                          />

                          <div className="relative z-10 flex items-center justify-between gap-2">
                            <span
                              className={`inline-flex items-center gap-1.5 text-[11px] font-mono-tech font-semibold px-2.5 py-1 rounded-full border ${style.badge}`}
                            >
                              <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
                              <span>{project.status}</span>
                            </span>

                            <div className="flex items-center gap-1.5">
                              {project.featured && (
                                <span className="inline-flex items-center gap-1 text-[10px] font-mono-tech px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30">
                                  <Sparkles size={10} />
                                  Flagship
                                </span>
                              )}
                              <span className="text-[11px] font-mono-tech text-zinc-400">{project.year}</span>
                            </div>
                          </div>

                          {/* Terminal Path + Multi-Language Stack Frame */}
                          <div className="relative z-10 rounded-xl bg-[#050608]/85 border border-white/10 px-3 py-2 backdrop-blur-md space-y-1">
                            <div className="flex items-center gap-1.5 text-[11px] font-mono-tech text-zinc-400">
                              <Terminal size={12} className="text-cyan-400 shrink-0" />
                              <span className="truncate">/{repoSlug}</span>
                            </div>
                            <div className="text-[11px] font-mono-tech text-amber-300 truncate pl-4">
                              {project.language}
                            </div>
                          </div>
                        </button>

                        {/* Body */}
                        <div className="p-5 sm:p-6">
                          <button
                            type="button"
                            onClick={() => onSelectProject(project)}
                            className="text-left w-full cursor-pointer"
                          >
                            <h3 className="text-lg sm:text-xl font-display font-bold text-white mb-1 leading-snug group-hover:text-cyan-300 transition-colors">
                              {project.title}
                            </h3>
                            <p className="text-xs font-medium text-amber-300/90 mb-3">
                              {project.subtitle}
                            </p>
                          </button>

                          <p className="text-xs sm:text-sm text-zinc-400 mb-4 leading-relaxed line-clamp-3">
                            {project.description}
                          </p>

                          <div className="flex flex-wrap gap-1.5">
                            {project.tags.map((tag) => (
                              <span
                                key={tag}
                                className="px-2.5 py-1 text-[11px] font-mono-tech bg-white/[0.04] text-zinc-300 rounded-md border border-white/[0.07]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Card Actions */}
                      <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-3 border-t border-white/[0.06] flex items-center gap-2.5">
                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 py-2.5 px-3.5 rounded-xl font-display font-bold text-xs sm:text-sm text-black bg-gradient-to-r from-cyan-300 to-amber-400 hover:brightness-110 transition-all flex items-center justify-center gap-1.5"
                          >
                            <span>Live Demo</span>
                            <ExternalLink size={14} />
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onSelectProject(project)}
                            className="flex-1 py-2.5 px-3.5 rounded-xl font-display font-semibold text-xs sm:text-sm text-white bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <Layers size={14} className="text-cyan-400" />
                            <span>Inspect Build</span>
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="px-3 py-2.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] text-zinc-300 hover:text-white border border-white/10 text-xs font-medium transition-colors cursor-pointer"
                          title="View Details"
                        >
                          Details
                        </button>

                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2.5 bg-white/[0.04] hover:bg-white/[0.1] text-zinc-300 hover:text-white rounded-xl border border-white/10 transition-colors flex items-center justify-center"
                          aria-label={`GitHub repository for ${project.title}`}
                          title="View Source on GitHub"
                        >
                          <Github size={17} />
                        </a>
                      </div>
                    </div>
                  </TiltCard>
                </motion.article>
              );
            })}
          </div>
        )}

        {/* Expand All + GitHub Archive CTA */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          {!isFiltering && filtered.length > flagshipCount && (
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-display font-bold text-sm text-black bg-gradient-to-r from-cyan-300 to-amber-400 hover:brightness-110 transition-all cursor-pointer shadow-lg shadow-cyan-500/15"
            >
              {showAll ? (
                <>
                  <span>Show Flagship {flagshipCount}</span>
                  <ChevronUp size={17} />
                </>
              ) : (
                <>
                  <span>View All {filtered.length} Projects (+{filtered.length - flagshipCount} More)</span>
                  <ChevronDown size={17} />
                </>
              )}
            </button>
          )}

          <a
            href={PROFILE.githubRepos}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/[0.04] border border-white/15 text-white hover:border-cyan-400/50 hover:bg-white/[0.08] rounded-full transition-all duration-300 text-sm font-display font-semibold"
          >
            <Github size={17} className="text-cyan-400" />
            <span>Browse All {PROFILE.publicRepoCount} Repos on GitHub</span>
            <ArrowRight size={15} />
          </a>
        </div>
      </div>

      {/* Project Case-Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => onSelectProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={selectedProject.title}
              className="w-full max-w-2xl glass-panel-accent rounded-3xl p-6 sm:p-8 border border-white/15 shadow-2xl max-h-[88vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="text-[11px] font-mono-tech px-2.5 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-400/30">
                      {selectedProject.status}
                    </span>
                    <span className="text-[11px] font-mono-tech px-2.5 py-0.5 rounded-full bg-white/5 text-zinc-300 border border-white/10">
                      {selectedProject.language} · {selectedProject.year}
                    </span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-display font-bold text-white">
                    {selectedProject.title}
                  </h3>
                  <p className="text-sm text-amber-300 font-medium mt-1">
                    {selectedProject.subtitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProject(null)}
                  aria-label="Close project details"
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white border border-white/10 cursor-pointer shrink-0"
                >
                  <X size={18} />
                </button>
              </div>

              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-6">
                {selectedProject.description}
              </p>

              <div className="mb-6">
                <h4 className="text-xs font-mono-tech uppercase tracking-wider text-cyan-400 mb-3">
                  Key Engineering Highlights
                </h4>
                <ul className="space-y-2.5">
                  {selectedProject.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-200">
                      <CheckCircle2 size={16} className="text-emerald-400 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-7">
                <h4 className="text-xs font-mono-tech uppercase tracking-wider text-zinc-400 mb-2.5">
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-mono-tech bg-white/[0.05] text-zinc-200 rounded-lg border border-white/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-white/10">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-3 px-5 rounded-full font-display font-bold text-sm text-black bg-gradient-to-r from-cyan-300 to-amber-400 hover:brightness-110 flex items-center justify-center gap-2"
                  >
                    <span>Open Live Deployment</span>
                    <ExternalLink size={16} />
                  </a>
                )}
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 px-5 rounded-full font-display font-semibold text-sm text-white bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 flex items-center justify-center gap-2"
                >
                  <Github size={16} />
                  <span>View Source on GitHub</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
