import React, { useEffect, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteData';

const NAV_LINKS = [
  { label: 'Projects', href: '#projects' },
  { label: 'Journeys', href: '#journeys' },
  { label: 'Services', href: '#services' },
  { label: 'Work Exchange', href: '#work-exchange' },
  { label: 'Contact', href: '#contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 36);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0A1E17]/95 backdrop-blur-xl border-b border-[#D2B47C]/15 py-2.5 shadow-2xl shadow-black/30'
          : 'bg-transparent pt-3.5 sm:pt-5 pb-2'
      }`}
    >
      {/* Ultra-thin gold reading progress bar */}
      <div
        className="absolute top-0 left-0 h-[2px] bg-gradient-to-r from-[#C4A062] via-[#E5CFA0] to-[#D2B47C] transition-[width] duration-100 pointer-events-none"
        style={{ width: `${progress}%` }}
      />

      <div
        className={`mx-auto px-4 sm:px-8 transition-all duration-300 ${
          scrolled ? 'max-w-7xl' : 'max-w-fit w-full sm:w-auto'
        }`}
      >
        <nav
          className={`flex items-center justify-between gap-6 sm:gap-10 lg:gap-12 transition-all duration-300 ${
            scrolled
              ? 'w-full'
              : 'rounded-full bg-[#0E241D]/90 backdrop-blur-xl border border-[#D2B47C]/25 px-5 sm:px-8 py-2.5 sm:py-3 shadow-2xl shadow-black/45'
          }`}
        >
          <a
            href="#top"
            className="font-editorial text-lg sm:text-2xl tracking-tight whitespace-nowrap group flex items-baseline gap-1"
          >
            <span className="font-semibold text-[#F5F1E8]">{SITE_CONFIG.brandFirst}</span>
            <span className="font-normal text-[#DFC28C] group-hover:text-[#F0DCAC] transition-colors">
              {SITE_CONFIG.brandLast}
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-[13px] lg:text-sm font-medium text-[#E5E0D5]/85 hover:text-[#DFC28C] transition-colors whitespace-nowrap py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-[1.5px] after:bg-[#D2B47C] hover:after:w-full after:transition-all after:duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/5 border border-white/10 text-[#F3EFE6] hover:border-[#D2B47C]/50 hover:text-[#DFC28C] transition-colors"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>
      </div>

      {/* Full-screen polished mobile navigation drawer */}
      {mobileOpen && (
        <div
          className="md:hidden fixed inset-0 top-[68px] z-40 bg-[#071410]/96 backdrop-blur-2xl flex flex-col justify-between px-6 py-8 animate-fade-in"
          onClick={() => setMobileOpen(false)}
        >
          <div className="space-y-2" onClick={(e) => e.stopPropagation()}>
            <p className="text-[10px] font-semibold tracking-[0.26em] uppercase text-[#D2B47C] mb-4 px-2">
              Navigate
            </p>
            {NAV_LINKS.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between py-4 px-3 rounded-xl border-b border-white/10 text-xl font-editorial text-[#F5F1E8] hover:bg-[#132C24] hover:text-[#DFC28C] transition-colors"
              >
                <span>{link.label}</span>
                <span className="text-xs font-sans text-[#D2B47C]/70">0{i + 1}</span>
              </a>
            ))}
          </div>

          <div className="space-y-4 pb-safe" onClick={(e) => e.stopPropagation()}>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-full bg-[#D2B47C] text-[#0B1D17] text-sm font-semibold shadow-xl"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <p className="text-center text-xs text-[#9BA89F]">
              {SITE_CONFIG.statusText} · {SITE_CONFIG.currentCity}
            </p>
          </div>
        </div>
      )}
    </header>
  );
};
