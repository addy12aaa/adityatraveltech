import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, MapPin, Mountain, X } from 'lucide-react';
import { DIARY_MOMENTS, DiaryMoment } from '../data/siteData';

export const TravelDiary: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(1);
  const [selectedMoment, setSelectedMoment] = useState<DiaryMoment | null>(null);
  const [stepPx, setStepPx] = useState(280);
  const touchStartX = useRef<number | null>(null);

  const count = DIARY_MOMENTS.length;
  const goPrev = () => setActiveIndex((prev) => (prev - 1 + count) % count);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % count);

  useEffect(() => {
    const updateStep = () => {
      const w = window.innerWidth;
      if (w < 480) setStepPx(110);
      else if (w < 768) setStepPx(175);
      else if (w < 1024) setStepPx(235);
      else setStepPx(295);
    };
    updateStep();
    window.addEventListener('resize', updateStep);
    return () => window.removeEventListener('resize', updateStep);
  }, []);

  const getOffset = (index: number) => {
    let diff = index - activeIndex;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    return diff;
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (dx > 40) goPrev();
    else if (dx < -40) goNext();
    touchStartX.current = null;
  };

  return (
    <section id="diary" className="relative py-20 sm:py-28 lg:py-32 overflow-x-clip bg-[#0B1D17]">
      {/* Background image */}
      <img
        src="/images/diary-bg.jpg"
        alt="Misty pine mountains"
        className="absolute inset-0 w-full h-full object-cover opacity-52"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B1D17] via-[#0E241D]/65 to-[#0B1D17]" />

      {/* Decorative route curve */}
      <svg
        viewBox="0 0 600 180"
        fill="none"
        className="hidden lg:block pointer-events-none absolute right-12 top-24 w-[440px] opacity-60"
      >
        <path
          d="M20 140 C 160 120, 260 55, 380 40 C 460 30, 520 25, 570 20"
          stroke="#D2B47C"
          strokeWidth="1.2"
          strokeDasharray="3 4"
        />
        <circle cx="20" cy="140" r="4" fill="#D2B47C" />
        <circle cx="570" cy="20" r="4" fill="#D2B47C" />
        <path d="M405 32 L430 6 L450 28 L472 2 L498 30 L520 12 L542 32" stroke="#E5CFA0" strokeWidth="1" opacity="0.55" />
      </svg>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <div className="max-w-xl mb-12 sm:mb-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-px w-8 bg-[#D2B47C]/60" />
            <span className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#D2B47C]">
              Travel Diary
            </span>
            <span className="h-px w-8 bg-[#D2B47C]/60" />
          </div>

          <h2 className="font-editorial text-4xl sm:text-5xl lg:text-[3.75rem] leading-[1.06] text-[#F4F0E7]">
            Some Moments
            <br />
            <span className="italic text-[#DFC28C] font-normal">Captured.</span>
          </h2>

          <svg viewBox="0 0 210 18" fill="none" className="w-44 sm:w-48 mt-2 mb-5">
            <path d="M2 12 C 60 15, 130 12, 198 7" stroke="#D2B47C" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M188 3 L200 7 L190 13" stroke="#D2B47C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>

          <p className="text-sm sm:text-base text-[#CBD1C8] leading-relaxed max-w-md">
            Frames picked up on the road — mountain railways, misty valleys and slow mornings. Swipe or tap arrows to browse.
          </p>
        </div>

        {/* Touch-enabled 3D Fan / Coverflow Carousel */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative h-[290px] sm:h-[380px] lg:h-[420px] flex items-center justify-center perspective-[1400px] mb-10 sm:mb-12 touch-pan-y select-none overflow-x-clip"
        >
          {DIARY_MOMENTS.map((moment, idx) => {
            const offset = getOffset(idx);
            const absOffset = Math.abs(offset);
            const isActive = offset === 0;
            const visible = absOffset <= 2;

            const translateX = offset * stepPx;
            const rotateY = offset * -14;
            const scale = isActive ? 1 : absOffset === 1 ? 0.82 : 0.68;
            const opacity = isActive ? 1 : absOffset === 1 ? 0.55 : absOffset === 2 ? 0.2 : 0;
            const zIndex = 30 - absOffset * 10;

            return (
              <div
                key={moment.id}
                onClick={() => (isActive ? setSelectedMoment(moment) : setActiveIndex(idx))}
                style={{
                  transform: `translateX(${translateX}px) scale(${scale}) rotateY(${rotateY}deg)`,
                  opacity: visible ? opacity : 0,
                  zIndex,
                  pointerEvents: visible ? 'auto' : 'none',
                }}
                className={`absolute w-[84vw] max-w-[330px] sm:w-[440px] sm:max-w-none md:w-[520px] h-[255px] sm:h-[330px] md:h-[360px] rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 ease-out shadow-2xl ${
                  isActive
                    ? 'border-2 border-[#D2B47C]/90 shadow-[0_25px_70px_-15px_rgba(0,0,0,0.88)]'
                    : 'border border-white/15'
                }`}
              >
                <img
                  src={moment.image}
                  alt={moment.title}
                  className="w-full h-full object-cover"
                  draggable={false}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#081511]/92 via-[#081511]/20 to-transparent" />

                <div
                  className={`absolute bottom-0 left-0 right-0 p-4 sm:p-6 md:p-7 flex items-end justify-between gap-3 transition-opacity duration-300 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <Mountain className="w-4 h-4 text-[#DFC28C] shrink-0" />
                      <h3 className="font-editorial text-lg sm:text-2xl text-[#F5F1E8] font-medium truncate">
                        {moment.title}
                      </h3>
                    </div>
                    <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#D2B47C]/90 pl-6 truncate">
                      {moment.subtitle}
                    </p>
                  </div>

                  <span className="shrink-0 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#D2B47C] text-[#0B1D17] flex items-center justify-center hover:bg-[#E5CFA0] transition-colors shadow-lg">
                    <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Carousel controls */}
        <div className="flex flex-col items-center gap-7">
          <div className="flex items-center gap-4 sm:gap-5">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous moment"
              className="w-11 h-11 rounded-full border border-[#F3EFE6]/25 bg-[#0D211B]/80 flex items-center justify-center text-[#F3EFE6] hover:border-[#D2B47C] hover:text-[#D2B47C] active:scale-95 transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2">
              {DIARY_MOMENTS.map((m, idx) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View moment ${m.title}`}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === activeIndex ? 'w-8 bg-[#D2B47C]' : 'w-2 bg-[#F3EFE6]/30 hover:bg-[#F3EFE6]/60'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next moment"
              className="w-11 h-11 rounded-full border border-[#F3EFE6]/25 bg-[#0D211B]/80 flex items-center justify-center text-[#F3EFE6] hover:border-[#D2B47C] hover:text-[#D2B47C] active:scale-95 transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <a
            href="#journeys"
            className="inline-flex items-center gap-2.5 min-h-[44px] px-7 py-3 rounded-full border border-[#F3EFE6]/25 bg-[#0E241D]/65 text-sm font-medium text-[#F3EFE6] hover:border-[#D2B47C] hover:text-[#DFC28C] transition-colors"
          >
            <span>View All Journeys</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Lightbox modal */}
      {selectedMoment && (
        <div
          className="fixed inset-0 z-50 bg-black/82 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fade-in"
          onClick={() => setSelectedMoment(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90svh] overflow-y-auto rounded-2xl bg-[#0E241D] border border-[#D2B47C]/35 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedMoment(null)}
              aria-label="Close modal"
              className="absolute top-3.5 right-3.5 z-10 w-10 h-10 rounded-full bg-black/65 border border-white/20 text-white flex items-center justify-center hover:bg-[#D2B47C] hover:text-[#0B1D17] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="aspect-[16/10] w-full overflow-hidden">
              <img
                src={selectedMoment.image}
                alt={selectedMoment.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-5 sm:p-8">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#D2B47C] mb-2">
                {selectedMoment.subtitle}
              </p>
              <h3 className="font-editorial text-2xl sm:text-3xl text-[#F5F1E8] mb-3">
                {selectedMoment.title}
              </h3>
              <p className="text-sm sm:text-base text-[#CFD5CC] leading-relaxed mb-6">
                {selectedMoment.caption}
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#A8B5AD] border-t border-white/10 pt-4">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#D2B47C]" />
                  {selectedMoment.location}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
