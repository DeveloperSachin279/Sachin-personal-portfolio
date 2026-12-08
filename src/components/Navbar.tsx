import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Phone, Mail, FileText, Command, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PROFILE } from '../data/portfolio';
import { scrollToSection } from '../utils/navigation';

interface NavbarProps {
  onOpenCommandPalette: () => void;
}

export function Navbar({ onOpenCommandPalette }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { href: '#home', id: 'home', label: 'Home' },
    { href: '#about', id: 'about', label: 'Journey' },
    { href: '#skills', id: 'skills', label: 'Stack' },
    { href: '#projects', id: 'projects', label: 'Projects' },
    { href: '#services', id: 'services', label: 'Studio' },
    { href: '#credentials', id: 'credentials', label: 'Awards' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 28);

      const sections = ['home', 'about', 'skills', 'projects', 'services', 'credentials', 'contact'];
      const scrollPosition = window.scrollY + 220;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    scrollToSection(href);
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#050608]/85 backdrop-blur-xl border-b border-white/[0.08] py-3 shadow-2xl shadow-black/50'
          : 'bg-transparent py-4 sm:py-5'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Main Navigation">
        <div className="flex items-center justify-between gap-4">
          {/* Monogram Logo */}
          <motion.a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center gap-3 group cursor-pointer shrink-0"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 via-[#d4af37] to-amber-600 p-[1px] shadow-lg shadow-cyan-500/15 group-hover:shadow-cyan-400/30 transition-shadow">
              <div className="w-full h-full bg-[#07090d] rounded-[11px] flex items-center justify-center">
                <span className="font-display font-bold text-lg gradient-cyber-text">S</span>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-base sm:text-lg tracking-tight text-white group-hover:text-cyan-300 transition-colors">
                {PROFILE.name}
              </span>
              <span className="text-[10px] font-mono-tech tracking-widest uppercase text-zinc-400 -mt-0.5 hidden sm:block">
                AI · Full-Stack · {PROFILE.brand}
              </span>
            </div>
          </motion.a>

          {/* Desktop Floating Pill Nav */}
          <div className="hidden lg:flex items-center gap-1 bg-[#0b0e14]/85 backdrop-blur-xl px-2.5 py-1.5 rounded-full border border-white/10 shadow-inner">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`relative px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors duration-200 rounded-full ${
                    isActive ? 'text-white font-semibold' : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-amber-500/20 border border-cyan-400/30 rounded-full -z-10"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
          </div>

          {/* Desktop Actions: Command Palette + CTA */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label="Open quick command palette"
              className="px-3 py-2 rounded-full bg-[#0d1118]/90 border border-white/10 hover:border-cyan-400/40 text-zinc-300 hover:text-white text-xs font-mono-tech flex items-center gap-2 transition-all cursor-pointer"
            >
              <Command size={13} className="text-cyan-400" />
              <span>Quick Jump</span>
              <kbd className="px-1.5 py-0.5 text-[10px] rounded bg-white/5 border border-white/10 text-zinc-400">
                Ctrl K
              </kbd>
            </button>

            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider text-black bg-gradient-to-r from-cyan-300 via-[#d4af37] to-amber-400 hover:brightness-110 transition-all duration-300 shadow-lg shadow-cyan-500/15 flex items-center gap-1.5 cursor-pointer group"
            >
              <Sparkles size={13} className="text-black/80" />
              <span>Let's Build</span>
              <ArrowUpRight
                size={14}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label="Open quick search"
              className="p-2.5 rounded-xl text-cyan-300 bg-zinc-900/80 border border-white/10 hover:border-cyan-400/40"
            >
              <Command size={18} />
            </button>

            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="px-3.5 py-2 text-xs font-bold bg-gradient-to-r from-cyan-300 to-amber-400 text-black rounded-full sm:hidden font-display"
            >
              Hire Me
            </a>

            <button
              type="button"
              aria-expanded={isMobileMenuOpen}
              aria-label={isMobileMenuOpen ? 'Close Menu' : 'Open Menu'}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2.5 rounded-xl text-zinc-300 hover:text-white bg-zinc-900/80 border border-white/10"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden bg-[#07090e]/98 backdrop-blur-2xl border-b border-white/10 shadow-2xl overflow-hidden"
          >
            <div className="px-5 pt-3 pb-6 space-y-1.5">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-cyan-500/10 text-cyan-300 font-semibold border border-cyan-500/25'
                        : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />}
                  </a>
                );
              })}

              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-bold text-black bg-gradient-to-r from-cyan-300 via-[#d4af37] to-amber-400 mt-3"
              >
                <span>Start a Project</span>
                <ArrowUpRight size={16} />
              </a>

              <div className="pt-4 mt-3 border-t border-white/10 grid grid-cols-3 gap-2">
                <a
                  href={PROFILE.phoneHref}
                  className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-zinc-300 hover:text-cyan-300 flex flex-col items-center gap-1 text-xs"
                >
                  <Phone size={15} />
                  <span>Call</span>
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-zinc-300 hover:text-cyan-300 flex flex-col items-center gap-1 text-xs"
                >
                  <Mail size={15} />
                  <span>Email</span>
                </a>
                <a
                  href={PROFILE.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-zinc-300 hover:text-amber-300 flex flex-col items-center gap-1 text-xs"
                >
                  <FileText size={15} />
                  <span>Resume</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
