import { motion } from 'motion/react';
import { useInView } from 'react-intersection-observer';
import { Trophy, Award, Briefcase, Code2, Sparkles, ArrowRight } from 'lucide-react';
import { TiltCard } from './ui/TiltCard';
import { scrollToSection } from '../utils/navigation';
import { CredlyBadges } from './CredlyBadges';

export function Credentials() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const highlights = [
    {
      icon: Trophy,
      tag: 'National Hackathon',
      title: '2nd Runner-Up — Rising India Hackathon 1.0',
      issuer: 'Nagpur Institute of Technology (NIT), Nagpur',
      description:
        'Delivered a working full-stack prototype under tight hackathon deadlines and earned a podium finish among competing engineering teams.',
      accent: 'text-clay',
    },
    {
      icon: Sparkles,
      tag: 'Innovation Award',
      title: '2nd Runner-Up — College Ideathon',
      issuer: 'Sagar Group of Institutions, Bhopal',
      description:
        'Awarded Top 3 recognition for structured problem solving, product viability, and live technical pitch execution.',
      accent: 'text-pine',
    },
    {
      icon: Briefcase,
      tag: 'Frontend Engineering',
      title: 'Frontend Developer Experience',
      issuer: 'Cognifyz Technologies',
      description:
        'Built responsive web interfaces and user-focused frontend flows with emphasis on layout accuracy and clean component structure.',
      accent: 'text-pine',
    },
    {
      icon: Award,
      tag: 'Verified Credentials',
      title: 'Generative AI & Cisco C Essentials',
      issuer: 'Board Infinity (Coursera) · Cisco Networking Academy',
      description:
        'Completed certified training in Generative AI applications and foundational systems programming in C, alongside Campus Manager leadership at MyCaptain.',
      accent: 'text-clay',
    },
  ];

  return (
    <section
      id="credentials"
      aria-label="Hackathons and Credentials"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 relative bg-ivory overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="text-xs font-mono-tech uppercase tracking-widest text-pine font-semibold mb-2 block">
            05 // Hackathons &amp; Recognition
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-navy tracking-tight mb-4">
            Proof of Execution &amp; Awards
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-pine to-clay mx-auto rounded-full mb-4" />
          <p className="text-slatecopy max-w-xl mx-auto text-sm sm:text-base">
            Verified competition podiums, industry internships, leadership roles, and technical certifications.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {highlights.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 22 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.07 * idx }}
            >
              <TiltCard maxTilt={6}>
                <div className="glass-panel rounded-3xl p-6 sm:p-8 border border-navy/10 hover:border-pine/35 transition-all h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className={`w-12 h-12 rounded-2xl bg-navy/[0.04] border border-navy/10 flex items-center justify-center ${item.accent}`}>
                        <item.icon size={22} />
                      </div>
                      <span className="text-[11px] font-mono-tech uppercase tracking-wider px-3 py-1 rounded-full bg-navy/[0.04] border border-navy/10 text-slatecopy">
                        {item.tag}
                      </span>
                    </div>

                    <h3 className="text-xl font-display font-bold text-navy mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-medium text-clay mb-3">
                      {item.issuer}
                    </p>
                    <p className="text-xs sm:text-sm text-slatecopy leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        <CredlyBadges />

        <div className="text-center mt-12">
          <button
            type="button"
            onClick={() => scrollToSection('#contact')}
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-navy/[0.04] border border-navy/15 text-navy hover:border-pine/50 hover:bg-navy/[0.08] rounded-full transition-all font-display font-semibold text-sm cursor-pointer"
          >
            <Code2 size={17} className="text-pine" />
            <span>Let's Build Your Next Product</span>
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
    </section>
  );
}

