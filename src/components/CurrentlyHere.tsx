import React from 'react';
import { ArrowRight, Compass, Handshake, MapPin, MessageCircle, Mountain, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteData';

interface CurrentlyHereProps {
  onInviteClick: () => void;
}

export const CurrentlyHere: React.FC<CurrentlyHereProps> = ({ onInviteClick }) => {
  const whatsappHref = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    SITE_CONFIG.whatsappPrefill
  )}`;

  return (
    <section className="relative paper-texture text-[#0F261F] pt-20 sm:pt-28 lg:pt-32 pb-14 sm:pb-24 overflow-x-clip">
      {/* Faint compass watermark on left */}
      <Compass
        className="pointer-events-none hidden lg:block absolute -left-24 top-20 w-[340px] h-[340px] text-[#0F261F]/[0.045]"
        strokeWidth={0.8}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center">
          {/* Left polaroid collage */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-start">
            <div className="relative w-full max-w-[540px] pb-10">
              {/* Top tape */}
              <div className="polaroid-tape absolute -top-3.5 left-1/2 -translate-x-1/2 w-24 h-7 z-20 rotate-[1deg]" />

              {/* Main tilted polaroid: Howrah Bridge */}
              <div className="relative bg-white p-2.5 sm:p-4 pb-8 sm:pb-10 rounded-sm shadow-[0_22px_50px_-15px_rgba(11,29,23,0.28)] sm:-rotate-[2deg] transition-transform duration-500 hover:rotate-0">
                <div className="relative aspect-[16/10] overflow-hidden bg-[#EAE2D2]">
                  <img
                    src="/images/kolkata-howrah.jpg"
                    alt="Howrah Bridge and Hooghly River ferry in Kolkata"
                    className="w-full h-full object-cover"
                  />
                  {/* Subtle dotted route line with pin */}
                  <div className="hidden sm:flex items-center gap-1 absolute bottom-8 left-[47%] bg-[#D2B47C] text-[#0F261F] rounded-full p-1 shadow-md border border-white">
                    <MapPin className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>

              {/* Overlapping smaller polaroid: Victoria Memorial */}
              <div className="absolute -bottom-3 left-2 sm:-left-6 w-28 sm:w-40 bg-white p-1.5 sm:p-2 pb-4 sm:pb-5 shadow-[0_18px_35px_-12px_rgba(11,29,23,0.35)] -rotate-[4deg] sm:-rotate-[6deg] z-20">
                <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#C8BEAB] border border-[#9E9481] shadow-sm" />
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src="/images/kolkata-victoria.jpg"
                    alt="Victoria Memorial Kolkata"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Circular ON THE ROAD stamp */}
              <div className="hidden sm:flex flex-col items-center justify-center absolute -bottom-6 right-2 sm:right-6 w-24 h-24 rounded-full border border-[#0F261F]/25 bg-[#F4EFE4]/85 backdrop-blur-sm text-[#0F261F]/70 shadow-sm rotate-[8deg] z-20">
                <span className="text-[8px] font-semibold tracking-[0.26em] uppercase">On The Road</span>
                <Mountain className="w-5 h-5 my-1 text-[#0F261F]/65" strokeWidth={1.4} />
                <span className="text-[8px] font-semibold tracking-[0.26em] uppercase">India</span>
              </div>
            </div>
          </div>

          {/* Right location info */}
          <div className="lg:col-span-6 lg:pl-6">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.24em] uppercase text-[#A68247]">
                <MapPin className="w-3.5 h-3.5" />
                <span>Currently Here</span>
              </div>

              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0F261F] text-[#F3EFE6] text-xs font-medium shadow-md">
                <span className="w-2 h-2 rounded-full bg-[#D2B47C]" />
                <span>{SITE_CONFIG.statusText}</span>
              </div>
            </div>

            <h2 className="font-editorial text-5xl sm:text-6xl lg:text-[4.5rem] leading-none tracking-[0.02em] text-[#0E261E] mb-3">
              {SITE_CONFIG.currentCity}
            </h2>

            {/* Hand-drawn gold underline */}
            <svg viewBox="0 0 220 14" fill="none" className="w-52 mb-6">
              <path d="M2 10 C 65 4, 145 4, 215 8" stroke="#C9A96E" strokeWidth="2.5" strokeLinecap="round" />
            </svg>

            <div className="flex items-center gap-2 text-base text-[#2F453D] mb-7">
              <MapPin className="w-4 h-4 text-[#A68247]" />
              <span>{SITE_CONFIG.currentLocationDetail}</span>
            </div>

            <div className="border-t border-[#0F261F]/12 pt-6 mb-8">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#64736D] font-medium mb-1">
                <Compass className="w-3.5 h-3.5 text-[#A68247]" />
                <span>Open for</span>
              </div>
              <p className="text-lg font-medium text-[#112A22]">{SITE_CONFIG.openFor}</p>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <a
                href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, '')}`}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-full border border-[#0F261F]/20 bg-[#FAF7F0] text-[#0F261F] text-sm font-medium hover:border-[#C4A062] hover:bg-white transition-all shadow-sm"
              >
                <Phone className="w-4 h-4 text-[#A68247]" />
                <span>Call Me</span>
              </a>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-full border border-[#0F261F]/20 bg-[#FAF7F0] text-[#0F261F] text-sm font-medium hover:border-[#C4A062] hover:bg-white transition-all shadow-sm"
              >
                <MessageCircle className="w-4 h-4 text-[#A68247]" />
                <span>WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={onInviteClick}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 rounded-full bg-[#0F261F] text-[#F3EFE6] text-sm font-medium hover:bg-[#193A2F] transition-all shadow-md hover:-translate-y-0.5"
              >
                <Handshake className="w-4 h-4 text-[#D2B47C]" />
                <span>Invite Me</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Wide vintage sepia architectural sketch of Kolkata landmarks */}
        <div className="mt-16 sm:mt-20 flex justify-center">
          <div className="w-full max-w-5xl relative overflow-hidden rounded-xl">
            <img
              src="/images/kolkata-sketch.jpg"
              alt="Vintage ink sketch of Kolkata Howrah Bridge and Victoria Memorial"
              className="w-full h-auto max-h-[260px] object-contain mx-auto mix-blend-multiply opacity-90"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
