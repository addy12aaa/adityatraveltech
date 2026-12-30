import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Globe,
  Layers,
  Receipt,
  ShieldCheck,
  Smartphone,
  X,
} from 'lucide-react';
import { PROJECTS, ProjectItem, ProjectLink } from '../data/siteData';

const CATEGORIES = [
  'All',
  'Websites & Platforms',
  'Mobile Apps',
  'POS & Systems',
] as const;

interface SelectedWorkProps {
  onEnquireProject: (projectTitle: string) => void;
}

const LinkIcon: React.FC<{ kind: ProjectLink['kind']; className?: string }> = ({
  kind,
  className = 'w-3.5 h-3.5',
}) => {
  switch (kind) {
    case 'playstore':
      return <Smartphone className={className} />;
    case 'github':
      return <Github className={className} />;
    case 'admin':
      return <ShieldCheck className={className} />;
    default:
      return <ExternalLink className={className} />;
  }
};

export const SelectedWork: React.FC<SelectedWorkProps> = ({ onEnquireProject }) => {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filtered =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const musafirProject = PROJECTS.find((p) => p.id === 'musafir-cafe-pos');

  return (
    <section
      id="projects"
      className="relative py-20 sm:py-28 lg:py-32 text-[#0F261F] overflow-x-clip bg-[#F2ECE0]"
    >
      {/* Subtle misty sunlit mountain backdrop */}
      <img
        src="/images/journal-bg.jpg"
        alt="Golden sunrise mountains"
        className="absolute inset-0 w-full h-full object-cover opacity-18 mix-blend-multiply"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#F4EFE4] via-[#F2ECE0]/85 to-[#F4EFE4]/96" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10">
        {/* Header row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-[#C4A062]" />
              <span className="text-[11px] font-semibold tracking-[0.26em] uppercase text-[#A68247]">
                Live Real Projects
              </span>
              <span className="h-px w-8 bg-[#C4A062]" />
            </div>

            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-[3.75rem] leading-[1.06] text-[#0E261E] relative inline-block">
              Real products I&apos;ve
              <br />
              built &amp; shipped.
              <svg
                viewBox="0 0 180 22"
                fill="none"
                className="hidden sm:block absolute -right-40 bottom-3 w-36 opacity-80"
              >
                <path d="M2 18 C 55 2, 125 2, 178 16" stroke="#C4A062" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </h2>

            <p className="text-sm sm:text-base text-[#3F524A] mt-5 max-w-xl leading-relaxed">
              Published Google Play Store apps, live delivery ecosystems, restaurant POS billing systems, and college alert dashboards — click any link below to explore live.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start md:self-auto">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0F261F] text-[#F3EFE6] text-xs font-medium shadow">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              {PROJECTS.length} Real Shipped Products
            </span>
          </div>
        </div>

        {/* Category Filter Pills — clean horizontal swipe rail on small mobile */}
        <div className="flex sm:flex-wrap items-center gap-2.5 mb-10 sm:mb-12 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1">
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 whitespace-nowrap min-h-[40px] px-4 py-2 rounded-full text-xs sm:text-[13px] font-medium transition-all ${
                  active
                    ? 'bg-[#0F261F] text-[#F3EFE6] shadow-md'
                    : 'bg-white/85 text-[#2C423A] border border-[#0F261F]/12 hover:border-[#C4A062] hover:bg-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="group bg-[#FAF7F0] rounded-2xl overflow-hidden border border-[#0F261F]/12 shadow-[0_12px_35px_-18px_rgba(11,29,23,0.22)] hover:shadow-[0_22px_50px_-18px_rgba(11,29,23,0.34)] hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              {/* Thumbnail */}
              <div
                onClick={() => setSelectedProject(project)}
                className="relative aspect-[16/10] overflow-hidden bg-[#122A22] cursor-pointer"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1D17]/65 via-transparent to-transparent" />

                <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0C211A]/90 backdrop-blur-sm border border-[#D2B47C]/35 text-[11px] font-medium text-[#F3EFE6]">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  {project.badge}
                </span>

                {project.ecosystem && (
                  <span className="absolute bottom-3 left-3 px-2.5 py-0.5 rounded-full bg-[#D2B47C]/95 text-[#0B1D17] text-[10px] font-bold uppercase tracking-wider shadow">
                    {project.ecosystem}
                  </span>
                )}

                <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#F4EFE4]/95 text-[#0F261F] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center justify-between gap-2 text-xs text-[#6B7A73] font-medium mb-2">
                  <span className="inline-flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-[#A68247]" />
                    {project.category}
                  </span>
                  <span className="text-[11px] font-semibold text-[#A68247]">{project.year}</span>
                </div>

                <h3
                  onClick={() => setSelectedProject(project)}
                  className="font-editorial text-[1.35rem] leading-snug text-[#0E261E] hover:text-[#A68247] transition-colors mb-2.5 cursor-pointer"
                >
                  {project.title}
                </h3>

                <p className="text-sm text-[#43554E] leading-relaxed mb-4">
                  {project.summary}
                </p>

                {/* Tech badges */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.techStack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#EDE6D6] text-[#2B4038]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Direct Action Buttons with real links */}
                <div className="mt-auto pt-4 border-t border-[#0F261F]/10 flex flex-wrap items-center gap-2">
                  {project.links.map((link, idx) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className={`inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-2 rounded-full text-xs font-semibold transition-all active:scale-95 ${
                        idx === 0
                          ? 'bg-[#0F261F] text-[#F3EFE6] hover:bg-[#193B30] shadow-sm'
                          : 'bg-white border border-[#0F261F]/18 text-[#0F261F] hover:border-[#A68247] hover:text-[#A68247]'
                      }`}
                    >
                      <LinkIcon kind={link.kind} />
                      <span>{link.label}</span>
                    </a>
                  ))}

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1 min-h-[38px] px-2.5 py-2 text-xs font-semibold text-[#A68247] hover:text-[#0F261F] transition-colors ml-auto"
                  >
                    <span>Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Dedicated Restaurant POS & Billing Spotlight */}
        {musafirProject && musafirProject.posFeatures && (
          <div className="mt-16 rounded-3xl overflow-hidden bg-[#0E241D] text-[#F3EFE6] border border-[#D2B47C]/30 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
              <div className="lg:col-span-5 relative h-full min-h-[260px]">
                <img
                  src="/images/projects/musafir-cafe.jpg"
                  alt="Musafir Cafe Website and Restaurant POS Billing"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#0E241D]/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#091913]/90 border border-[#D2B47C]/40 text-xs font-medium text-[#DFC28C]">
                  <Receipt className="w-3.5 h-3.5" />
                  <span>Website + Full Restaurant POS Billing</span>
                </div>
              </div>

              <div className="lg:col-span-7 p-7 sm:p-10">
                <p className="text-[11px] font-semibold tracking-[0.24em] uppercase text-[#D2B47C] mb-2">
                  Featured Hospitality System
                </p>
                <h3 className="font-editorial text-2xl sm:text-3xl lg:text-4xl text-[#F5F1E8] mb-3">
                  Need a Cafe Website <span className="italic text-[#DFC28C]">with POS Billing?</span>
                </h3>
                <p className="text-sm sm:text-base text-[#C8CFC6] leading-relaxed mb-6">
                  Just like a real restaurant counter setup, <strong className="text-[#F3EFE6]">Musafir Cafe</strong> combines a customer-facing brand website with a built-in POS billing console, digital menu, itemized bills, order tracking, and CRM modules.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-7">
                  {musafirProject.posFeatures.map((feat) => (
                    <div key={feat} className="flex items-center gap-2.5 text-sm text-[#EFEAE0]">
                      <CheckCircle2 className="w-4 h-4 text-[#D2B47C] shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="https://musafircafe.vercel.app"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#D2B47C] text-[#0B1D17] text-sm font-semibold hover:bg-[#E5CFA0] transition-colors shadow-lg"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Open Musafir Cafe Live</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => onEnquireProject('Restaurant Website + POS Billing System')}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/25 text-[#F3EFE6] text-sm font-medium hover:border-[#D2B47C] hover:text-[#DFC28C] transition-colors"
                  >
                    <span>Build POS for My Cafe / Restaurant</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Detailed Project Case Study Modal */}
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
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0F261F] text-[#F3EFE6] text-[11px] font-medium">
                  <Layers className="w-3 h-3 text-[#D2B47C]" />
                  {selectedProject.category}
                </span>
                <span className="text-xs font-medium text-[#5A6C64]">
                  By {selectedProject.developer} · {selectedProject.year}
                </span>
                <span className="text-xs font-semibold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                  {selectedProject.badge}
                </span>
              </div>

              <h3 className="font-editorial text-2xl sm:text-4xl text-[#0E261E] mb-4">
                {selectedProject.title}
              </h3>

              <p className="text-sm sm:text-base text-[#394B44] leading-relaxed mb-6">
                {selectedProject.description}
              </p>

              {/* Action Buttons prominently inside modal */}
              <div className="flex flex-wrap gap-2.5 mb-7">
                {selectedProject.links.map((link, idx) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                      idx === 0
                        ? 'bg-[#0F261F] text-[#F3EFE6] hover:bg-[#193B30] shadow'
                        : 'bg-white border border-[#0F261F]/20 text-[#0F261F] hover:border-[#A68247]'
                    }`}
                  >
                    <LinkIcon kind={link.kind} className="w-4 h-4" />
                    <span>{link.label}</span>
                  </a>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
                <div className="rounded-xl bg-[#F0E9DA] p-4 border border-[#0F261F]/8">
                  <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#A68247] mb-2">
                    Problem Solved
                  </h4>
                  <p className="text-sm text-[#31443D] leading-relaxed">{selectedProject.challenge}</p>
                </div>
                <div className="rounded-xl bg-[#F0E9DA] p-4 border border-[#0F261F]/8">
                  <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#A68247] mb-2">
                    How It Was Built
                  </h4>
                  <p className="text-sm text-[#31443D] leading-relaxed">{selectedProject.solution}</p>
                </div>
              </div>

              <div className="mb-6">
                <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#0E261E] mb-3">
                  Key Highlights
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
                    Modules &amp; Deliverables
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
                    Tech Stack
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

              <button
                type="button"
                onClick={() => {
                  const title = selectedProject.title;
                  setSelectedProject(null);
                  onEnquireProject(title);
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#D2B47C] text-[#0B1D17] text-sm font-semibold hover:bg-[#E5CFA0] transition-colors shadow-md"
              >
                <span>Want something like this? Let&apos;s talk</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
