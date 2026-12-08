import { useState } from 'react';
import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import {
  Code2,
  Palette,
  Database,
  Layout,
  GitBranch,
  Box,
  Brain,
  Server,
} from 'lucide-react';
import { TiltCard } from './ui/TiltCard';
import { SKILL_GROUPS, SKILLS, type SkillGroup } from '../data/portfolio';

const skillIcons = [
  Layout,
  Palette,
  Server,
  Brain,
  Database,
  Box,
  Code2,
  GitBranch,
];

export function Skills() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [activeTab, setActiveTab] = useState<SkillGroup['id']>('all');

  const filteredSkills =
    activeTab === 'all' ? SKILLS : SKILLS.filter((s) => s.category === activeTab);

  return (
    <section
      id="skills"
      aria-label="Technical Skills"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 relative bg-[#050608] overflow-hidden"
    >
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-amber-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-14"
        >
          <span className="text-xs font-mono-tech uppercase tracking-widest text-cyan-400 font-semibold mb-2 block">
            02 // Technical Matrix
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white tracking-tight mb-4">
            Engineering Stack &amp; Capabilities
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-amber-400 mx-auto rounded-full mb-4" />
          <p className="text-zinc-400 max-w-xl mx-auto text-sm sm:text-base">
            From frontend 3D canvases to Python AI pipelines and containerized deployments.
          </p>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {SKILL_GROUPS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-cyan-300 to-amber-400 text-black font-bold shadow-md shadow-cyan-500/15'
                    : 'bg-white/[0.04] text-zinc-400 hover:text-white border border-white/10 hover:border-white/20'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Skills Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {filteredSkills.map((skill, index) => {
            const Icon = skillIcons[index % skillIcons.length];
            return (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, y: 22 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.45, delay: 0.04 * index }}
              >
                <TiltCard maxTilt={9}>
                  <div className="glass-panel rounded-2xl p-5 sm:p-6 border border-white/10 hover:border-cyan-400/40 transition-all flex flex-col justify-between h-full group">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-cyan-400 group-hover:scale-110 group-hover:border-cyan-400/40 transition-all">
                          <Icon size={21} />
                        </div>
                        <span className="text-xs font-mono-tech font-bold text-amber-300 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20">
                          {skill.level}%
                        </span>
                      </div>

                      <h3 className="font-display font-bold text-base sm:text-lg text-white mb-1 group-hover:text-cyan-300 transition-colors">
                        {skill.name}
                      </h3>
                      <p className="text-[11px] font-mono-tech uppercase tracking-wider text-cyan-400/80 mb-2.5">
                        {skill.tag}
                      </p>
                      <p className="text-xs text-zinc-400 leading-relaxed mb-4">
                        {skill.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {skill.tools.map((tool) => (
                          <span
                            key={tool}
                            className="px-2 py-0.5 text-[10px] font-mono-tech bg-white/[0.04] text-zinc-300 rounded border border-white/[0.07]"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="relative h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 0.9, delay: 0.15 + index * 0.05, ease: 'easeOut' }}
                        className="absolute top-0 left-0 h-full bg-gradient-to-r from-cyan-400 to-amber-400 rounded-full"
                      />
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
