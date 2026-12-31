import React from 'react';
import { CheckCircle2, Clock, Code2, MessageSquare, Rocket, ShieldCheck } from 'lucide-react';

const STEPS = [
  {
    step: '01',
    title: 'Scope & Clear Quote',
    timeline: 'Day 1',
    description:
      'We jump on a quick WhatsApp call or chat, map out exactly what you need, and lock timeline, deliverables, and pricing upfront — zero surprises.',
    icon: MessageSquare,
  },
  {
    step: '02',
    title: 'Build & Live Preview',
    timeline: 'Days 2–10',
    description:
      'You get a live Vercel preview link early so you can test every page, button, and mobile layout in real time and share quick feedback.',
    icon: Code2,
  },
  {
    step: '03',
    title: 'Launch & Handover',
    timeline: 'Go Live',
    description:
      'Domain, SSL, Play Store release, or POS counter setup goes live with clean documentation and post-launch support so you are never stuck.',
    icon: Rocket,
  },
];

const GUARANTEES = [
  { icon: ShieldCheck, label: 'Fixed scope & transparent pricing upfront' },
  { icon: Clock, label: 'Fast direct replies on WhatsApp & email' },
  { icon: CheckCircle2, label: 'Mobile-first, production-tested builds' },
];

export const HowIWork: React.FC = () => {
  return (
    <section
      id="process"
      className="relative py-20 sm:py-28 bg-obsidian-grid overflow-x-clip border-t border-white/[0.06]"
    >
      <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-1/2 w-[560px] h-[280px] rounded-full bg-[#10B981]/[0.06] blur-[140px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#F5C576] mb-3.5">
              // How I Work — Trust &amp; Process
            </p>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.04] text-white">
              Simple process,{' '}
              <span className="font-editorial italic font-normal text-gold-gradient">
                zero agency guesswork.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 mt-4 max-w-xl leading-relaxed">
              You work directly with the builder — from first message to live URL or Google Play Store release.
            </p>
          </div>
          <div className="font-mono-tech text-xs text-zinc-400 px-4 py-2 rounded-full bg-white/[0.04] border border-white/[0.1] self-start md:self-auto">
            Typical turnaround: 5–14 days
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 mb-8">
          {STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="glass-bento rounded-2xl p-6 sm:p-7 flex flex-col transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-10 h-10 rounded-xl bg-[#F5C576]/12 border border-[#F5C576]/30 flex items-center justify-center text-[#F5C576]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-mono-tech text-[11px] text-zinc-400">
                    {item.step} · {item.timeline}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-white mb-2.5">{item.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{item.description}</p>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          {GUARANTEES.map((g) => {
            const Icon = g.icon;
            return (
              <div
                key={g.label}
                className="flex items-center gap-3 px-4 py-3.5 rounded-xl bg-white/[0.03] border border-white/[0.08] text-xs sm:text-sm text-zinc-200"
              >
                <Icon className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{g.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
