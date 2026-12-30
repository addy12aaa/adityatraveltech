import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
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
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0C211B]/95 backdrop-blur-md border-b border-[#D2B47C]/15 py-3 shadow-xl shadow-black/20'
          : 'bg-transparent pt-5 pb-3'
      }`}
    >
      <div className={`mx-auto px-5 sm:px-8 transition-all duration-300 ${scrolled ? 'max-w-7xl' : 'max-w-fit'}`}>
        <nav
          className={`flex items-center justify-between gap-8 sm:gap-12 transition-all duration-300 ${
            scrolled
              ? 'w-full'
              : 'rounded-full bg-[#0F261F]/90 backdrop-blur-md border border-[#D2B47C]/20 px-6 sm:px-8 py-3 shadow-2xl shadow-black/40'
          }`}
        >
          <a
            href="#top"
            className="font-editorial text-xl sm:text-2xl tracking-tight whitespace-nowrap group"
          >
            <span className="font-semibold text-[#F3EFE6]">{SITE_CONFIG.brandFirst}</span>{' '}
            <span className="font-normal text-[#D2B47C] group-hover:text-[#E5CFA0] transition-colors">
              {SITE_CONFIG.brandLast}
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-7 lg:gap-9">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#E5E0D5]/85 hover:text-[#D2B47C] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center p-1.5 rounded-full text-[#F3EFE6] hover:text-[#D2B47C] transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>

        {/* Mobile menu dropdown */}
        {mobileOpen && (
          <div className="md:hidden mt-3 rounded-2xl bg-[#0D221C]/95 backdrop-blur-lg border border-[#D2B47C]/20 p-5 shadow-2xl animate-fade-in">
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-2 px-3 rounded-lg text-sm font-medium text-[#F3EFE6] hover:bg-[#1A392F] hover:text-[#D2B47C] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
