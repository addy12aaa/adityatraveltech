import React from 'react';
import { ArrowRight, ArrowUpRight, Instagram, Mail, MapPin, MessageCircle } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

interface FooterProps {
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAdmin }) => {
  const { siteConfig: SITE_CONFIG } = useSiteData();
  const whatsappHref = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    SITE_CONFIG.whatsappPrefill
  )}`;

  return (
    <footer className="bg-[#050608] text-zinc-200 border-t border-white/[0.07]">
      {/* Monumental closing CTA */}
      <div className="relative overflow-x-clip py-20 sm:py-28">
        <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-0 w-[640px] h-[260px] rounded-full bg-[#F5C576]/[0.08] blur-[140px]" />

        <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 text-center">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.26em] text-[#F5C576] mb-4">
            // Next Step
          </p>
          <h2 className="text-4xl sm:text-6xl lg:text-[4.5rem] font-bold tracking-[-0.04em] leading-[1.02] text-white mb-5">
            Good work.{' '}
            <span className="font-editorial italic font-normal text-gold-gradient">
              Great journeys.
            </span>
          </h2>
          <p className="text-sm sm:text-lg text-zinc-400 max-w-xl mx-auto mb-9 leading-relaxed">
            A website to launch, an Android app to publish, a restaurant POS to deploy, or a stay to collaborate on. Let&apos;s build it.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 min-h-[50px] px-8 py-3.5 rounded-full bg-white text-[#07080B] text-sm font-semibold hover:bg-[#F5C576] transition-all shadow-xl"
            >
              <span>Let&apos;s create something</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 min-h-[50px] px-7 py-3.5 rounded-full bg-white/[0.05] border border-white/[0.14] text-sm font-medium text-white hover:border-[#F5C576]/60 hover:text-[#F5C576] transition-all"
            >
              <span>View Live Projects</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Clean 4-column footer */}
      <div className="border-t border-white/[0.07]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <a href="#top" className="flex items-center gap-2.5 mb-4">
              <span className="w-7 h-7 rounded-full bg-gradient-to-br from-[#F5C576] to-[#B77D28] text-[#07080B] font-bold text-xs flex items-center justify-center">
                AP
              </span>
              <span className="font-semibold text-lg text-white">
                {SITE_CONFIG.brandFirst}{' '}
                <span className="text-zinc-400 font-normal">{SITE_CONFIG.brandLast}</span>
              </span>
            </a>

            <p className="text-sm text-zinc-400 leading-relaxed max-w-xs mb-5">
              Full-stack builder, Google Play Store publisher, and traveller shipping real products from the road.
            </p>

            <div className="flex items-center gap-2 font-mono-tech text-[11px] text-zinc-400">
              <MapPin className="w-3.5 h-3.5 text-[#F5C576]" />
              <span>{SITE_CONFIG.currentCity} · Remote</span>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h4 className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#F5C576] mb-4">
              Navigate
            </h4>
            <ul className="space-y-2.5 text-sm text-zinc-400">
              {[
                { label: 'Work', href: '#projects' },
                { label: 'Services', href: '#services' },
                { label: 'Stack', href: '#toolkit' },
                { label: 'Diary', href: '#diary' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#F5C576] mb-4">
              Live Products
            </h4>
            <ul className="space-y-2.5 text-sm text-zinc-400">
              <li>
                <a href="https://freshrush.in" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                  FreshRush.in ↗
                </a>
              </li>
              <li>
                <a href="https://play.google.com/store/apps/details?id=com.freshrush.customer" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                  FreshRush App ↗
                </a>
              </li>
              <li>
                <a href="https://travoxa.vercel.app" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                  Travoxa Website ↗
                </a>
              </li>
              <li>
                <a href="https://play.google.com/store/apps/details?id=com.travoxa.app" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                  Travoxa AI App ↗
                </a>
              </li>
              <li>
                <a href="https://musafircafe.vercel.app" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                  Musafir Cafe + POS ↗
                </a>
              </li>
              <li>
                <a href="https://budge-budge-college-alert.vercel.app" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                  Budge Budge Alert ↗
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#F5C576] mb-4">
              Connect
            </h4>

            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="inline-flex items-center gap-2 text-sm text-zinc-300 hover:text-[#F5C576] transition-colors mb-4 break-all"
            >
              <Mail className="w-4 h-4 text-[#F5C576] shrink-0" />
              <span>{SITE_CONFIG.email}</span>
            </a>

            <div className="flex flex-wrap gap-2">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.05] border border-white/[0.12] text-xs font-medium text-white hover:border-emerald-400/60 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                <span>WhatsApp</span>
              </a>
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.05] border border-white/[0.12] text-xs font-medium text-white hover:border-pink-400/60 transition-colors"
              >
                <Instagram className="w-3.5 h-3.5 text-pink-400" />
                <span>Instagram</span>
              </a>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.05] border border-white/[0.12] text-xs font-medium text-white hover:border-[#F5C576]/60 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#F5C576]" />
                <span>Email</span>
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/[0.06]">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-zinc-500">
            <p>© {new Date().getFullYear()} {SITE_CONFIG.fullName}. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <p className="font-mono-tech text-[11px]">Built with React · TypeScript · Vercel</p>
              <button
                type="button"
                onClick={onOpenAdmin}
                className="font-mono-tech text-[11px] text-zinc-600 hover:text-[#F5C576] transition-colors"
              >
                Admin
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
