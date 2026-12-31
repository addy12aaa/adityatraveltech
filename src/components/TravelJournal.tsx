import React from 'react';
import { ArrowRight, Compass, MapPin } from 'lucide-react';

const FIELD_NOTES = [
  {
    id: 'darjeeling-notes',
    place: 'Darjeeling, West Bengal',
    title: 'Shipping UI sprints above the clouds',
    excerpt:
      'Mornings in the hills before the town wakes up — crisp air, hot chai, and deep focus hours between exploring local trails.',
    image: '/images/real/darjeeling-view.jpg',
    tag: 'Hill Station',
  },
  {
    id: 'gangtok-notes',
    place: 'Gangtok, Sikkim',
    title: 'Winter evenings on MG Marg & remote work',
    excerpt:
      'Balanced cold-weather mountain rides with client debugging and Play Store releases over hotspot connections.',
    image: '/images/real/gangtok-night.jpg',
    tag: 'Sikkim',
  },
  {
    id: 'varanasi-notes',
    place: 'Varanasi, Uttar Pradesh',
    title: 'Early boats on the Ganga before logging in',
    excerpt:
      'Stepping off the ghats at sunrise resets how you design products — slower, clearer, and focused on what actually matters.',
    image: '/images/real/varanasi-ghat.jpg',
    tag: 'Heritage',
  },
];

export const TravelJournal: React.FC = () => {
  return (
    <section
      id="journeys"
      className="relative py-20 sm:py-24 bg-obsidian-grid overflow-x-clip border-t border-white/[0.06]"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#F5C576] mb-3">
              <Compass className="w-3.5 h-3.5" />
              <span>// Field Notes</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mb-2.5">
              Stories from{' '}
              <span className="font-editorial italic font-normal text-gold-gradient">the road.</span>
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              Short notes from real stops across India while building websites, apps, and digital systems remotely.
            </p>
          </div>

          <a
            href="#diary"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-white/[0.05] border border-white/[0.14] text-sm font-medium text-white hover:border-[#F5C576] hover:text-[#F5C576] transition-colors shrink-0 self-start md:self-auto"
          >
            <span>Browse Full Diary</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {FIELD_NOTES.map((note) => (
            <article
              key={note.id}
              className="group glass-bento rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#0E1117]">
                <img
                  src={note.image}
                  alt={note.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-[50%_22%] transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0C10]/85 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-[#090B0F]/88 backdrop-blur-md border border-white/15 font-mono-tech text-[10px] text-[#F5C576]">
                  {note.tag}
                </span>
              </div>

              <div className="p-5 sm:p-6 flex flex-col flex-1">
                <h3 className="text-lg font-semibold text-white mb-2 leading-snug group-hover:text-[#F5C576] transition-colors">
                  {note.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed mb-4 flex-1">
                  {note.excerpt}
                </p>
                <div className="flex items-center gap-1.5 text-xs text-zinc-400 pt-3 border-t border-white/[0.07]">
                  <MapPin className="w-3.5 h-3.5 text-[#F5C576] shrink-0" />
                  <span>{note.place}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
