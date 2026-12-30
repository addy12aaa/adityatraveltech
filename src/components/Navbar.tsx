import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

const NAV_LINKS = [
  { label: 'Work', href: '#projects' },
  { label: 'Stack', href: '#toolkit' },
  { label: 'Services', href: '#services' },
  { label: 'Diary', href: '#diary' },
  { label: 'Exchange', href: '#work-exchange' },
];

export const Navbar: React.FC = () => {
  const { siteConfig: SITE_CONFIG } = useSiteData();
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 32);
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
        scrolled ? 'pt-2.5 sm:pt-3' : 'pt-4 sm:pt-5'
      } px-4 sm:px-6`}
    >
      {/* Razor-thin amber progress bar */}
      <div
        className="fixed top-0 left-0 h-[2px] bg-gradient-to-r from-[#F5C576] via-[#FFF3D1] to-[#10B981] transition-[width] duration-100 pointer-events-none z-50"
        style={{ width: `${progress}%` }}
      />

      <nav className="mx-auto max-w-5xl rounded-full bg-[#0D1017]/82 backdrop-blur-2xl border border-white/[0.1] shadow-[0_12px_40px_rgba(0,0,0,0.65)] px-4 sm:px-6 py-2 sm:py-2.5 flex items-center justify-between gap-4">
        {/* Brand */}
        <a
          href="#top"
          className="flex items-center gap-2.5 whitespace-nowrap group pl-1"
        >
          <span className="w-7 h-7 rounded-full bg-gradient-to-br from-[#F5C576] to-[#B77D28] text-[#07080B] font-bold text-xs flex items-center justify-center shadow-lg">
            AP
          </span>
          <span className="font-semibold tracking-tight text-sm sm:text-[15px] text-white">
            {SITE_CONFIG.brandFirst}{' '}
            <span className="text-zinc-400 font-normal group-hover:text-[#F5C576] transition-colors">
              {SITE_CONFIG.brandLast}
            </span>
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3.5 py-1.5 rounded-full text-[13px] font-medium text-zinc-400 hover:text-white hover:bg-white/[0.06] transition-all"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white text-[#07080B] text-[13px] font-semibold hover:bg-[#F5C576] transition-colors shadow"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/[0.06] border border-white/10 text-zinc-200 hover:text-[#F5C576] transition-colors"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </nav>

      {/* Mobile full-screen glass drawer */}
      {mobileOpen && (
        <div
          className="md:hidden fixed inset-0 top-[70px] z-40 bg-[#07080B]/97 backdrop-blur-2xl flex flex-col justify-between px-6 py-8 animate-fade-in"
          onClick={() => setMobileOpen(false)}
        >
          <div className="space-y-1" onClick={(e) => e.stopPropagation()}>
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.25em] text-[#F5C576] mb-4 px-2">
              // Navigation
            </p>
            {NAV_LINKS.map((link, i) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between py-4 px-2 border-b border-white/[0.08] text-2xl font-medium tracking-tight text-white hover:text-[#F5C576] transition-colors"
              >
                <span>{link.label}</span>
                <span className="font-mono-tech text-xs text-zinc-500">0{i + 1}</span>
              </a>
            ))}
          </div>

          <div className="space-y-3 pb-safe" onClick={(e) => e.stopPropagation()}>
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-full bg-white text-[#07080B] text-sm font-semibold shadow-xl"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <p className="text-center font-mono-tech text-[11px] text-zinc-500">
              {SITE_CONFIG.statusText} · {SITE_CONFIG.currentCity}
            </p>
          </div>
        </div>
      )}
    </header>
  );
};
