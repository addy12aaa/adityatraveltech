import React, { useState } from 'react';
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

  return (
    <section id="work-exchange" className="relative overflow-hidden bg-[#0B1D17]">
      {/* Main hero band */}
      <div className="relative py-28 sm:py-36">
        <img
          src="/images/work-exchange-bg.jpg"
          alt="Himalayan wooden cabin veranda at sunrise with lantern and laptop"
          className="absolute inset-0 w-full h-full object-cover opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#081712]/94 via-[#0B1F18]/72 to-[#0B1D17]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1D17] via-transparent to-[#0B1D17]/40" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10">
          <div className="max-w-xl">
            <div className="flex items-center gap-2.5 text-[11px] font-medium tracking-[0.24em] uppercase text-[#D2B47C] mb-5">
              <span>Work Exchange</span>
              <Handshake className="w-3.5 h-3.5" />
              <span>Volunteer</span>
            </div>

            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-[3.75rem] leading-[1.06] text-[#F5F1E8] mb-3">
              Hosting
              <br />
              Travellers? Let&apos;s
              <br />
              <span className="italic text-[#DFC28C] font-normal">Trade Skills.</span>
            </h2>

            <svg viewBox="0 0 210 14" fill="none" className="w-48 mb-6">
              <path d="M2 10 C 65 4, 140 4, 206 9" stroke="#D2B47C" strokeWidth="1.6" strokeLinecap="round" />
            </svg>

            <p className="text-sm sm:text-base text-[#D7DBD2] leading-relaxed mb-9 max-w-md">
              I offer digital skills — website improvements, social media support, marketing creatives or other agreed deliverables — in exchange for a mutually agreed experience.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onInviteWorkExchange}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#D2B47C] text-[#0B1D17] text-sm font-semibold hover:bg-[#E5CFA0] transition-all shadow-lg hover:-translate-y-0.5"
              >
                <Handshake className="w-4 h-4" />
                <span>Invite Me for Work Exchange</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setShowHowItWorks(true)}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#0C2019]/75 border border-[#F3EFE6]/25 text-[#F3EFE6] text-sm font-medium hover:border-[#D2B47C] hover:text-[#DFC28C] backdrop-blur-sm transition-all"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>How It Works</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 5-column support strip */}
      <div className="relative z-10 border-t border-white/10 bg-[#0A1B15]/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 py-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
          {WORK_EXCHANGE_PILLARS.map((pillar) => {
            const Icon = PILLAR_ICONS[pillar.icon];
            return (
              <div
                key={pillar.label}
                className="flex items-center justify-center sm:justify-start gap-2.5 text-xs sm:text-[13px] text-[#E5E0D5]"
              >
                <Icon className="w-4 h-4 text-[#D2B47C] shrink-0" />
                <span>{pillar.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* How It Works Modal */}
      {showHowItWorks && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setShowHowItWorks(false)}
        >
          <div
            className="relative w-full max-w-lg rounded-2xl bg-[#0E241D] border border-[#D2B47C]/35 p-7 sm:p-8 text-[#F3EFE6] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowHowItWorks(false)}
              aria-label="Close modal"
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-[#D2B47C] hover:text-[#0B1D17] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#D2B47C] mb-2">
              Simple Process
            </p>
            <h3 className="font-editorial text-2xl sm:text-3xl mb-6">How Work Exchange Works</h3>

            <div className="space-y-5 mb-7">
              {[
                {
                  step: '01',
                  title: 'Share your property or idea',
                  desc: 'Send your location, dates, and what kind of digital, content or marketing help you need.',
                },
                {
                  step: '02',
                  title: 'Agree on clear deliverables',
                  desc: 'We align on scope—such as a website refresh, reels, GMB optimization or ad setup—and stay terms upfront.',
                },
                {
                  step: '03',
                  title: 'Collaborate & ship real results',
                  desc: 'I come on-site or start remotely, deliver the agreed work cleanly, and leave you with lasting digital assets.',
                },
              ].map((item) => (
                <div key={item.step} className="flex gap-4">
                  <span className="shrink-0 w-9 h-9 rounded-full border border-[#D2B47C]/40 bg-[#D2B47C]/10 flex items-center justify-center text-xs font-semibold text-[#DFC28C]">
                    {item.step}
                  </span>
                  <div>
                    <h4 className="font-medium text-sm sm:text-base text-[#F5F1E8] mb-1">
                      {item.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-[#B8C4BC] leading-relaxed">{item.desc}</p>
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
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#D2B47C] text-[#0B1D17] text-sm font-semibold hover:bg-[#E5CFA0] transition-colors"
            >
              <span>Send a Work Exchange Invite</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
