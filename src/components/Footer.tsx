import React from 'react';
import { ArrowRight, ArrowUpRight, Mail, MapPin, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteData';

export const Footer: React.FC = () => {
  const whatsappHref = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    SITE_CONFIG.whatsappPrefill
  )}`;

  return (
    <footer className="bg-[#071510] text-[#F3EFE6]">
      {/* Winding mountain road CTA banner */}
      <div className="relative py-20 sm:py-28 lg:py-32 overflow-x-clip">
        <img
          src="/images/cta-road-bg.jpg"
          alt="Winding mountain road through misty pine forest"
          className="absolute inset-0 w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071611]/95 via-[#0B1F18]/72 to-[#071611]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071510] via-transparent to-[#071510]/35" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10">
          <div className="max-w-xl">
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-[4rem] leading-[1.06] text-[#F5F1E8] mb-5">
              Good work.
              <br />
              <span className="italic text-[#DFC28C] font-normal">Great journeys.</span>
            </h2>

            <p className="text-sm sm:text-base text-[#D3D9CF] leading-relaxed mb-8 max-w-md">
              A project to build, a story to tell, or a place to explore. Let&apos;s see where it takes us.
            </p>

            <div className="flex flex-wrap items-center gap-6">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#D2B47C] text-[#0B1D17] text-sm font-semibold hover:bg-[#E5CFA0] transition-all shadow-lg hover:-translate-y-0.5"
              >
                <span>Let&apos;s create something</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#EFEAE0] border-b border-[#EFEAE0]/35 pb-1 hover:text-[#DFC28C] hover:border-[#DFC28C] transition-colors"
              >
                <span>Explore my work</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main 4-column footer */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <a href="#top" className="font-editorial text-2xl sm:text-3xl inline-block mb-4">
              <span className="font-semibold text-[#F5F1E8]">{SITE_CONFIG.brandFirst}</span>{' '}
              <span className="italic text-[#DFC28C] font-normal">{SITE_CONFIG.brandLast}.</span>
            </a>

            <p className="text-sm text-[#B7C2BA] leading-relaxed max-w-xs mb-6">
              Traveller, creator and digital problem solver — building on the road.
            </p>

            <div className="flex items-center gap-2 text-xs text-[#C6CFC7] mb-3">
              <MapPin className="w-3.5 h-3.5 text-[#D2B47C]" />
              <span className="uppercase tracking-[0.14em]">{SITE_CONFIG.currentCity}</span>
              <span className="text-white/25">|</span>
              <span>On the road</span>
            </div>

            <div className="flex items-center gap-2 text-xs text-[#B7C2BA]">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>{SITE_CONFIG.statusText}</span>
            </div>
          </div>

          {/* Explore */}
          <div className="lg:col-span-2">
            <h4 className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#D2B47C] mb-5">
              Explore
            </h4>
            <ul className="space-y-3 text-sm text-[#CFD5CC]">
              {[
                { label: 'Projects', href: '#projects' },
                { label: 'Journeys', href: '#journeys' },
                { label: 'Services', href: '#services' },
                { label: 'Work Exchange', href: '#work-exchange' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="inline-flex items-center gap-1.5 hover:text-[#DFC28C] transition-colors group"
                  >
                    <span>{link.label}</span>
                    <ArrowRight className="w-3 h-3 opacity-55 group-hover:translate-x-0.5 transition-transform" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* What I Do */}
          <div className="lg:col-span-3">
            <h4 className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#D2B47C] mb-5">
              What I Do
            </h4>
            <ul className="space-y-3 text-sm text-[#CFD5CC]">
              {[
                'Website Development',
                'Digital Marketing',
                'Social Media Management',
                'Meta Ads',
                'Graphic Design',
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#services"
                    className="inline-flex items-center gap-1.5 hover:text-[#DFC28C] transition-colors group"
                  >
                    <span>{item}</span>
                    <ArrowRight className="w-3 h-3 opacity-55 group-hover:translate-x-0.5 transition-transform" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Stay Connected */}
          <div className="lg:col-span-3">
            <h4 className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#D2B47C] mb-5">
              Stay Connected
            </h4>

            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="inline-flex items-center gap-2 text-sm text-[#E5E0D5] hover:text-[#DFC28C] transition-colors mb-5 break-all"
            >
              <Mail className="w-4 h-4 text-[#D2B47C] shrink-0" />
              <span>{SITE_CONFIG.email}</span>
            </a>

            <div className="flex flex-wrap gap-2.5 mb-4">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 text-xs font-medium text-[#EFEAE0] hover:border-[#D2B47C] hover:text-[#DFC28C] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#D2B47C]" />
                <span>Chat on WhatsApp</span>
              </a>

              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 text-xs font-medium text-[#EFEAE0] hover:border-[#D2B47C] hover:text-[#DFC28C] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#D2B47C]" />
                <span>Email Me</span>
              </a>
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#D2B47C] text-[#0B1D17] text-xs font-semibold hover:bg-[#E5CFA0] transition-colors"
            >
              <span>Send an enquiry</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/[0.07]">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#8E9C93]">
            <p>© {new Date().getFullYear()} {SITE_CONFIG.fullName}. All rights reserved.</p>
            <p>Crafted with curiosity — on the road across India.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
