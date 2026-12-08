import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { Code, Brain, Palette, Workflow, Check, ArrowRight, Calendar } from 'lucide-react';
import { TiltCard } from './ui/TiltCard';
import { PROFILE } from '../data/portfolio';
import { scrollToSection } from '../utils/navigation';

export function Services() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const services = [
    {
      icon: Brain,
      title: 'AI Apps & Gemini Integrations',
      badge: 'AI / ML',
      description:
        'Custom LLM tools, video/document summarizers, smart tutors, and automated verification apps built with Python, FastAPI, and Gemini API.',
      features: [
        'Google Gemini & custom prompt pipelines',
        'FastAPI / Streamlit backend architecture',
        'Practical, low-latency user workflows',
      ],
    },
    {
      icon: Code,
      title: 'Full-Stack Web Platforms',
      badge: 'Core Build',
      description:
        'Scalable SaaS dashboards, management portals, and high-speed React/TypeScript applications engineered for real users.',
      features: [
        'React 18, TypeScript & Tailwind CSS v4',
        'Python / Django / FastAPI + MySQL APIs',
        'Vercel, Render & Docker deployment',
      ],
    },
    {
      icon: Palette,
      title: '3D & Signature Portfolios',
      badge: 'Auraforge',
      description:
        'Standout dark-mode studio websites with WebGL Three.js visuals, interactive bento grids, and micro-motion crafted for founders and creators.',
      features: [
        'Custom Three.js 3D interactive canvas',
        'Fluid motion physics & command palettes',
        'SEO schema & conversion-focused layout',
      ],
    },
    {
      icon: Workflow,
      title: 'Business & WhatsApp Automation',
      badge: 'Growth Ops',
      description:
        'Streamlined renewal tracking, automated WhatsApp follow-ups, and digital brand launches tailored for local businesses and startups.',
      features: [
        'Automated WhatsApp reminder pipelines',
        'E-commerce & client lead funnels',
        'End-to-end delivery via Auraforge Studio',
      ],
    },
  ];

  return (
    <section
      id="services"
      aria-label="Auraforge Studio Services"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 relative bg-[#050608] overflow-hidden"
    >
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-amber-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="text-xs font-mono-tech uppercase tracking-widest text-amber-400 font-semibold mb-2 block">
            04 // {PROFILE.brand} Studio Capabilities
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white tracking-tight mb-4">
            How I Help Teams &amp; Founders Ship
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-amber-400 mx-auto rounded-full mb-4" />
          <p className="text-zinc-400 max-w-xl mx-auto text-sm sm:text-base">
            Available for full-time engineering roles, internships, and select freelance builds through {PROFILE.brand}.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: 0.06 * index }}
              className="h-full"
            >
              <TiltCard maxTilt={8}>
                <div className="glass-panel rounded-2xl p-6 border border-white/10 hover:border-cyan-400/40 transition-all flex flex-col justify-between h-full group">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-12 h-12 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-cyan-400 group-hover:scale-110 group-hover:border-cyan-400/40 transition-all">
                        <service.icon size={22} />
                      </div>
                      <span className="text-[10px] font-mono-tech font-bold tracking-wider uppercase px-2.5 py-1 bg-amber-500/10 text-amber-300 border border-amber-500/25 rounded-full">
                        {service.badge}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-display font-bold text-white mb-2.5 group-hover:text-cyan-300 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-400 mb-5 leading-relaxed">
                      {service.description}
                    </p>

                    <ul className="space-y-2.5 mb-6">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-300">
                          <div className="w-4 h-4 rounded-full bg-cyan-500/15 text-cyan-400 flex items-center justify-center shrink-0 mt-0.5">
                            <Check size={10} strokeWidth={3} />
                          </div>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-white/[0.08]">
                    <button
                      type="button"
                      onClick={() => scrollToSection('#contact')}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-cyan-300 hover:text-amber-300 transition-colors group/cta cursor-pointer"
                    >
                      <span>Start a Conversation</span>
                      <ArrowRight size={15} className="group-hover/cta:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* Studio CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-14 glass-panel-accent rounded-3xl p-7 sm:p-10 text-center relative overflow-hidden"
        >
          <div className="max-w-2xl mx-auto relative z-10">
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-white mb-3">
              Have a Product, AI Idea, or Role in Mind?
            </h3>
            <p className="text-zinc-300 text-sm sm:text-base mb-7 leading-relaxed">
              Whether you're hiring an AI/Full-Stack engineer or need a fast, modern product shipped from scratch, let's map out the architecture together.
            </p>
            <button
              type="button"
              onClick={() => scrollToSection('#contact')}
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-cyan-300 via-[#d4af37] to-amber-400 text-black font-display font-bold rounded-full hover:brightness-110 transition-all duration-300 shadow-xl shadow-cyan-500/15 text-sm sm:text-base cursor-pointer"
            >
              <Calendar size={18} />
              <span>Book a Discovery Call</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
