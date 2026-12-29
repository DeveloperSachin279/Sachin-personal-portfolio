import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp, Github, Linkedin, Instagram, Mail, Phone, FileText, Command, Globe } from 'lucide-react';
import { useState, useEffect } from 'react';
import { PROFILE } from '../data/portfolio';
import { scrollToSection } from '../utils/navigation';

interface FooterProps {
  onOpenCommandPalette: () => void;
}

export function Footer({ onOpenCommandPalette }: FooterProps) {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 420);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const footerLinks = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'Journey' },
    { href: '#skills', label: 'Stack' },
    { href: '#projects', label: 'Projects' },
    { href: '#services', label: 'Studio' },
    { href: '#credentials', label: 'Awards' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <footer
      aria-label="Site Footer"
      className="bg-ivory text-navy pt-16 pb-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden border-t border-navy/[0.08]"
    >
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-pine/50 to-transparent" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-navy flex items-center justify-center font-display font-bold text-lg text-surface">
                S
              </div>
              <div>
                <span className="text-xl font-display font-bold tracking-tight text-navy block leading-none">
                  {PROFILE.name}
                </span>
                <span className="text-[11px] font-mono-tech text-pine">
                  {PROFILE.studioName} · auraforge.site
                </span>
              </div>
            </div>
            <p className="text-slatecopy text-xs sm:text-sm leading-relaxed mb-6 max-w-sm">
              AI &amp; Data Science engineer and Full-Stack Developer crafting intelligent web applications, automation tools, and 3D interactive portfolios.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="w-9 h-9 rounded-xl bg-navy/[0.04] border border-navy/10 text-slatecopy hover:text-pine hover:border-pine/35 flex items-center justify-center transition-colors"
              >
                <Github size={16} />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="w-9 h-9 rounded-xl bg-navy/[0.04] border border-navy/10 text-slatecopy hover:text-pine hover:border-pine/35 flex items-center justify-center transition-colors"
              >
                <Linkedin size={16} />
              </a>
              <a
                href={PROFILE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Profile"
                className="w-9 h-9 rounded-xl bg-navy/[0.04] border border-navy/10 text-slatecopy hover:text-clay hover:border-clay/35 flex items-center justify-center transition-colors"
              >
                <Instagram size={16} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-mono-tech font-bold uppercase tracking-wider text-pine mb-4">
              Navigation
            </h4>
            <ul className="grid grid-cols-2 gap-2 text-xs sm:text-sm">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-slatecopy hover:text-navy transition-colors py-1 block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Shortcuts */}
          <div className="lg:col-span-4">
            <h4 className="text-xs font-mono-tech font-bold uppercase tracking-wider text-clay mb-4">
              Direct Contact
            </h4>
            <div className="space-y-2.5 text-xs sm:text-sm text-slatecopy mb-5">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center gap-2 hover:text-pine transition-colors"
              >
                <Mail size={15} className="text-pine shrink-0" />
                <span className="truncate">{PROFILE.email}</span>
              </a>
              <a
                href={PROFILE.phoneHref}
                className="flex items-center gap-2 hover:text-pine transition-colors"
              >
                <Phone size={15} className="text-pine shrink-0" />
                <span>{PROFILE.phone}</span>
              </a>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <a
                href={PROFILE.studioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-peach hover:bg-clay/20 text-clay text-xs font-mono-tech rounded-full border border-clay/30 transition-all"
              >
                <Globe size={13} className="text-clay" />
                <span>auraforge.site</span>
              </a>

              <a
                href={PROFILE.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-navy/[0.04] hover:bg-navy/[0.08] text-navy text-xs font-semibold rounded-full border border-navy/10 hover:border-pine/40 transition-all"
              >
                <FileText size={14} className="text-clay" />
                <span>Resume (PDF)</span>
              </a>

              <button
                type="button"
                onClick={onOpenCommandPalette}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-navy/[0.04] hover:bg-navy/[0.08] text-slatecopy hover:text-navy text-xs font-mono-tech rounded-full border border-navy/10 hover:border-pine/40 transition-all cursor-pointer"
              >
                <Command size={13} className="text-pine" />
                <span>Quick Jump</span>
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-navy/[0.06] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slatecopy">
          <p>
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.studioName} ({PROFILE.brand}). Engineered with React, Tailwind v4 &amp; Three.js.
          </p>
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="hover:text-pine transition-colors"
          >
            Back to Top ↑
          </a>
        </div>
      </div>

      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll to top of page"
            className="fixed bottom-20 right-6 sm:bottom-24 sm:right-9 p-3 bg-navy text-surface rounded-full shadow-2xl hover:brightness-110 transition-all z-40 cursor-pointer"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
          >
            <ArrowUp size={18} strokeWidth={2.5} />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
}
