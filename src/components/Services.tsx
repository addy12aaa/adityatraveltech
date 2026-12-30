import React from 'react';
import {
  ArrowUpRight,
  Check,
  Code2,
  Globe,
  Layers,
  MapPin,
  Megaphone,
  Monitor,
  Palette,
  Smartphone,
  Video,
} from 'lucide-react';
import { ServiceItem } from '../data/siteData';
import { useSiteData } from '../context/SiteDataContext';

const SERVICE_ICONS: Record<ServiceItem['icon'], React.ComponentType<{ className?: string }>> = {
  code: Code2,
  layers: Layers,
  megaphone: Megaphone,
  smartphone: Smartphone,
  mapPin: MapPin,
  video: Video,
  palette: Palette,
  monitor: Monitor,
  globe: Globe,
};

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  const { services: SERVICES } = useSiteData();
  return (
    <section id="services" className="relative py-24 sm:py-32 bg-obsidian-grid overflow-x-clip border-t border-white/[0.06]">
      <div className="pointer-events-none absolute right-0 top-1/3 w-[440px] h-[440px] rounded-full bg-[#10B981]/[0.07] blur-[140px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-2xl">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#F5C576] mb-3.5">
              // Capabilities — 02
            </p>
            <h2 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.035em] leading-[1.04] text-white">
              Good ideas, made{' '}
              <span className="font-editorial italic font-normal text-gold-gradient">real.</span>
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 mt-4 leading-relaxed max-w-lg">
              Websites, Android apps, POS billing consoles, Meta ads, and digital growth — built end-to-end with zero agency bloat.
            </p>
          </div>

          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 self-start md:self-auto">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-mono-tech text-[11px] tracking-[0.16em] uppercase text-emerald-300">
              Open for Projects
            </span>
          </div>
        </div>

        {/* Clean 3x3 Frosted Bento Service Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.icon];
            return (
              <div
                key={service.number}
                className="group glass-bento rounded-2xl p-6 sm:p-7 flex flex-col min-h-[270px] transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/[0.1] flex items-center justify-center text-[#F5C576] group-hover:bg-[#F5C576] group-hover:text-[#07080B] transition-all duration-300">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-mono-tech text-[11px] text-zinc-500">
                    {service.number} / {service.category}
                  </span>
                </div>

                <h3 className="text-xl font-semibold tracking-tight text-white mb-2 leading-snug group-hover:text-[#F5C576] transition-colors">
                  {service.title}
                </h3>

                <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                  {service.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-6 mt-auto">
                  {service.features.map((feat) => (
                    <span
                      key={feat}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[11px] text-zinc-300"
                    >
                      <Check className="w-3 h-3 text-[#F5C576]" />
                      {feat}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => onSelectService(service.title)}
                  className="inline-flex items-center justify-between w-full pt-4 border-t border-white/[0.07] text-xs font-semibold text-zinc-300 group-hover:text-white transition-colors"
                >
                  <span>Discuss a project</span>
                  <ArrowUpRight className="w-4 h-4 text-[#F5C576] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
