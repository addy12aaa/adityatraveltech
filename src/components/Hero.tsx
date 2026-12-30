import React from 'react';
import { ArrowRight, Handshake } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteData';

interface HeroProps {
  onInviteWorkExchange: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onInviteWorkExchange }) => {
  return (
    <section
      id="top"
      className="relative min-h-screen w-full flex items-center overflow-hidden bg-[#0B1D17] pt-28 pb-20 lg:pt-24 lg:pb-16"
    >
      {/* Background image */}
      <img
        src="/images/hero-train.jpg"
        alt="Vintage steam train crossing misty mountain viaduct"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-65 scale-[1.02]"
      />
      {/* Deep emerald gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0B1E18]/92 via-[#10261F]/72 to-[#0B1E18]/55" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B1D17] via-transparent to-[#0B1D17]/40" />

      {/* Subtle golden travel route line */}
      <svg
        viewBox="0 0 1440 280"
        fill="none"
        className="pointer-events-none absolute left-0 right-0 bottom-12 w-full opacity-40"
        preserveAspectRatio="none"
      >
        <path
          d="M-40 220 C 260 150, 560 210, 880 120 S 1260 80, 1480 40"
          stroke="#D2B47C"
          strokeWidth="1.2"
          strokeDasharray="4 5"
        />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left copy */}
        <div className="lg:col-span-7 xl:col-span-8">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#0F261F]/80 border border-[#D2B47C]/30 backdrop-blur-sm mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D2B47C] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#D2B47C]" />
            </span>
            <span className="text-xs sm:text-[13px] font-medium text-[#EFEAE0] tracking-wide">
              {SITE_CONFIG.statusText}
            </span>
          </div>

          <p className="text-xs sm:text-[13px] font-medium tracking-[0.28em] uppercase text-[#C9BDA6] mb-5">
            {SITE_CONFIG.roleLine}
          </p>

          <h1 className="font-display-serif text-[3.1rem] sm:text-[4.4rem] lg:text-[5.2rem] xl:text-[5.8rem] leading-[1.03] tracking-[-0.015em] text-[#F5F1E8] mb-7">
            I&apos;m a Traveller,
            <br />
            Creator &amp; Digital
            <br />
            Problem Solver.
          </h1>

          <p className="text-base sm:text-lg text-[#D5D8CE] max-w-xl leading-relaxed mb-9 font-light">
            {SITE_CONFIG.heroSubtitle}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#D2B47C] text-[#0B1D17] text-sm font-semibold hover:bg-[#E2C896] transition-all duration-200 shadow-lg shadow-black/25 hover:-translate-y-0.5"
            >
              <span>Explore My Work</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={onInviteWorkExchange}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#0E241D]/75 border border-[#F3EFE6]/25 text-[#F3EFE6] text-sm font-medium hover:border-[#D2B47C]/70 hover:text-[#E5CFA0] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5"
            >
              <Handshake className="w-4 h-4 text-[#D2B47C]" />
              <span>Invite Me for Work Exchange</span>
            </button>
          </div>
        </div>

        {/* Right framed portrait */}
        <div className="lg:col-span-5 xl:col-span-4 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[330px] sm:max-w-[360px]">
            {/* Outer subtle frame border offset */}
            <div className="absolute -inset-3 rounded-2xl border border-[#D2B47C]/25 pointer-events-none" />
            <div className="relative rounded-xl overflow-hidden shadow-2xl shadow-black/50 border-4 border-[#F4EFE4]/95 bg-[#122921] aspect-[3/4]">
              <img
                src={SITE_CONFIG.portraitImage}
                alt="Aditya Pathak enjoying chai overlooking misty mountains"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1D17]/35 via-transparent to-transparent pointer-events-none" />
            </div>
            {/* Subtle location tag */}
            <div className="hidden sm:flex items-center gap-2 absolute -bottom-5 -left-5 bg-[#0E241D]/95 border border-[#D2B47C]/30 backdrop-blur-md px-4 py-2 rounded-full shadow-xl">
              <span className="w-2 h-2 rounded-full bg-[#D2B47C]" />
              <span className="text-[11px] uppercase tracking-[0.16em] text-[#EFEAE0] font-medium">
                Building on the road
              </span>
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
