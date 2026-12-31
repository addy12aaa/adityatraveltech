import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Instagram, MapPin, Mountain, X } from 'lucide-react';
import { DiaryMoment } from '../data/siteData';
import { useSiteData } from '../context/SiteDataContext';

export const TravelDiary: React.FC = () => {
  const { diaryMoments: DIARY_MOMENTS, siteConfig: SITE_CONFIG } = useSiteData();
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
      if (w < 480) setStepPx(125);
      else if (w < 768) setStepPx(190);
      else if (w < 1024) setStepPx(235);
      else setStepPx(275);
    };
    updateStep();
    window.addEventListener('resize', updateStep);
    return () => window.removeEventListener('resize', updateStep);
  }, []);

  useEffect(() => {
    if (!selectedMoment) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedMoment(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [selectedMoment]);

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
    <section id="diary" className="relative py-24 sm:py-32 bg-obsidian-dots overflow-x-clip border-t border-white/[0.06]">
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-xl">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#F5C576] mb-3.5">
              // Travel Diary — 04
            </p>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.04] text-white">
              Some moments{' '}
              <span className="font-editorial italic font-normal text-gold-gradient">captured.</span>
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed mt-3 max-w-md">
              Frames picked up on the road between commits — swipe or tap arrows to browse.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full bg-white/[0.05] border border-white/[0.12] text-xs font-medium text-zinc-200 hover:border-pink-400/60 hover:text-white transition-all"
            >
              <Instagram className="w-4 h-4 text-pink-400" />
              <span>@{SITE_CONFIG.instagramHandle}</span>
            </a>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous moment"
              className="w-11 h-11 rounded-full bg-white/[0.05] border border-white/[0.12] flex items-center justify-center text-white hover:border-[#F5C576] hover:text-[#F5C576] active:scale-95 transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next moment"
              className="w-11 h-11 rounded-full bg-white/[0.05] border border-white/[0.12] flex items-center justify-center text-white hover:border-[#F5C576] hover:text-[#F5C576] active:scale-95 transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Touch-enabled 3D Fan Carousel — sized to match real portrait travel photos */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative h-[400px] sm:h-[460px] lg:h-[500px] flex items-center justify-center perspective-[1400px] mb-10 touch-pan-y select-none overflow-x-clip"
        >
          {DIARY_MOMENTS.map((moment, idx) => {
            const offset = getOffset(idx);
            const absOffset = Math.abs(offset);
            const isActive = offset === 0;
            const visible = absOffset <= 2;

            const translateX = offset * stepPx;
            const rotateY = offset * -14;
            const scale = isActive ? 1 : absOffset === 1 ? 0.84 : 0.7;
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
                className={`absolute w-[74vw] max-w-[295px] sm:w-[325px] sm:max-w-none lg:w-[355px] h-[380px] sm:h-[430px] lg:h-[465px] rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 ease-out shadow-2xl bg-[#0D1017] ${
                  isActive
                    ? 'border border-[#F5C576]/80 shadow-[0_30px_80px_-15px_rgba(0,0,0,0.92)]'
                    : 'border border-white/10'
                }`}
              >
                <img
                  src={moment.image}
                  alt={moment.title}
                  loading="lazy"
                  className={`w-full h-full ${
                    moment.id === 'river-ghat-boats' ? 'object-contain bg-[#0B0D12]' : 'object-cover'
                  }`}
                  style={{ objectPosition: moment.objectPosition || '50% 22%' }}
                  draggable={false}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07080B]/92 via-[#07080B]/20 to-transparent" />

                <div
                  className={`absolute bottom-0 left-0 right-0 p-4 sm:p-6 flex items-end justify-between gap-3 transition-opacity duration-300 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <Mountain className="w-4 h-4 text-[#F5C576] shrink-0" />
                      <h3 className="text-lg sm:text-2xl font-semibold text-white truncate">
                        {moment.title}
                      </h3>
                    </div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#F5C576]/90 pl-6 truncate">
                      {moment.subtitle}
                    </p>
                  </div>

                  <span className="shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white text-[#07080B] flex items-center justify-center hover:bg-[#F5C576] transition-colors shadow-lg">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Dot Indicators */}
        <div className="flex justify-center items-center gap-2">
          {DIARY_MOMENTS.map((m, idx) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View moment ${m.title}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === activeIndex ? 'w-8 bg-[#F5C576]' : 'w-2 bg-white/20 hover:bg-white/45'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Lightbox modal */}
      {selectedMoment && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fade-in"
          onClick={() => setSelectedMoment(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90svh] overflow-y-auto rounded-2xl bg-[#0D1017] border border-white/[0.12] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedMoment(null)}
              aria-label="Close modal"
              className="absolute top-3.5 right-3.5 z-10 w-9 h-9 rounded-full bg-black/75 border border-white/20 text-white flex items-center justify-center hover:bg-[#F5C576] hover:text-[#07080B] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="max-h-[65svh] w-full overflow-hidden bg-[#090B0F] flex items-center justify-center">
              <img
                src={selectedMoment.image}
                alt={selectedMoment.title}
                className="w-full max-h-[65svh] object-contain"
              />
            </div>

            <div className="p-5 sm:p-8">
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#F5C576] mb-2">
                {selectedMoment.subtitle}
              </p>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2.5">
                {selectedMoment.title}
              </h3>
              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-5">
                {selectedMoment.caption}
              </p>
              <div className="flex items-center gap-2 text-xs text-zinc-400 border-t border-white/10 pt-4">
                <MapPin className="w-3.5 h-3.5 text-[#F5C576]" />
                {selectedMoment.location}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
