'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { useAppStore } from '../store/useAppStore';
import { Menu, X, Download } from 'lucide-react';
import { RevealInteractive } from './RevealInteractive';
import { m, AnimatePresence } from 'framer-motion';
import { HeaderControls } from './HeaderControls';

interface NavItem {
  key: string;
  id: string;
}

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const { t, fireContactPulse } = useAppStore();

  const navItems: NavItem[] = [
    { key: 'home', id: 'hero' },
    { key: 'about', id: 'about' },
    { key: 'skills', id: 'skills' },
    { key: 'experience', id: 'experience' },
    { key: 'projects', id: 'projects' },
    { key: 'education', id: 'education' },
    { key: 'contact', id: 'contact' },
  ];

  // Handle initial hash scrolling on mount (e.g., /#projects or redirect from /projects)
  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      const hash = window.location.hash.replace('#', '');
      const element = document.getElementById(hash);
      if (element) {
        const timer = setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
          setActiveSection(hash);
        }, 150);
        return () => clearTimeout(timer);
      }
    }
  }, []);

  // Zero-reflow Scrollspy using IntersectionObserver
  useEffect(() => {
    const sectionIds = ['hero', 'about', 'skills', 'experience', 'projects', 'education', 'contact'];
    const visibleRatios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibleRatios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        });

        let bestId = '';
        let bestRatio = 0;
        for (const id of sectionIds) {
          const ratio = visibleRatios.get(id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }
        if (bestId) {
          setActiveSection(bestId);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0, 0.1, 0.25, 0.5],
      }
    );

    const observed = new Set<Element>();
    const observeAll = () => {
      sectionIds.forEach((id) => {
        const el = document.getElementById(id);
        if (el && !observed.has(el)) {
          observer.observe(el);
          observed.add(el);
        }
      });
    };

    observeAll();

    // Re-check once dynamically imported sections mount
    const mutationObserver = new MutationObserver(() => {
      observeAll();
      if (observed.size >= sectionIds.length) {
        mutationObserver.disconnect();
      }
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  const handleNavClick = (id: string) => {
    if (isOpen) setIsOpen(false);

    if (id === 'contact') {
      fireContactPulse();
    }

    if (id === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setActiveSection('hero');
      if (typeof window !== 'undefined' && window.history.pushState) {
        window.history.pushState(null, '', '/');
      }
      return;
    }

    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
      if (typeof window !== 'undefined' && window.history.pushState) {
        window.history.pushState(null, '', `#${id}`);
      }
    }
  };

  return (
    <nav className="fixed w-full z-[100] top-0 left-0 border-b border-slate-200/80 dark:border-white/10 bg-white/80 dark:bg-[#020617]/40 dark:bg-gradient-to-r dark:from-[rgba(6,182,212,0.15)] dark:via-[rgba(139,92,246,0.15)] dark:to-[rgba(217,70,239,0.15)] backdrop-blur-xl shadow-sm dark:shadow-none transition-all duration-300">
      {/* Top Accent Gradient Line */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-premium-gradient"></div>
      {/* Ambient Top Glow (Dark Mode Only) */}
      <div className="absolute inset-0 hidden dark:block bg-gradient-to-b from-[rgba(139,92,246,0.1)] to-transparent pointer-events-none -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* ═══ LOGO ═══ */}
          <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => handleNavClick('hero')}>
            <Image src="/Light-logo.png" alt="Logo" width={140} height={50} className="h-9 sm:h-11 w-auto object-contain origin-left dark:hidden block" />
            <Image src="/night-logo.png" alt="Logo" width={140} height={50} className="h-9 sm:h-11 w-auto object-contain origin-left hidden dark:block" />
          </div>

          {/* ═══ DESKTOP NAV LINKS — visible from md (768px) ═══ */}
          <div className="hidden md:flex items-center gap-x-1 lg:gap-x-2 xl:gap-x-4">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <RevealInteractive 
                  key={item.key} 
                  radiusClass="rounded-lg"
                  onClick={() => handleNavClick(item.id)}
                >
                  <button
                    suppressHydrationWarning
                    className={`rounded-lg px-2 lg:px-3 py-2 text-xs lg:text-sm font-bold transition-all duration-200 block cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'text-accent-cyan bg-accent-cyan/10 shadow-[0_0_12px_rgba(0,251,255,0.2)] border border-accent-cyan/30'
                        : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-900/5 dark:hover:bg-white/10'
                    }`}
                  >
                    {t(`nav.${item.key}`)}
                  </button>
                </RevealInteractive>
              );
            })}
          </div>

          {/* ═══ ACTIONS (CV, Language, Theme) — visible from md (768px) ═══ */}
          <div className="hidden md:flex items-center gap-2 lg:gap-3 xl:gap-4 pl-2">
            {/* CV Download */}
            <RevealInteractive radiusClass="rounded-lg" className="light-teal-spotlight">
              <a
                href="/Mohamed_Khaled_CV.pdf"
                download="Mohamed_Khaled_CV.pdf"
                className="flex items-center justify-center gap-2 px-3 lg:px-4 py-1.5 lg:py-2 text-[11px] lg:text-sm font-bold rounded-lg border border-accent-cyan/40 text-accent-cyan hover:bg-accent-cyan/10 hover:border-accent-cyan/70 hover:shadow-[0_0_15px_rgb(var(--accent-cyan)_/_0.25)] transition-all duration-300 w-full h-full cursor-pointer whitespace-nowrap"
              >
                <Download className="w-4 h-4 flex-shrink-0" />
                <span suppressHydrationWarning className="inline">{t('nav.downloadCV')}</span>
              </a>
            </RevealInteractive>

            {/* Desktop Header Controls (Language & Theme) */}
            <HeaderControls isMobile={false} />
          </div>

          {/* ═══ MOBILE/TABLET LAYOUT ═══ */}
          <div className="flex md:hidden items-center flex-1 min-w-0">
            <div className="hidden min-[376px]:block flex-1" />

            {/* CV Download */}
            <div className="hidden min-[376px]:flex flex-shrink-0 items-center justify-center px-2">
              <a
                href="/Mohamed_Khaled_CV.pdf"
                download="Mohamed_Khaled_CV.pdf"
                className="flex items-center justify-center gap-1.5 px-3 py-1.5 text-[10px] min-[425px]:text-[11px] font-bold rounded-lg border border-accent-cyan/40 text-accent-cyan hover:bg-accent-cyan/10 hover:border-accent-cyan/70 transition-all duration-300 cursor-pointer whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5 flex-shrink-0" />
                <span suppressHydrationWarning>{t('nav.downloadCV')}</span>
              </a>
            </div>

            {/* Mobile Header Controls & Hamburger */}
            <div className="flex items-center gap-2 ml-auto min-[376px]:ml-0 min-[376px]:flex-1 min-[376px]:justify-end">
              <HeaderControls isMobile={true} />
              <button
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle Navigation Menu"
                className="text-secondary hover:text-primary p-1.5 cursor-pointer"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* ═══ COLLAPSED MENU DROPDOWN (Animated) ═══ */}
      <AnimatePresence>
        {isOpen && (
          <m.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="md:hidden bg-background border-b border-white/5 overflow-hidden"
          >
            <div className="px-6 pt-2 pb-5 space-y-2">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.key}
                    type="button"
                    suppressHydrationWarning
                    onClick={() => handleNavClick(item.id)}
                    className={`block w-full text-left px-3 py-2 rounded-md font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'text-accent-cyan bg-accent-cyan/10 border border-accent-cyan/30'
                        : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-transparent'
                    }`}
                  >
                    {t(`nav.${item.key}`)}
                  </button>
                );
              })}
              
              {/* Mobile CV Download */}
              <div className="min-[376px]:hidden mt-4">
                <a
                  href="/Mohamed_Khaled_CV.pdf"
                  download="Mohamed_Khaled_CV.pdf"
                  className="flex items-center justify-center gap-2 w-full text-left px-3 py-2 rounded-md font-medium transition-colors border border-accent-cyan/40 text-accent-cyan hover:bg-accent-cyan/10 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span suppressHydrationWarning>{t('nav.downloadCV')}</span>
                </a>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </nav>
  );
};