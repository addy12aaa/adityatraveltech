import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Handshake,
  Laptop,
  Megaphone,
  Palette,
  Play,
  Settings,
  Video,
  X,
} from 'lucide-react';
import { WORK_EXCHANGE_PILLARS } from '../data/siteData';

const PILLAR_ICONS = {
  laptop: Laptop,
  video: Video,
  megaphone: Megaphone,
  palette: Palette,
  settings: Settings,
};

interface WorkExchangeProps {
  onInviteWorkExchange: () => void;
}

export const WorkExchange: React.FC<WorkExchangeProps> = ({ onInviteWorkExchange }) => {
  const [showHowItWorks, setShowHowItWorks] = useState(false);

  useEffect(() => {
    if (!showHowItWorks) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowHowItWorks(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [showHowItWorks]);

  return (
    <section id="work-exchange" className="relative py-24 sm:py-32 bg-obsidian-dots overflow-x-clip border-t border-white/[0.06]">
      <div className="pointer-events-none absolute right-10 top-10 w-[400px] h-[400px] rounded-full bg-[#F5C576]/[0.08] blur-[140px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="glass-bento rounded-3xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 p-7 sm:p-10 lg:p-14">
              <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#F5C576] mb-4">
                <Handshake className="w-3.5 h-3.5" />
                <span>// Work Exchange &amp; Collab</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.05] text-white mb-4">
                Hosting travellers?{' '}
                <span className="font-editorial italic font-normal text-gold-gradient">
                  Let&apos;s barter &amp; trade skills.
                </span>
              </h2>

              <p className="text-sm sm:text-base text-zinc-400 leading-relaxed mb-8 max-w-lg">
                As a real traveller &amp; freelancer, I partner with hostels, homestays, cafes, and retreats — trading websites, reels, DSLR photography, Google Maps setup, or POS billing for a mutually agreed stay experience.
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
                <button
                  type="button"
                  onClick={onInviteWorkExchange}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-full bg-white text-[#07080B] text-sm font-semibold hover:bg-[#F5C576] transition-colors shadow-lg"
                >
                  <Handshake className="w-4 h-4" />
                  <span>Invite Me</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => setShowHowItWorks(true)}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 rounded-full bg-white/[0.05] border border-white/[0.14] text-zinc-100 text-sm font-medium hover:border-[#F5C576]/60 hover:text-[#F5C576] transition-colors"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>How It Works</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 relative min-h-[300px] sm:min-h-[360px] h-full">
              <img
                src="/images/real/aditya-camera.jpg"
                alt="Aditya Pathak shooting real content with Nikon DSLR"
                loading="lazy"
                className="w-full h-full object-cover object-[50%_20%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#0B0D12]/80 via-transparent to-transparent" />
            </div>
          </div>

          {/* 5-column support strip */}
          <div className="border-t border-white/[0.07] bg-black/25 px-6 sm:px-10 py-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {WORK_EXCHANGE_PILLARS.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.icon];
              return (
                <div
                  key={pillar.label}
                  className="flex items-center gap-2.5 text-xs text-zinc-300"
                >
                  <Icon className="w-4 h-4 text-[#F5C576] shrink-0" />
                  <span>{pillar.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* How It Works Modal */}
      {showHowItWorks && (
        <div
          className="fixed inset-0 z-50 bg-black/82 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setShowHowItWorks(false)}
        >
          <div
            className="relative w-full max-w-lg rounded-2xl bg-[#0D1017] border border-white/[0.12] p-6 sm:p-8 text-zinc-100 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowHowItWorks(false)}
              aria-label="Close modal"
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#F5C576] hover:text-[#07080B] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#F5C576] mb-2">
              // Simple 3-Step Flow
            </p>
            <h3 className="text-2xl font-bold text-white mb-6">How Work Exchange Works</h3>

            <div className="space-y-5 mb-7">
              {[
                {
                  step: '01',
                  title: 'Share your property or idea',
                  desc: 'Send your location, dates, and what digital, content, or marketing help you need.',
                },
                {
                  step: '02',
                  title: 'Agree on clear deliverables',
                  desc: 'We lock scope upfront — website refresh, reels, Google Maps setup, or ads — and stay terms.',
                },
                {
                  step: '03',
                  title: 'Collaborate & ship real assets',
                  desc: 'I join on-site or kick off remotely and leave you with lasting, high-converting digital tools.',
                },
              ].map((item) => (
                <div key={item.step} className="flex gap-4">
                  <span className="shrink-0 w-9 h-9 rounded-full border border-[#F5C576]/35 bg-[#F5C576]/10 flex items-center justify-center font-mono-tech text-xs text-[#F5C576]">
                    {item.step}
                  </span>
                  <div>
                    <h4 className="font-semibold text-sm sm:text-base text-white mb-1">{item.title}</h4>
                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                setShowHowItWorks(false);
                onInviteWorkExchange();
              }}
              className="w-full inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-full bg-white text-[#07080B] text-sm font-semibold hover:bg-[#F5C576] transition-colors"
            >
              <span>Send Work Exchange Invite</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
