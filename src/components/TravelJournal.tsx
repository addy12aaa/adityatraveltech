import React from 'react';
import { ArrowRight, Compass } from 'lucide-react';

export const TravelJournal: React.FC = () => {
  return (
    <section id="journeys" className="relative py-20 sm:py-24 bg-obsidian-grid overflow-x-clip border-t border-white/[0.06]">
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="glass-bento rounded-3xl p-7 sm:p-10 lg:p-12 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#F5C576] mb-3">
              <Compass className="w-3.5 h-3.5" />
              <span>// Travel Journal</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mb-2.5">
              Stories from{' '}
              <span className="font-editorial italic font-normal text-gold-gradient">the road.</span>
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              Journeys are being written — check back soon for real field notes from building products across India.
            </p>
          </div>

          <a
            href="#projects"
            className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-full bg-white/[0.06] border border-white/[0.14] text-sm font-medium text-white hover:border-[#F5C576] hover:text-[#F5C576] transition-colors shrink-0 self-start md:self-auto"
          >
            <span>Explore Live Work</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
