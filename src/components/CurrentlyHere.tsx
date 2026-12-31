import React from 'react';
import { ArrowRight, Compass, Handshake, Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

interface CurrentlyHereProps {
  onInviteClick: () => void;
}

export const CurrentlyHere: React.FC<CurrentlyHereProps> = ({ onInviteClick }) => {
  const { siteConfig: SITE_CONFIG } = useSiteData();
  const whatsappHref = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    SITE_CONFIG.whatsappPrefill
  )}`;

  return (
    <section className="relative py-24 sm:py-32 bg-obsidian-grid overflow-x-clip border-t border-white/[0.06]">
      <div className="pointer-events-none absolute -left-24 top-1/2 w-[380px] h-[380px] rounded-full bg-[#F5C576]/[0.08] blur-[130px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="glass-bento rounded-3xl p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Kolkata + Creator Camera Photo Bento */}
            <div className="lg:col-span-6 grid grid-cols-12 gap-3 sm:gap-4">
              <div className="col-span-7 rounded-2xl overflow-hidden aspect-[4/3] border border-white/10">
                <img
                  src="/images/kolkata-howrah.jpg"
                  alt="Howrah Bridge and Hooghly River ferry in Kolkata"
                  loading="lazy"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="col-span-5 rounded-2xl overflow-hidden aspect-[3/4] sm:aspect-auto border border-white/10">
                <img
                  src="/images/real/aditya-camera.jpg"
                  alt="Aditya Pathak capturing real visuals with Nikon DSLR"
                  loading="lazy"
                  className="w-full h-full object-cover object-[50%_18%] hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            {/* Right Info */}
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <span className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#F5C576]">
                  <MapPin className="w-3.5 h-3.5" />
                  Currently Based In
                </span>

                <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-xs font-medium text-emerald-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Available Now
                </span>
              </div>

              <h2 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-bold tracking-[-0.035em] text-white leading-none mb-3">
                {SITE_CONFIG.currentCity}
              </h2>

              <p className="text-sm sm:text-base text-zinc-400 mb-6 flex items-center gap-2">
                <Compass className="w-4 h-4 text-[#F5C576]" />
                {SITE_CONFIG.currentLocationDetail} · Remote Worldwide
              </p>

              <p className="text-sm text-zinc-300 leading-relaxed mb-8 border-t border-white/[0.08] pt-5">
                Available for freelance websites, Play Store app development, restaurant POS billing systems, Meta ads, and on-site work exchanges across India.
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                <a
                  href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-full bg-white/[0.05] border border-white/[0.12] text-zinc-100 text-sm font-medium hover:border-[#F5C576]/60 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#F5C576]" />
                  <span>Call Me</span>
                </a>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-full bg-white/[0.05] border border-white/[0.12] text-zinc-100 text-sm font-medium hover:border-emerald-400/60 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  <span>WhatsApp</span>
                </a>

                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-full bg-white/[0.05] border border-white/[0.12] text-zinc-100 text-sm font-medium hover:border-pink-400/60 transition-colors"
                >
                  <Instagram className="w-4 h-4 text-pink-400" />
                  <span>Instagram</span>
                </a>

                <button
                  type="button"
                  onClick={onInviteClick}
                  className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-2.5 rounded-full bg-white text-[#07080B] text-sm font-semibold hover:bg-[#F5C576] transition-colors shadow-lg"
                >
                  <Handshake className="w-4 h-4" />
                  <span>Invite Me</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
