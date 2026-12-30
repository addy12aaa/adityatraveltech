import React from 'react';
import {
  Box,
  Code2,
  Database,
  Flame,
  GitBranch,
  Image as ImageIcon,
  Layers,
  Megaphone,
  Monitor,
  Palette,
  Rocket,
  Server,
  Smartphone,
  Video,
} from 'lucide-react';
import { TOOLKIT_GROUPS } from '../data/siteData';

const GROUP_ICONS = {
  code: Code2,
  database: Database,
  megaphone: Megaphone,
  palette: Palette,
};

const ITEM_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'React and React Native': Smartphone,
  'TypeScript, HTML and CSS': Layers,
  'Responsive Website Development': Monitor,
  'Landing Page Development': Layers,
  'POS Billing & Admin Dashboards': Layers,
  'Supabase and PostgreSQL': Database,
  Firebase: Flame,
  'Git and GitHub': GitBranch,
  'Vercel & Netlify Deployment': Server,
  'API Integration and Debugging': Code2,
  'Meta Ads': Megaphone,
  'Facebook Ads and Instagram Ads': Megaphone,
  'Social Media Management': Layers,
  'Google Business Profile and Local Listings': Layers,
  'Ad Creative Design': ImageIcon,
  'AI-Assisted Video Ads and Creative Workflows': Video,
  'Canva and Poster Design': Palette,
};

export const Toolkit: React.FC = () => {
  return (
    <section id="toolkit" className="relative py-24 sm:py-32 bg-obsidian-dots overflow-x-clip border-t border-white/[0.06]">
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left Sticky Header */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#F5C576] mb-3.5">
              // Tech Stack — 03
            </p>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.04] text-white mb-4">
              What I{' '}
              <span className="font-editorial italic font-normal text-gold-gradient">
                work with.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-xs">
              A battle-tested mix of full-stack engineering, mobile publishing, marketing, and creative tools used to ship real products.
            </p>
          </div>

          {/* Right Bento Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {TOOLKIT_GROUPS.map((group) => {
              const GroupIcon = GROUP_ICONS[group.icon];
              return (
                <div
                  key={group.title}
                  className="glass-bento rounded-2xl p-6 transition-all duration-300 hover:-translate-y-0.5"
                >
                  <div className="flex items-start gap-3.5 mb-5">
                    <div className="shrink-0 w-9 h-9 rounded-lg bg-[#F5C576]/12 border border-[#F5C576]/25 flex items-center justify-center text-[#F5C576]">
                      <GroupIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-0.5">{group.title}</h3>
                      <p className="text-xs text-zinc-400 leading-relaxed">{group.description}</p>
                    </div>
                  </div>

                  <div className="divide-y divide-white/[0.06] border-t border-white/[0.06]">
                    {group.items.map((item) => {
                      const ItemIcon = ITEM_ICONS[item] || Layers;
                      return (
                        <div key={item} className="flex items-center gap-3 py-2.5 text-sm text-zinc-200">
                          <ItemIcon className="w-4 h-4 text-[#F5C576]/80 shrink-0" />
                          <span>{item}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}

            {/* Full-width Product Card */}
            <div className="md:col-span-2 glass-bento rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="shrink-0 w-10 h-10 rounded-lg bg-[#F5C576]/12 border border-[#F5C576]/25 flex items-center justify-center text-[#F5C576]">
                  <Rocket className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">Product &amp; MVP Execution</h3>
                  <p className="text-xs sm:text-sm text-zinc-400">
                    Taking ideas from blank screen to published Play Store apps &amp; live revenue platforms.
                  </p>
                </div>
              </div>
              <div className="inline-flex items-center gap-2 font-mono-tech text-xs text-[#F5C576] shrink-0">
                <Box className="w-4 h-4" />
                <span>End-to-End</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
