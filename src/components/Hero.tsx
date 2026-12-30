import React from 'react';
import { ArrowRight, ArrowUpRight, Handshake, MapPin, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteData';

interface HeroProps {
  onInviteWorkExchange: () => void;
}

const MARQUEE_ITEMS = [
  'FreshRush.in',
  'Google Play Publisher',
  'Travoxa AI App',
  'Musafir Cafe POS',
  'Restaurant Billing Systems',
  'Budge Budge Alert',
  'React Native & Next.js',
  'TypeScript',
  'Meta Ads & Growth',
];

const STATS = [
  { value: '07', label: 'Live Products' },
  { value: '03', label: 'Play Store Apps' },
  { value: '04', label: 'FreshRush Suite' },
  { value: 'POS', label: 'Billing Ready' },
];

export const Hero: React.FC<HeroProps> = ({ onInviteWorkExchange }) => {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] w-full flex flex-col justify-between bg-obsidian-grid overflow-x-clip pt-28 sm:pt-32 lg:pt-36"
    >
      {/* Ambient cinematic aurora light orbs */}
      <div className="pointer-events-none absolute -top-24 -left-32 w-[460px] h-[460px] rounded-full bg-[#F5C576]/[0.11] blur-[120px] animate-float-slow" />
      <div className="pointer-events-none absolute top-20 -right-40 w-[520px] h-[520px] rounded-full bg-[#10B981]/[0.09] blur-[140px]" />
      <div className="pointer-events-none absolute bottom-10 left-1/3 w-[380px] h-[380px] rounded-full bg-[#6366F1]/[0.07] blur-[130px]" />

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 w-full flex-1 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center w-full pb-12 sm:pb-16">
          {/* Left copy */}
          <div className="lg:col-span-7 xl:col-span-8 animate-fade-in">
            {/* Status chip */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.12] backdrop-blur-md mb-7">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span className="text-xs font-medium text-zinc-200 tracking-wide">
                Available for projects &amp; work exchange
              </span>
              <span className="hidden sm:inline-flex items-center gap-1 pl-2 border-l border-white/15 font-mono-tech text-[10px] text-[#F5C576]">
                <MapPin className="w-3 h-3" />
                KOLKATA
              </span>
            </div>

            {/* Monumental headline */}
            <h1 className="text-[2.65rem] sm:text-[4.2rem] lg:text-[5rem] xl:text-[5.6rem] font-bold tracking-[-0.04em] leading-[0.98] mb-6">
              <span className="text-silver-gradient">Building real apps,</span>
              <br />
              <span className="text-white">platforms &amp; </span>
              <span className="font-editorial italic font-normal text-gold-gradient tracking-[-0.01em]">
                POS systems.
              </span>
            </h1>

            <p className="text-[15px] sm:text-lg text-zinc-400 max-w-xl leading-relaxed mb-8 font-normal">
              I&apos;m <strong className="text-zinc-100 font-semibold">Aditya Pathak</strong> — a full-stack builder, Google Play Store publisher, and traveller shipping hyperlocal delivery suites, AI travel apps, and restaurant billing consoles.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 mb-10 sm:mb-12">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 min-h-[50px] px-7 py-3.5 rounded-full bg-white text-[#07080B] text-sm font-semibold hover:bg-[#F5C576] transition-all duration-200 shadow-[0_0_40px_rgba(245,197,118,0.18)] hover:-translate-y-0.5"
              >
                <span>View Shipped Work</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onInviteWorkExchange}
                className="inline-flex items-center justify-center gap-2 min-h-[50px] px-7 py-3.5 rounded-full bg-white/[0.04] border border-white/[0.14] text-zinc-100 text-sm font-medium hover:bg-white/[0.09] hover:border-[#F5C576]/50 transition-all duration-200 backdrop-blur-md"
              >
                <Handshake className="w-4 h-4 text-[#F5C576]" />
                <span>Work Exchange</span>
              </button>

              <a
                href="#contact"
                className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium text-zinc-400 hover:text-white transition-colors px-3"
              >
                <span>Book a call</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            {/* Clean mono stats strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-xl pt-6 border-t border-white/[0.08]">
              {STATS.map((s) => (
                <div key={s.label}>
                  <p className="font-mono-tech text-2xl sm:text-[1.7rem] font-medium text-white tracking-tight">
                    {s.value}
                  </p>
                  <p className="text-[11px] sm:text-xs text-zinc-500 mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Bento Portrait Card */}
          <div className="lg:col-span-5 xl:col-span-4 flex justify-center lg:justify-end">
            <div className="w-full max-w-[320px] sm:max-w-[360px] glass-bento rounded-3xl p-3 sm:p-3.5 transition-all duration-500 hover:-translate-y-1">
              <div className="relative rounded-2xl overflow-hidden aspect-[3/4] bg-[#10131A]">
                <img
                  src={SITE_CONFIG.portraitImage}
                  alt="Aditya Pathak — builder and traveller"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07080B]/85 via-transparent to-transparent" />

                {/* Floating overlay identity card */}
                <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-[#0B0E14]/82 backdrop-blur-xl border border-white/[0.12] p-3.5 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-white truncate">Aditya Pathak Apps</p>
                    <p className="font-mono-tech text-[10px] text-zinc-400 truncate mt-0.5">
                      Google Play · Live Web
                    </p>
                  </div>
                  <span className="shrink-0 w-8 h-8 rounded-full bg-[#F5C576]/15 border border-[#F5C576]/40 text-[#F5C576] flex items-center justify-center">
                    <Sparkles className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* World-class subtle infinite marquee strip */}
      <div className="relative z-10 border-y border-white/[0.07] bg-[#0B0D12]/80 backdrop-blur-md overflow-hidden py-3.5">
        <div className="animate-marquee items-center gap-10">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-3 font-mono-tech text-xs sm:text-[13px] tracking-wide text-zinc-400 whitespace-nowrap"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#F5C576]/75" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
