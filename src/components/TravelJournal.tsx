import React, { useState } from 'react';
import { ArrowRight, BookOpen, Calendar, Clock, Compass, MapPin, X } from 'lucide-react';
import { JOURNEY_STORIES, JourneyStory } from '../data/siteData';

export const TravelJournal: React.FC = () => {
  const [activeStory, setActiveStory] = useState<JourneyStory | null>(null);

  return (
    <section id="journeys" className="relative py-24 sm:py-32 bg-[#0B1D17] overflow-hidden">
      {/* Dramatic Himalayan Sunrise Background */}
      <img
        src="/images/journal-bg.jpg"
        alt="Traveller overlooking sunrise Himalayan valley"
        className="absolute inset-0 w-full h-full object-cover opacity-55"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0A1C16]/94 via-[#0C2019]/75 to-[#0A1C16]/50" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B1D17] via-transparent to-[#0B1D17]/65" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10">
        {/* Intro Header */}
        <div className="max-w-xl mb-14">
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

          <p className="text-sm sm:text-base text-[#D4DACF] leading-relaxed mb-7 max-w-md">
            Real travel stories and experiences from my journeys across India.
          </p>

          <button
            type="button"
            onClick={() => setActiveStory(JOURNEY_STORIES[0])}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#D2B47C] text-[#0B1D17] text-sm font-semibold hover:bg-[#E5CFA0] transition-colors shadow-lg"
          >
            <BookOpen className="w-4 h-4" />
            <span>Read Featured Story</span>
          </button>
        </div>

        {/* Real Story Cards Grid (replacing empty placeholder!) */}
        <div className="border-t border-white/15 pt-10 grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {JOURNEY_STORIES.map((story) => (
            <article
              key={story.id}
              onClick={() => setActiveStory(story)}
              className="group rounded-2xl overflow-hidden bg-[#0E241D]/80 backdrop-blur-md border border-[#D2B47C]/18 hover:border-[#D2B47C]/55 transition-all duration-300 cursor-pointer flex flex-col hover:-translate-y-1 shadow-xl"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={story.image}
                  alt={story.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1D17]/80 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#0B1D17]/85 border border-[#D2B47C]/35 text-[10px] font-semibold tracking-[0.16em] uppercase text-[#DFC28C]">
                  {story.tag}
                </span>
              </div>

              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-3 text-xs text-[#AEB9B1] mb-3">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#D2B47C]" />
                    {story.location}
                  </span>
                  <span>·</span>
                  <span>{story.readTime}</span>
                </div>

                <h3 className="font-editorial text-xl text-[#F5F1E8] group-hover:text-[#DFC28C] transition-colors mb-2.5 leading-snug">
                  {story.title}
                </h3>

                <p className="text-sm text-[#C1CBC3] leading-relaxed mb-5 line-clamp-3">
                  {story.excerpt}
                </p>

                <div className="mt-auto inline-flex items-center gap-2 text-xs font-semibold text-[#D2B47C] group-hover:gap-3 transition-all">
                  <span>Read Story</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom centered CTA */}
        <div className="flex justify-center">
          <a
            href="#diary"
            className="inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-[#D2B47C] text-[#0B1D17] text-sm font-semibold hover:bg-[#E5CFA0] transition-colors shadow-xl"
          >
            <BookOpen className="w-4 h-4" />
            <span>Explore Travel Gallery</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Story Reader Modal */}
      {activeStory && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fade-in"
          onClick={() => setActiveStory(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl bg-[#0E241D] border border-[#D2B47C]/35 text-[#F3EFE6] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveStory(null)}
              aria-label="Close story"
              className="sticky top-4 float-right mr-4 z-20 w-9 h-9 rounded-full bg-black/60 border border-white/20 text-white flex items-center justify-center hover:bg-[#D2B47C] hover:text-[#0B1D17] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="aspect-[16/9] w-full overflow-hidden">
              <img
                src={activeStory.image}
                alt={activeStory.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8">
              <span className="inline-block text-[10px] font-semibold tracking-[0.22em] uppercase text-[#D2B47C] mb-2">
                {activeStory.tag}
              </span>
              <h3 className="font-editorial text-2xl sm:text-3xl text-[#F5F1E8] mb-3">
                {activeStory.title}
              </h3>

              <div className="flex flex-wrap items-center gap-4 text-xs text-[#AEB9B1] border-b border-white/10 pb-4 mb-6">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#D2B47C]" />
                  {activeStory.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#D2B47C]" />
                  {activeStory.date}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#D2B47C]" />
                  {activeStory.readTime}
                </span>
              </div>

              <div className="space-y-4 text-sm sm:text-base text-[#D6DBD1] leading-relaxed mb-7">
                {activeStory.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <div className="rounded-xl bg-[#0A1A14] border border-[#D2B47C]/20 p-5">
                <h4 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D2B47C] mb-3">
                  Journey Highlights
                </h4>
                <ul className="space-y-2 text-sm text-[#EFEAE0]">
                  {activeStory.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D2B47C]" />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
