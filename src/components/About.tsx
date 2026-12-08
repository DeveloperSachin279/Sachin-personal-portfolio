import { useState } from 'react';
import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import {
  Download,
  Check,
  ArrowRight,
  ShieldCheck,
  GraduationCap,
  Briefcase,
  Trophy,
  GitBranch,
  Cpu,
  Layers,
} from 'lucide-react';
import { TiltCard } from './ui/TiltCard';
import { EXPERIENCE_AND_ACHIEVEMENTS, PROFILE, PROJECTS } from '../data/portfolio';
import { downloadResume, scrollToSection } from '../utils/navigation';

export function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [journeyFilter, setJourneyFilter] = useState<'all' | 'experience' | 'achievement' | 'education'>('all');

  const corePillars = [
    'AI-powered applications with Google Gemini API, Python & Scikit-learn',
    'Full-stack TypeScript, React, FastAPI & Django systems',
    'Interactive 3D Three.js canvases & fluid motion micro-physics',
    'Zero-shift responsive architecture & SEO-ready production deploys',
  ];

  const bentoMetrics = [
    {
      icon: Layers,
      value: `${PROJECTS.length}+`,
      label: 'Shipped Systems',
      detail: 'EV charging, EdTech AI, CRM & campus platforms',
      accent: 'text-cyan-400',
    },
    {
      icon: Trophy,
      value: '2x',
      label: 'Hackathon Podiums',
      detail: 'NIT Nagpur Rising India 1.0 & College Ideathon',
      accent: 'text-amber-400',
    },
    {
      icon: GitBranch,
      value: PROFILE.publicRepoCount,
      label: 'GitHub Repositories',
      detail: 'Active open-source & client builds on GitHub',
      accent: 'text-emerald-400',
    },
    {
      icon: Cpu,
      value: 'AI + Web',
      label: 'Dual Specialization',
      detail: 'B.Tech CSE (AI & DS) + What The Studio Lead',
      accent: 'text-violet-400',
    },
  ];

  const filteredJourney =
    journeyFilter === 'all'
      ? EXPERIENCE_AND_ACHIEVEMENTS
      : EXPERIENCE_AND_ACHIEVEMENTS.filter((item) => item.type === journeyFilter);

  const getIcon = (type: string) => {
    if (type === 'achievement') return Trophy;
    if (type === 'education') return GraduationCap;
    return Briefcase;
  };

  return (
    <section
      id="about"
      aria-label="About and Journey"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 relative bg-[#050608] overflow-hidden"
    >
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 sm:mb-16"
        >
          <span className="text-xs font-mono-tech uppercase tracking-widest text-cyan-400 font-semibold mb-2 block">
            01 // Engineering Story &amp; Bento Overview
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white tracking-tight mb-4">
            Bridging AI Logic &amp; Interactive Design
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-amber-400 mx-auto rounded-full mb-4" />
          <p className="text-zinc-400 max-w-2xl mx-auto text-sm sm:text-base">
            A Computer Science (AI &amp; Data Science) builder combining production web architecture with practical machine learning.
          </p>
        </motion.div>

        {/* Bento Row 1: Story + Interactive Timeline */}
        <div className="grid lg:grid-cols-12 gap-6 mb-6">
          {/* Left Bento Card: Identity & Pillars */}
          <motion.div
            className="lg:col-span-6"
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.1 }}
          >
            <div className="glass-panel rounded-3xl p-6 sm:p-8 h-full flex flex-col justify-between border border-white/10">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-400/25 text-xs text-cyan-300 font-medium mb-5">
                  <ShieldCheck size={14} />
                  <span>Engineer · Builder · Founder @ {PROFILE.brand}</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-display font-bold text-white mb-4 leading-snug">
                  Turning ambitious concepts into fast, scalable, real-world software.
                </h3>

                <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-4">
                  I'm a B.Tech CSE (Artificial Intelligence &amp; Data Science) student at Sagar Group of Institutions, Bhopal, with hands-on experience shipping full-stack web platforms, AI assistants, and automated workflows.
                </p>

                <p className="text-sm sm:text-base text-zinc-400 leading-relaxed mb-7">
                  Through{' '}
                  <a
                    href={PROFILE.studioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-300 hover:text-cyan-300 font-semibold underline decoration-amber-400/40 underline-offset-4 transition-colors"
                  >
                    {PROFILE.studioName} (auraforge.site)
                  </a>{' '}
                  and previous frontend engineering experience at Cognifyz Technologies, I focus on clean architecture, responsive cross-device UX, and memorable 3D interfaces that turn visitors into users and clients.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {corePillars.map((pillar) => (
                    <div key={pillar} className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-300">
                      <div className="w-5 h-5 rounded-full bg-cyan-500/15 text-cyan-400 flex items-center justify-center shrink-0 mt-0.5">
                        <Check size={12} strokeWidth={3} />
                      </div>
                      <span>{pillar}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-4 border-t border-white/[0.08]">
                <button
                  type="button"
                  onClick={downloadResume}
                  className="px-6 py-3 rounded-full font-display font-bold text-sm text-black bg-gradient-to-r from-cyan-300 to-amber-400 hover:brightness-110 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Download Resume (PDF)</span>
                  <Download size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('#contact')}
                  className="px-6 py-3 rounded-full font-display font-semibold text-sm text-white bg-white/[0.04] border border-white/10 hover:border-cyan-400/50 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>Discuss a Role or Build</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </motion.div>

          {/* Right Bento Card: Filterable Journey Timeline */}
          <motion.div
            className="lg:col-span-6"
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.65, delay: 0.2 }}
          >
            <div className="glass-panel rounded-3xl p-6 sm:p-8 h-full border border-white/10 flex flex-col">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <div>
                  <h3 className="text-lg sm:text-xl font-display font-bold text-white">
                    Experience &amp; Milestones
                  </h3>
                  <p className="text-xs text-zinc-400">Verified internships, hackathons &amp; academics</p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      { id: 'all', label: 'All' },
                      { id: 'experience', label: 'Work' },
                      { id: 'achievement', label: 'Awards' },
                      { id: 'education', label: 'Edu' },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setJourneyFilter(tab.id)}
                      className={`px-3 py-1 rounded-full text-[11px] font-medium transition-all cursor-pointer ${
                        journeyFilter === tab.id
                          ? 'bg-cyan-400 text-black font-bold'
                          : 'bg-white/[0.04] text-zinc-400 hover:text-white border border-white/10'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3 overflow-y-auto pr-1 max-h-[430px]">
                {filteredJourney.map((item) => {
                  const Icon = getIcon(item.type);
                  return (
                    <div
                      key={item.id}
                      className="p-4 rounded-2xl bg-[#0c1018]/90 border border-white/[0.07] hover:border-cyan-400/35 transition-colors"
                    >
                      <div className="flex items-start justify-between gap-3 mb-1.5">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center text-amber-300 shrink-0">
                            <Icon size={15} />
                          </div>
                          <div>
                            <h4 className="text-sm font-display font-bold text-white leading-snug">
                              {item.role}
                            </h4>
                            <p className="text-xs text-cyan-300/90 font-medium">{item.organization}</p>
                          </div>
                        </div>
                        <span className="text-[10px] font-mono-tech px-2 py-0.5 rounded-full bg-white/[0.05] border border-white/10 text-zinc-300 shrink-0">
                          {item.badge}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-400 leading-relaxed pl-10">{item.summary}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bento Row 2: 4 Telemetry Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {bentoMetrics.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.08 * idx }}
            >
              <TiltCard maxTilt={8}>
                <div className="glass-panel rounded-2xl p-5 border border-white/10 hover:border-cyan-400/35 transition-all h-full flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center ${metric.accent}`}>
                      <metric.icon size={20} />
                    </div>
                    <span className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
                      {metric.value}
                    </span>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white mb-1">{metric.label}</h4>
                    <p className="text-xs text-zinc-400 leading-relaxed">{metric.detail}</p>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
