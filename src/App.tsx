import { useEffect, useState } from 'react';
import { Toaster } from './components/ui/sonner';
import { CursorSpotlight } from './components/ui/CursorSpotlight';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Services } from './components/Services';
import { Credentials } from './components/Credentials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { PortfolioChat } from './components/PortfolioChat';
import { CommandPalette } from './components/CommandPalette';
import type { ProjectItem } from './data/portfolio';

export default function App() {
  const [commandOpen, setCommandOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-ivory text-navy flex flex-col w-full overflow-x-hidden selection:bg-pine/25 selection:text-navy">
      <CursorSpotlight />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-pine focus:text-surface focus:font-bold focus:rounded-lg focus:shadow-xl focus:outline-none"
      >
        Skip to main content
      </a>

      <Navbar onOpenCommandPalette={() => setCommandOpen(true)} />

      <main id="main-content" className="flex-1 w-full overflow-x-hidden">
        <Hero onOpenCommandPalette={() => setCommandOpen(true)} />
        <About />
        <Skills />
        <Projects
          selectedProject={selectedProject}
          onSelectProject={setSelectedProject}
        />
        <Services />
        <Credentials />
        <Contact />
      </main>

      <Footer onOpenCommandPalette={() => setCommandOpen(true)} />
      <PortfolioChat />

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onSelectProject={setSelectedProject}
      />

      <Toaster position="top-right" richColors theme="light" closeButton />
    </div>
  );
}
