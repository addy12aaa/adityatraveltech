import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle2, ExternalLink, Globe, Layers, X } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/siteData';

const CATEGORIES = [
  'All',
  'Websites & Landing Pages',
  'Marketing & Ads',
  'Creative & Design',
  'CRM & Tools',
] as const;

interface SelectedWorkProps {
  onEnquireProject: (projectTitle: string) => void;
}

export const SelectedWork: React.FC<SelectedWorkProps> = ({ onEnquireProject }) => {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [showAll, setShowAll] = useState(false);

  const filtered =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const displayed = showAll || activeCategory !== 'All' ? filtered : filtered.slice(0, 6);

  return (
    <section
      id="projects"
      className="relative py-24 sm:py-32 text-[#0F261F] overflow-hidden bg-[#F2ECE0]"
    >
      {/* Subtle misty sunlit mountain backdrop */}
      <img
        src="/images/journal-bg.jpg"
        alt="Golden sunrise mountains"
        className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-multiply"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#F4EFE4] via-[#F2ECE0]/82 to-[#F4EFE4]/95" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10">
        {/* Header row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-[#C4A062]" />
              <span className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#A68247]">
                Selected Work
              </span>
              <span className="h-px w-8 bg-[#C4A062]" />
            </div>

            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-[3.75rem] leading-[1.06] text-[#0E261E] relative inline-block">
              A few things I&apos;ve
              <br />
              brought to life.
              <svg
                viewBox="0 0 180 22"
                fill="none"
                className="hidden sm:block absolute -right-40 bottom-3 w-36 opacity-80"
              >
                <path d="M2 18 C 55 2, 125 2, 178 16" stroke="#C4A062" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </h2>

            <p className="text-sm sm:text-base text-[#3F524A] mt-5 max-w-lg leading-relaxed">
              Digital experiences, creative campaigns and products built with curiosity.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setActiveCategory('All');
              setShowAll(true);
            }}
            className="inline-flex items-center gap-3 text-sm font-medium text-[#0E261E] group self-start md:self-auto"
          >
            <span className="group-hover:text-[#A68247] transition-colors">View All Projects</span>
            <span className="w-10 h-10 rounded-full border border-[#0E261E]/25 flex items-center justify-center group-hover:bg-[#0E261E] group-hover:text-[#F4EFE4] transition-all">
              <ArrowRight className="w-4 h-4" />
            </span>
          </button>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2.5 mb-12">
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-xs sm:text-[13px] font-medium transition-all ${
                  active
                    ? 'bg-[#0F261F] text-[#F3EFE6] shadow-md'
                    : 'bg-white/75 text-[#2C423A] border border-[#0F261F]/12 hover:border-[#C4A062] hover:bg-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {displayed.map((project) => (
            <article
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group bg-[#FAF7F0] rounded-2xl overflow-hidden border border-[#0F261F]/10 shadow-[0_12px_35px_-18px_rgba(11,29,23,0.22)] hover:shadow-[0_22px_50px_-18px_rgba(11,29,23,0.32)] hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col"
            >
              {/* Thumbnail */}
              <div className="relative aspect-[16/10] overflow-hidden bg-[#122A22]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1D17]/65 via-transparent to-transparent" />

                <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0C211A]/85 backdrop-blur-sm border border-[#D2B47C]/30 text-[11px] font-medium text-[#F3EFE6]">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  {project.badge}
                </span>

                <span className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-[#F4EFE4]/90 text-[#0F261F] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-2 text-xs text-[#6B7A73] font-medium mb-2.5">
                  <Globe className="w-3.5 h-3.5 text-[#A68247]" />
                  <span>{project.category}</span>
                </div>

                <h3 className="font-editorial text-[1.4rem] leading-snug text-[#0E261E] group-hover:text-[#A68247] transition-colors mb-2.5">
                  {project.title}
                </h3>

                <p className="text-sm text-[#43554E] leading-relaxed mb-5 line-clamp-3">
                  {project.summary}
                </p>

                <div className="mt-auto pt-4 border-t border-[#0F261F]/10 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#EDE6D6] text-[#2B4038]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <span className="text-[11px] font-semibold text-[#A68247]">{project.year}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom helper callout for upcoming client projects */}
        <div className="mt-12 text-center">
          <p className="text-xs sm:text-sm text-[#4A5D55]">
            Showing featured live builds &amp; client case templates — click any project to inspect details, results &amp; deliverables.
          </p>
        </div>
      </div>

      {/* Case Study Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fade-in"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#FAF7F0] text-[#0F261F] border border-[#D2B47C]/40 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close case study"
              className="sticky top-4 float-right mr-4 z-20 w-9 h-9 rounded-full bg-[#0F261F] text-[#F3EFE6] flex items-center justify-center hover:bg-[#A68247] transition-colors shadow-lg"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="aspect-[16/9] w-full overflow-hidden bg-[#0F261F]">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0F261F] text-[#F3EFE6] text-[11px] font-medium">
                  <Layers className="w-3 h-3 text-[#D2B47C]" />
                  {selectedProject.category}
                </span>
                <span className="text-xs font-medium text-[#5A6C64]">
                  Client: {selectedProject.client} · {selectedProject.year}
                </span>
              </div>

              <h3 className="font-editorial text-2xl sm:text-4xl text-[#0E261E] mb-4">
                {selectedProject.title}
              </h3>

              <p className="text-sm sm:text-base text-[#394B44] leading-relaxed mb-6">
                {selectedProject.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
                <div className="rounded-xl bg-[#F0E9DA] p-4 border border-[#0F261F]/8">
                  <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#A68247] mb-2">
                    The Challenge
                  </h4>
                  <p className="text-sm text-[#31443D] leading-relaxed">{selectedProject.challenge}</p>
                </div>
                <div className="rounded-xl bg-[#F0E9DA] p-4 border border-[#0F261F]/8">
                  <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#A68247] mb-2">
                    The Solution
                  </h4>
                  <p className="text-sm text-[#31443D] leading-relaxed">{selectedProject.solution}</p>
                </div>
              </div>

              <div className="mb-6">
                <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#0E261E] mb-3">
                  Key Outcomes
                </h4>
                <div className="flex flex-wrap gap-2.5">
                  {selectedProject.impact.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 text-xs font-medium px-3.5 py-2 rounded-lg bg-[#E4EFE9] text-[#0F261F] border border-[#0F261F]/10"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8 border-t border-[#0F261F]/10 pt-5">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#5B6E66] mb-2.5">
                    Deliverables
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.deliverables.map((d) => (
                      <span
                        key={d}
                        className="text-xs px-2.5 py-1 rounded-full bg-white border border-[#0F261F]/12 text-[#233931]"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#5B6E66] mb-2.5">
                    Tech &amp; Tools
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.techStack.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-2.5 py-1 rounded-full bg-[#0F261F]/8 text-[#0F261F] font-medium"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const title = selectedProject.title;
                    setSelectedProject(null);
                    onEnquireProject(title);
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0F261F] text-[#F3EFE6] text-sm font-semibold hover:bg-[#193A2F] transition-colors shadow-md"
                >
                  <span>Build something similar</span>
                  <ArrowRight className="w-4 h-4 text-[#D2B47C]" />
                </button>

                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#0F261F]/25 text-[#0F261F] text-sm font-medium hover:border-[#A68247] hover:bg-white transition-colors"
                  >
                    <span>Visit Live Site</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
