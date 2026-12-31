import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  Receipt,
  ShieldCheck,
  Smartphone,
  X,
} from 'lucide-react';
import { ProjectItem, ProjectLink } from '../data/siteData';
import { useSiteData } from '../context/SiteDataContext';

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

function getSafeHostname(rawUrl?: string): string {
  if (!rawUrl) return 'adityatraveltech.vercel.app';
  try {
    return new URL(rawUrl).hostname.replace(/^www\./, '');
  } catch {
    return 'adityatraveltech.vercel.app';
  }
}

export const SelectedWork: React.FC<SelectedWorkProps> = ({ onEnquireProject }) => {
  const { projects: PROJECTS } = useSiteData();
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [selectedProject]);

  const filtered =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const musafirProject = PROJECTS.find((p) => p.id === 'musafir-cafe-pos');

  return (
    <section
      id="projects"
      className="relative py-24 sm:py-32 bg-obsidian-dots overflow-x-clip"
    >
      {/* Subtle ambient glow behind the grid */}
      <div className="pointer-events-none absolute top-16 left-1/2 -translate-x-1/2 w-[700px] h-[340px] rounded-full bg-[#F5C576]/[0.06] blur-[130px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#F5C576] mb-3.5">
              // Selected Work — 01
            </p>
            <h2 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.035em] leading-[1.04] text-white">
              Shipped products,{' '}
              <span className="font-editorial italic font-normal text-gold-gradient">
                live in production.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 mt-4 max-w-xl leading-relaxed">
              Every app and platform below is a real build — published on Google Play, running on live domains, or powering counter billing. Tap any link to verify live.
            </p>
          </div>

          <div className="inline-flex items-center gap-2.5 self-start lg:self-auto px-4 py-2 rounded-full bg-white/[0.04] border border-white/[0.1] backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-mono-tech text-xs text-zinc-200">
              {PROJECTS.length} Real Projects Live
            </span>
          </div>
        </div>

        {/* Category Filter Pills (horizontal swipe on mobile) */}
        <div className="flex sm:flex-wrap items-center gap-2 mb-10 sm:mb-12 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1">
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 whitespace-nowrap min-h-[40px] px-4 py-2 rounded-full text-xs sm:text-[13px] font-medium transition-all ${
                  active
                    ? 'bg-white text-[#07080B] font-semibold shadow-lg'
                    : 'bg-white/[0.04] text-zinc-400 border border-white/[0.09] hover:text-white hover:border-white/25'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Museum-grade dark Bento Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {filtered.map((project) => {
            const primaryHost = getSafeHostname(project.links[0]?.url);

            return (
              <article
                key={project.id}
                className="group glass-bento rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 flex flex-col"
              >
                {/* Sleek Browser / Device Chrome Bar */}
                <div
                  onClick={() => setSelectedProject(project)}
                  className="cursor-pointer bg-[#12151E] border-b border-white/[0.06] px-3.5 py-2.5 flex items-center gap-3"
                >
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="w-2.5 h-2.5 rounded-full bg-zinc-700 group-hover:bg-rose-400/80 transition-colors" />
                    <span className="w-2.5 h-2.5 rounded-full bg-zinc-700 group-hover:bg-amber-400/80 transition-colors" />
                    <span className="w-2.5 h-2.5 rounded-full bg-zinc-700 group-hover:bg-emerald-400/80 transition-colors" />
                  </div>
                  <div className="flex-1 min-w-0 bg-black/35 rounded-md px-2.5 py-0.5 font-mono-tech text-[10px] text-zinc-400 truncate border border-white/[0.05]">
                    {primaryHost}
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-[#F5C576] transition-colors shrink-0" />
                </div>

                {/* Screenshot Frame */}
                <div
                  onClick={() => setSelectedProject(project)}
                  className="relative aspect-[16/10] overflow-hidden bg-[#0E1117] cursor-pointer"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0C10]/80 via-transparent to-transparent" />

                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#090B0F]/88 backdrop-blur-md border border-white/15 text-[10px] font-medium text-zinc-100">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      {project.badge}
                    </span>

                    {project.ecosystem && (
                      <span className="px-2.5 py-1 rounded-full bg-[#F5C576]/95 text-[#07080B] text-[9px] font-bold uppercase tracking-wider">
                        Suite
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Copy */}
                <div className="p-5 sm:p-6 flex flex-col flex-1">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#F5C576]">
                      {project.category}
                    </span>
                    <span className="font-mono-tech text-[10px] text-zinc-500">{project.year}</span>
                  </div>

                  <h3
                    onClick={() => setSelectedProject(project)}
                    className="text-lg sm:text-[1.2rem] font-semibold tracking-tight text-white group-hover:text-[#F5C576] transition-colors leading-snug mb-2 cursor-pointer"
                  >
                    {project.title}
                  </h3>

                  <p className="text-sm text-zinc-400 leading-relaxed mb-4">
                    {project.summary}
                  </p>

                  {/* Tech pills */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.techStack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="font-mono-tech text-[10px] px-2 py-0.5 rounded bg-white/[0.05] border border-white/[0.08] text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Direct Live Action Buttons */}
                  <div className="mt-auto pt-4 border-t border-white/[0.07] flex flex-wrap items-center gap-2">
                    {project.links.map((link, idx) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        className={`inline-flex items-center gap-1.5 min-h-[36px] px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all active:scale-95 ${
                          idx === 0
                            ? 'bg-white text-[#07080B] hover:bg-[#F5C576]'
                            : 'bg-white/[0.06] border border-white/[0.12] text-zinc-200 hover:border-[#F5C576]/60 hover:text-white'
                        }`}
                      >
                        <LinkIcon kind={link.kind} />
                        <span>{link.label}</span>
                      </a>
                    ))}

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex items-center gap-1 min-h-[36px] px-2 text-xs font-medium text-zinc-400 hover:text-[#F5C576] transition-colors ml-auto"
                    >
                      <span>Info</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Dedicated Restaurant POS & Billing Spotlight Bento */}
        {musafirProject && musafirProject.posFeatures && (
          <div className="mt-14 glass-bento rounded-3xl overflow-hidden border-[#F5C576]/25">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
              <div className="lg:col-span-5 relative h-full min-h-[260px]">
                <img
                  src="/images/projects/musafir-cafe.jpg"
                  alt="Musafir Cafe Website and Restaurant POS Billing"
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#0B0D12]/90 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#090B0F]/90 backdrop-blur-md border border-[#F5C576]/40 text-xs font-medium text-[#F5C576]">
                  <Receipt className="w-3.5 h-3.5" />
                  <span>Website + Full Restaurant POS</span>
                </div>
              </div>

              <div className="lg:col-span-7 p-6 sm:p-10">
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[#F5C576] mb-2.5">
                  // Flagship Hospitality Build
                </p>
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white mb-3">
                  Cafe Website +{' '}
                  <span className="font-editorial italic font-normal text-gold-gradient">
                    Restaurant POS Billing
                  </span>
                </h3>
                <p className="text-sm sm:text-base text-zinc-400 leading-relaxed mb-6">
                  Built for <strong className="text-white">Musafir Cafe</strong> — a customer-facing brand site paired with a real counter POS console for fast table &amp; takeaway punching, itemized bills, digital menu sync, and CRM tracking.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-7">
                  {musafirProject.posFeatures.map((feat) => (
                    <div
                      key={feat}
                      className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.07] text-xs sm:text-sm text-zinc-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#F5C576] shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                  <a
                    href="https://musafircafe.vercel.app"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-full bg-white text-[#07080B] text-sm font-semibold hover:bg-[#F5C576] transition-colors shadow-lg"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Open Musafir Cafe Live</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => onEnquireProject('Restaurant Website + POS Billing System')}
                    className="inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-full bg-white/[0.05] border border-white/[0.15] text-zinc-100 text-sm font-medium hover:border-[#F5C576]/60 hover:text-[#F5C576] transition-colors"
                  >
                    <span>Build POS for My Cafe</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Case Study Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-black/82 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fade-in"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90svh] overflow-y-auto rounded-2xl bg-[#0D1017] text-zinc-100 border border-white/[0.12] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close details"
              className="sticky top-3.5 float-right mr-3.5 z-20 w-9 h-9 rounded-full bg-black/75 border border-white/20 text-white flex items-center justify-center hover:bg-[#F5C576] hover:text-[#07080B] transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="aspect-[16/9] w-full overflow-hidden bg-[#121620]">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="p-5 sm:p-8">
              <div className="flex flex-wrap items-center gap-2.5 mb-3">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-[11px] font-medium text-[#F5C576]">
                  <Layers className="w-3 h-3" />
                  {selectedProject.category}
                </span>
                <span className="font-mono-tech text-xs text-zinc-400">
                  {selectedProject.developer} · {selectedProject.year}
                </span>
                <span className="text-[11px] font-semibold text-emerald-300 bg-emerald-500/10 border border-emerald-500/30 px-2.5 py-0.5 rounded-full">
                  {selectedProject.badge}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-3">
                {selectedProject.title}
              </h3>

              <p className="text-sm sm:text-base text-zinc-300 leading-relaxed mb-6">
                {selectedProject.description}
              </p>

              <div className="flex flex-wrap gap-2.5 mb-7">
                {selectedProject.links.map((link, idx) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className={`inline-flex items-center gap-2 min-h-[42px] px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                      idx === 0
                        ? 'bg-white text-[#07080B] hover:bg-[#F5C576]'
                        : 'bg-white/[0.06] border border-white/15 text-zinc-100 hover:border-[#F5C576]/60'
                    }`}
                  >
                    <LinkIcon kind={link.kind} className="w-4 h-4" />
                    <span>{link.label}</span>
                  </a>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div className="rounded-xl bg-white/[0.03] p-4 border border-white/[0.08]">
                  <h4 className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#F5C576] mb-2">
                    Problem Solved
                  </h4>
                  <p className="text-sm text-zinc-300 leading-relaxed">{selectedProject.challenge}</p>
                </div>
                <div className="rounded-xl bg-white/[0.03] p-4 border border-white/[0.08]">
                  <h4 className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-emerald-400 mb-2">
                    How It Was Built
                  </h4>
                  <p className="text-sm text-zinc-300 leading-relaxed">{selectedProject.solution}</p>
                </div>
              </div>

              <div className="mb-6">
                <h4 className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-zinc-400 mb-3">
                  Highlights
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.impact.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-200 border border-emerald-500/20"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-7 border-t border-white/[0.08] pt-5">
                <div>
                  <h4 className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-zinc-400 mb-2.5">
                    Deliverables
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.deliverables.map((d) => (
                      <span
                        key={d}
                        className="text-xs px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-zinc-300"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-zinc-400 mb-2.5">
                    Stack
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.techStack.map((t) => (
                      <span
                        key={t}
                        className="font-mono-tech text-[11px] px-2.5 py-1 rounded-full bg-[#F5C576]/10 border border-[#F5C576]/25 text-[#F5C576]"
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
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[46px] px-7 py-3 rounded-full bg-gradient-to-r from-[#F5D08A] to-[#D4A359] text-[#07080B] text-sm font-semibold hover:brightness-110 transition-all shadow-lg"
              >
                <span>Build something similar</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
