import React from 'react';
import {
  ArrowRight,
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
import { SERVICES, ServiceItem } from '../data/siteData';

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
  return (
    <section id="services" className="relative py-20 sm:py-28 lg:py-32 bg-[#0B1D17] overflow-x-clip">
      {/* Golden peaks background */}
      <img
        src="/images/work-exchange-bg.jpg"
        alt="Sunlit Himalayan mountain peaks"
        className="absolute inset-0 w-full h-full object-cover opacity-35"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B1D17] via-[#0D211B]/72 to-[#0B1D17]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-[3.75rem] leading-[1.06] text-[#F5F1E8] mb-4">
              Good ideas, made <span className="italic text-[#DFC28C] font-normal">real.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#D2D7CE] leading-relaxed">
              Digital experiences, creative campaigns and tools that help businesses move forward.
            </p>
          </div>

          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-[#D2B47C]/40 bg-[#0E241D]/80 backdrop-blur-sm self-start md:self-auto">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#EFEAE0]">
              Open for Projects
            </span>
          </div>
        </div>

        {/* 3x3 Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.icon];
            return (
              <div
                key={service.number}
                className="group relative rounded-2xl overflow-hidden border border-[#D2B47C]/20 hover:border-[#D2B47C]/55 bg-[#0E241D] p-6 sm:p-7 flex flex-col min-h-[290px] transition-all duration-300 hover:-translate-y-1 shadow-xl"
              >
                {/* Subtle photographic backdrop */}
                <img
                  src={service.image}
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-30 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-[#0C211A]/94 via-[#0F271F]/86 to-[#0B1D17]/75" />

                <div className="relative z-10 flex flex-col flex-1">
                  <p className="text-[10px] font-semibold tracking-[0.22em] uppercase text-[#D2B47C] mb-4">
                    {service.number} · {service.category}
                  </p>

                  <Icon className="w-6 h-6 text-[#D2B47C]/90 mb-4" />

                  <h3 className="font-editorial text-[1.45rem] leading-snug text-[#F5F1E8] mb-2.5">
                    {service.title}
                  </h3>

                  <p className="text-xs sm:text-[13px] text-[#C8CFC6] leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Feature tags */}
                  <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                    {service.features.map((feat) => (
                      <span
                        key={feat}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#091913]/85 border border-white/15 text-[11px] text-[#EAE5D9]"
                      >
                        <Check className="w-3 h-3 text-[#D2B47C]" />
                        {feat}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="inline-flex items-center gap-2 self-start px-4 py-2 rounded-full border border-white/25 bg-[#0C2019]/75 text-xs font-medium text-[#F3EFE6] hover:bg-[#D2B47C] hover:text-[#0B1D17] hover:border-[#D2B47C] transition-all"
                  >
                    <span>Discuss a project</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
