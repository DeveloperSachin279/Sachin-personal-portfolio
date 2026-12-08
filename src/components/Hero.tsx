import { lazy, Suspense } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Download,
  Sparkles,
  Cpu,
  Terminal,
  Trophy,
  MapPin,
  Command,
  GitBranch,
  ArrowUpRight,
} from 'lucide-react';
import sachinHeroImg from '../assets/sachin-hero.jpg';
import { PROFILE, PROJECTS, TECH_TICKER } from '../data/portfolio';
import { downloadResume, scrollToSection } from '../utils/navigation';

const HeroScene3D = lazy(() =>
  import('./3d/HeroScene3D').then((mod) => ({ default: mod.HeroScene3D }))
);

interface HeroProps {
  onOpenCommandPalette: () => void;
}

export function Hero({ onOpenCommandPalette }: HeroProps) {
  return (
    <section
      id="home"
      aria-label="Hero Section"
      className="relative min-h-screen flex flex-col justify-between pt-28 pb-10 px-4 sm:px-6 lg:px-8 overflow-hidden bg-grid-pattern"
    >
      {/* Lazy-Loaded 3D Three.js Canvas */}
      <Suspense fallback={null}>
        <HeroScene3D />
      </Suspense>

      {/* Atmospheric Dual-Tone Glows */}
      <div className="absolute top-1/4 left-1/4 w-[460px] h-[460px] bg-cyan-500/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/5 w-[400px] h-[400px] bg-amber-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10 my-auto">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Engineering Identity & CTAs */}
          <motion.div
            className="lg:col-span-7 text-center lg:text-left"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Status Pill */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#0d121a]/90 border border-cyan-400/30 text-xs sm:text-sm font-medium text-cyan-200 mb-6 backdrop-blur-xl shadow-lg shadow-cyan-500/10"
            >
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
              </span>
              <span>{PROFILE.availability}</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-[3.85rem] font-display font-bold text-white tracking-tight leading-[1.08] mb-5"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.16 }}
            >
              Building{' '}
              <span className="gradient-cyber-text">Intelligent AI</span> &amp;{' '}
              <span className="gradient-gold-text">3D Full-Stack</span>{' '}
              Web Systems.
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              className="text-base sm:text-lg text-zinc-300/90 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.24 }}
            >
              I'm <strong className="text-white font-semibold">{PROFILE.name}</strong> — AI &amp; Data Science engineer, Full-Stack Developer, and founder of{' '}
              <a
                href={PROFILE.studioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-300 hover:text-cyan-300 font-semibold underline decoration-amber-400/40 underline-offset-4 transition-colors"
              >
                {PROFILE.studioName} ({PROFILE.brand})
              </a>
              . From Gemini-powered EdTech and EV smart systems to high-converting client web apps, I ship products built to perform.
            </motion.p>

            {/* Primary Action Row */}
            <motion.div
              className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3.5"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.32 }}
            >
              <button
                type="button"
                onClick={() => scrollToSection('#projects')}
                className="px-7 py-3.5 rounded-full font-display font-bold text-sm sm:text-base text-black bg-gradient-to-r from-cyan-300 via-[#d4af37] to-amber-400 hover:brightness-110 transition-all duration-300 shadow-xl shadow-cyan-500/15 flex items-center justify-center gap-2 group cursor-pointer"
              >
                <span>Explore {PROJECTS.length} Projects</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                type="button"
                onClick={downloadResume}
                className="px-6 py-3.5 rounded-full font-display font-semibold text-sm sm:text-base text-white bg-white/[0.04] border border-white/15 hover:border-cyan-400/50 hover:bg-white/[0.08] transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer"
              >
                <Download size={17} className="text-cyan-400 group-hover:translate-y-0.5 transition-transform" />
                <span>Resume (PDF)</span>
              </button>

              <button
                type="button"
                onClick={onOpenCommandPalette}
                className="px-4 py-3.5 rounded-full font-mono-tech text-xs text-zinc-300 bg-[#0c1017] border border-white/10 hover:border-amber-400/40 hover:text-white transition-all hidden sm:inline-flex items-center justify-center gap-1.5 cursor-pointer"
                title="Open Quick Command Palette"
              >
                <Command size={14} className="text-amber-400" />
                <span>Ctrl+K</span>
              </button>
            </motion.div>

            {/* Quick Proof Strip */}
            <motion.div
              className="mt-9 pt-6 border-t border-white/[0.08] grid grid-cols-2 sm:grid-cols-3 gap-4 text-left"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.75, delay: 0.42 }}
            >
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-zinc-300">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0">
                  <Cpu size={16} />
                </div>
                <div>
                  <p className="font-semibold text-white leading-tight">AI + Full-Stack</p>
                  <p className="text-[11px] text-zinc-400">React · FastAPI · Gemini</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-zinc-300">
                <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 shrink-0">
                  <Trophy size={16} />
                </div>
                <div>
                  <p className="font-semibold text-white leading-tight">NIT Nagpur Podium</p>
                  <p className="text-[11px] text-zinc-400">2nd Runner-Up Hackathon</p>
                </div>
              </div>

              <div className="col-span-2 sm:col-span-1 flex items-center gap-2.5 text-xs sm:text-sm text-zinc-300">
                <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-emerald-400 shrink-0">
                  <GitBranch size={16} />
                </div>
                <div>
                  <p className="font-semibold text-white leading-tight">{PROFILE.publicRepoCount} GitHub Repos</p>
                  <p className="text-[11px] text-zinc-400">Live Vercel &amp; Streamlit</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Studio Portrait + Live Telemetry Bento Overlay */}
          <motion.div
            className="lg:col-span-5 relative max-w-sm sm:max-w-md mx-auto lg:max-w-none w-full"
            initial={{ opacity: 0, scale: 0.95, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="relative rounded-3xl p-[2px] bg-gradient-to-br from-cyan-400/50 via-white/10 to-amber-500/45 shadow-2xl shadow-cyan-500/10">
              <div className="relative rounded-[22px] overflow-hidden aspect-[4/5] bg-[#090b10]">
                <img
                  src={sachinHeroImg}
                  alt="Sachin Lodhi — AI & Full-Stack Developer and Founder of Auraforge"
                  className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050608] via-[#050608]/20 to-transparent pointer-events-none" />
              </div>

              {/* Top Floating Badge: What The Studio (auraforge.site) */}
              <motion.a
                href={PROFILE.studioUrl}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.65, delay: 0.55 }}
                className="absolute top-4 left-4 sm:-top-4 sm:-left-4 glass-panel-accent rounded-2xl p-3 flex items-center gap-2.5 hover:border-amber-400/50 transition-colors group"
              >
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-cyan-300 to-amber-400 flex items-center justify-center text-black shadow-md">
                  <Sparkles size={15} />
                </div>
                <div>
                  <p className="text-xs font-bold text-white leading-tight flex items-center gap-1 group-hover:text-amber-300 transition-colors">
                    <span>{PROFILE.studioName}</span>
                    <ArrowUpRight size={12} />
                  </p>
                  <p className="text-[10px] font-mono-tech text-cyan-300">auraforge.site</p>
                </div>
              </motion.a>

              {/* Bottom Floating Telemetry Card */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.7 }}
                className="absolute bottom-4 left-4 right-4 sm:left-auto sm:-bottom-5 sm:-right-4 sm:w-[270px] glass-panel rounded-2xl p-3.5 border border-white/15 shadow-2xl"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono-tech text-cyan-300">
                    <Terminal size={12} />
                    <span>studio.telemetry</span>
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/25 font-medium">
                    Active
                  </span>
                </div>
                <div className="space-y-1.5 text-xs">
                  <div className="flex items-center justify-between text-zinc-300">
                    <span className="text-zinc-400 flex items-center gap-1">
                      <MapPin size={11} className="text-amber-400" /> Base
                    </span>
                    <span className="font-medium text-white">Bhopal, India</span>
                  </div>
                  <div className="flex items-center justify-between text-zinc-300">
                    <span className="text-zinc-400">Focus</span>
                    <span className="font-medium text-cyan-200">B.Tech AI &amp; DS</span>
                  </div>
                  <div className="flex items-center justify-between text-zinc-300">
                    <span className="text-zinc-400">Shipped</span>
                    <span className="font-medium text-amber-300">13+ Featured Builds</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Live Stack Marquee Ticker */}
      <div className="relative z-10 mt-12 border-y border-white/[0.06] bg-[#080a0f]/75 backdrop-blur-md py-3 overflow-hidden">
        <div className="animate-marquee flex items-center gap-8">
          {[...TECH_TICKER, ...TECH_TICKER].map((item, idx) => (
            <div key={`${item}-${idx}`} className="flex items-center gap-3 text-xs font-mono-tech text-zinc-400 whitespace-nowrap">
              <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-amber-400" />
              <span className="hover:text-white transition-colors">{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
