import React from 'react';
import { ArrowRight, Github, Handshake, Instagram, MapPin, Sparkles } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

interface HeroProps {
  onInviteWorkExchange: () => void;
}

const MARQUEE_ITEMS = [
  'Founder · FreshRush.in',
  'Founder · Travoxa AI',
  'Traveller & Creator',
  'Barter / Work Exchange',
  'Freelance Websites & Apps',
  'Restaurant POS & Billing',
  'Google Play Publisher',
  'KRYZE Luxury Fashion',
  'Yepplo Service Apartments',
  '@aditya.traveltech',
  'Budge Budge Alert',
];

export const Hero: React.FC<HeroProps> = ({ onInviteWorkExchange }) => {
  const { siteConfig: SITE_CONFIG, projects } = useSiteData();
  const playStoreCount = projects.filter((p) =>
    p.links.some((l) => l.kind === 'playstore')
  ).length;

  const stats = [
    { value: '02', label: 'Startups Founded' },
    { value: String(playStoreCount).padStart(2, '0'), label: 'Play Store Apps' },
    { value: `${String(projects.length).padStart(2, '0')}+`, label: 'Live Products' },
    { value: 'IN', label: 'Travelling India' },
  ];
  return (
    <section
      id="top"
      className="relative min-h-[100svh] w-full flex flex-col justify-between bg-obsidian-grid overflow-x-clip pt-28 sm:pt-32 lg:pt-36"
    >
      {/* Subtle cinematic aurora light orbs */}
      <div className="pointer-events-none absolute -top-24 -left-32 w-[460px] h-[460px] rounded-full bg-[#F5C576]/[0.11] blur-[120px] animate-float-slow" />
      <div className="pointer-events-none absolute top-20 -right-40 w-[520px] h-[520px] rounded-full bg-[#10B981]/[0.09] blur-[140px]" />
      <div className="pointer-events-none absolute bottom-10 left-1/3 w-[380px] h-[380px] rounded-full bg-[#6366F1]/[0.07] blur-[130px]" />

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 w-full flex-1 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center w-full pb-12 sm:pb-16">
          {/* Left copy — crystal-clear, zero confusion */}
          <div className="lg:col-span-7 xl:col-span-8 animate-fade-in">
            {/* Live status chip */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.12] backdrop-blur-md mb-7">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
              <span className="text-xs font-medium text-zinc-200 tracking-wide">
                Traveller · Freelancer · Startup Founder
              </span>
              <span className="hidden sm:inline-flex items-center gap-1 pl-2 border-l border-white/15 font-mono-tech text-[10px] text-[#F5C576]">
                <MapPin className="w-3 h-3" />
                KOLKATA
              </span>
            </div>

            {/* Clear human headline */}
            <h1 className="text-[2.65rem] sm:text-[4.15rem] lg:text-[4.95rem] xl:text-[5.5rem] font-bold tracking-[-0.04em] leading-[0.98] mb-6">
              <span className="text-silver-gradient">Startup founder,</span>
              <br />
              <span className="text-white">traveller &amp; </span>
              <span className="font-editorial italic font-normal text-gold-gradient tracking-[-0.01em]">
                freelance builder.
              </span>
            </h1>

            <p className="text-[15px] sm:text-lg text-zinc-400 max-w-xl leading-relaxed mb-8 font-normal">
              I&apos;m <strong className="text-white font-semibold">Aditya Pathak</strong> — building my own startups (<strong className="text-zinc-200 font-medium">FreshRush</strong> &amp; <strong className="text-zinc-200 font-medium">Travoxa AI</strong>) while travelling across India. I help businesses grow with websites, apps, POS billing, and barter collaborations.
            </p>

            {/* Clean CTAs + Instagram */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 mb-10 sm:mb-12">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 min-h-[50px] px-7 py-3.5 rounded-full bg-white text-[#07080B] text-sm font-semibold hover:bg-[#F5C576] transition-all duration-200 shadow-[0_0_40px_rgba(245,197,118,0.18)] hover:-translate-y-0.5"
              >
                <span>See My Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onInviteWorkExchange}
                className="inline-flex items-center justify-center gap-2 min-h-[50px] px-6 py-3.5 rounded-full bg-white/[0.04] border border-white/[0.14] text-zinc-100 text-sm font-medium hover:bg-white/[0.09] hover:border-[#F5C576]/50 transition-all duration-200 backdrop-blur-md"
              >
                <Handshake className="w-4 h-4 text-[#F5C576]" />
                <span>Barter / Work Exchange</span>
              </button>

              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[50px] px-5 py-3.5 rounded-full bg-white/[0.03] border border-white/[0.1] text-zinc-300 text-sm font-medium hover:border-pink-400/50 hover:text-white transition-all duration-200"
              >
                <Instagram className="w-4 h-4 text-pink-400" />
                <span>@{SITE_CONFIG.instagramHandle}</span>
              </a>

              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="inline-flex items-center justify-center gap-2 min-h-[50px] px-4 py-3.5 rounded-full bg-white/[0.03] border border-white/[0.1] text-zinc-300 text-sm font-medium hover:border-white/40 hover:text-white transition-all duration-200"
              >
                <Github className="w-4 h-4" />
                <span className="sm:hidden">GitHub</span>
              </a>
            </div>

            {/* Clean mono stats strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-xl pt-6 border-t border-white/[0.08]">
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="font-mono-tech text-2xl sm:text-[1.7rem] font-medium text-white tracking-tight">
                    {s.value}
                  </p>
                  <p className="text-[11px] sm:text-xs text-zinc-500 mt-0.5">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Bento Real Portrait Card (Darjeeling) */}
          <div className="lg:col-span-5 xl:col-span-4 flex justify-center lg:justify-end">
            <div className="w-full max-w-[320px] sm:max-w-[360px] glass-bento rounded-3xl p-3 sm:p-3.5 transition-all duration-500 hover:-translate-y-1">
              <div className="relative rounded-2xl overflow-hidden aspect-[3/4] bg-[#10131A]">
                <img
                  src={SITE_CONFIG.portraitImage}
                  alt="Aditya Pathak enjoying chai overlooking misty mountains"
                  className="w-full h-full object-cover object-[50%_18%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07080B]/88 via-transparent to-transparent" />

                <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-[#0B0E14]/82 backdrop-blur-xl border border-white/[0.12] p-3.5 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-white truncate">Aditya Pathak</p>
                    <p className="font-mono-tech text-[10px] text-zinc-300 truncate mt-0.5">
                      Founder · Traveller · Creator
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

      {/* Marquee strip */}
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
