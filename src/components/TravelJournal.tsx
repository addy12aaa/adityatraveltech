import React from 'react';
import { ArrowRight, BookOpen, Compass } from 'lucide-react';

export const TravelJournal: React.FC = () => {
  return (
    <section id="journeys" className="relative py-28 sm:py-36 bg-[#0B1D17] overflow-hidden">
      {/* Dramatic Himalayan Sunrise Background */}
      <img
        src="/images/journal-bg.jpg"
        alt="Traveller overlooking sunrise Himalayan valley"
        className="absolute inset-0 w-full h-full object-cover opacity-58"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0A1C16]/94 via-[#0C2019]/72 to-[#0A1C16]/45" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B1D17] via-transparent to-[#0B1D17]/55" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10">
        <div className="max-w-xl mb-16">
          <div className="flex items-center gap-3 mb-4">
            <Compass className="w-4 h-4 text-[#D2B47C]" />
            <span className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#D2B47C]">
              Travel Journal
            </span>
            <span className="h-px w-10 bg-[#D2B47C]/50" />
          </div>

          <h2 className="font-editorial text-4xl sm:text-5xl lg:text-[3.75rem] leading-[1.06] text-[#F5F1E8] mb-5">
            Stories from
            <br />
            <span className="italic text-[#DFC28C] font-normal">the Road.</span>
          </h2>

          <p className="text-sm sm:text-base text-[#D4DACF] leading-relaxed mb-8 max-w-md">
            Real travel stories and experiences from my journeys across India.
          </p>

          <a
            href="#diary"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#D2B47C] text-[#0B1D17] text-sm font-semibold hover:bg-[#E5CFA0] transition-colors shadow-lg"
          >
            <BookOpen className="w-4 h-4" />
            <span>View Travel Diary</span>
          </a>
        </div>

        {/* Clean honest state — no fake demo stories */}
        <div className="border-y border-white/15 py-10 mb-14">
          <p className="text-sm sm:text-base text-[#CBD3CB]">
            Journeys are being written — check back soon.
          </p>
        </div>

        <div className="flex justify-center">
          <a
            href="#projects"
            className="inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-[#D2B47C] text-[#0B1D17] text-sm font-semibold hover:bg-[#E5CFA0] transition-colors shadow-xl"
          >
            <BookOpen className="w-4 h-4" />
            <span>Explore Real Projects</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
