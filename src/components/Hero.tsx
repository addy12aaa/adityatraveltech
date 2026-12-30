import React from 'react';
import { ArrowRight, CheckCircle2, Handshake } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteData';

interface HeroProps {
  onInviteWorkExchange: () => void;
}

const CREDENTIALS = [
  { value: '7+', label: 'Live Products' },
  { value: '3', label: 'Play Store Apps' },
  { value: '4-App', label: 'Delivery Suite' },
  { value: 'POS', label: 'Billing Systems' },
];

export const Hero: React.FC<HeroProps> = ({ onInviteWorkExchange }) => {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] w-full flex items-center overflow-x-clip bg-[#0B1D17] pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-24 lg:pb-16"
    >
      {/* Background image */}
      <img
        src="/images/hero-train.jpg"
        alt="Vintage steam train crossing misty mountain viaduct"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-62 scale-[1.03]"
      />
      {/* Cinematic layered gradients */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#081712]/94 via-[#0E241D]/74 to-[#081712]/58" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B1D17] via-transparent to-[#0B1D17]/45" />

      {/* Subtle golden travel route line */}
      <svg
        viewBox="0 0 1440 280"
        fill="none"
        className="pointer-events-none absolute left-0 right-0 bottom-10 w-full opacity-35"
        preserveAspectRatio="none"
      >
        <path
          d="M-40 220 C 260 150, 560 210, 880 120 S 1260 80, 1480 40"
          stroke="#D2B47C"
          strokeWidth="1.2"
          strokeDasharray="4 5"
        />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left copy */}
        <div className="lg:col-span-7 xl:col-span-8 animate-fade-in">
          <div className="inline-flex items-center gap-2.5 px-3.5 sm:px-4 py-1.5 rounded-full bg-[#0F261F]/85 border border-[#D2B47C]/35 backdrop-blur-md mb-6 sm:mb-8 shadow-lg">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span className="text-xs sm:text-[13px] font-medium text-[#EFEAE0] tracking-wide">
              {SITE_CONFIG.statusText}
            </span>
          </div>

          <p className="text-[11px] sm:text-[13px] font-medium tracking-[0.26em] uppercase text-[#DFC28C] mb-4 sm:mb-5">
            {SITE_CONFIG.roleLine}
          </p>

          <h1 className="font-display-serif text-[2.75rem] xs:text-[3.1rem] sm:text-[4.4rem] lg:text-[5.15rem] xl:text-[5.75rem] leading-[1.03] tracking-[-0.015em] text-[#F5F1E8] mb-5 sm:mb-7">
            I&apos;m a Traveller,
            <br />
            Creator &amp; Digital
            <br />
            <span className="italic text-[#DFC28C]">Problem Solver.</span>
          </h1>

          <p className="text-[15px] sm:text-lg text-[#D5D8CE] max-w-xl leading-relaxed mb-7 sm:mb-9 font-light">
            {SITE_CONFIG.heroSubtitle}
          </p>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-4 mb-10 sm:mb-12">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3.5 rounded-full bg-[#D2B47C] text-[#0B1D17] text-sm font-semibold hover:bg-[#E5CFA0] transition-all duration-200 shadow-xl shadow-black/25 hover:-translate-y-0.5 glow-gold-soft"
            >
              <span>Explore Live Projects</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={onInviteWorkExchange}
              className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3.5 rounded-full bg-[#0E241D]/80 border border-[#F3EFE6]/25 text-[#F3EFE6] text-sm font-medium hover:border-[#D2B47C]/70 hover:text-[#DFC28C] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5"
            >
              <Handshake className="w-4 h-4 text-[#D2B47C]" />
              <span>Work Exchange</span>
            </button>
          </div>

          {/* High-credibility live proof strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-xl pt-6 border-t border-white/12">
            {CREDENTIALS.map((stat) => (
              <div key={stat.label} className="min-w-0">
                <p className="font-editorial text-xl sm:text-2xl font-semibold text-[#F5F1E8] tabular-nums leading-tight">
                  {stat.value}
                </p>
                <p className="text-[11px] sm:text-xs text-[#AEB9B1] mt-0.5 truncate">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right framed portrait */}
        <div className="lg:col-span-5 xl:col-span-4 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[290px] sm:max-w-[340px] lg:max-w-[360px]">
            {/* Outer architectural gold corner frame */}
            <div className="hidden sm:block absolute -inset-3 rounded-2xl border border-[#D2B47C]/25 pointer-events-none" />
            <div className="relative rounded-2xl overflow-hidden shadow-[0_30px_70px_-15px_rgba(0,0,0,0.75)] border-[3px] border-[#F4EFE4]/95 bg-[#122921] aspect-[3/4]">
              <img
                src={SITE_CONFIG.portraitImage}
                alt="Aditya Pathak enjoying chai overlooking misty mountains"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1D17]/55 via-transparent to-transparent pointer-events-none" />

              {/* Safe inside-frame location badge — zero overflow on small phones */}
              <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 bg-[#0B1E17]/88 border border-[#D2B47C]/35 backdrop-blur-md px-3.5 py-2.5 rounded-xl shadow-xl">
                <div className="flex items-center gap-2 min-w-0">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#D2B47C] shrink-0" />
                  <span className="text-[11px] uppercase tracking-[0.14em] text-[#EFEAE0] font-medium truncate">
                    Shipping on the road
                  </span>
                </div>
                <span className="text-[10px] font-semibold text-[#DFC28C] shrink-0">IN</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#diary"
        aria-label="Scroll to Travel Diary"
        className="hidden md:flex flex-col items-center gap-2 absolute bottom-6 left-1/2 -translate-x-1/2 text-[#D2B47C]/80 hover:text-[#E5CFA0] transition-colors"
      >
        <div className="w-5 h-8 rounded-full border border-[#D2B47C]/45 flex justify-center pt-1.5">
          <span className="w-1 h-1.5 rounded-full bg-[#D2B47C] animate-bounce" />
        </div>
      </a>
    </section>
  );
};
