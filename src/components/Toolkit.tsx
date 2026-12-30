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
    <section id="toolkit" className="relative py-20 sm:py-28 lg:py-32 bg-[#0A1B15] overflow-x-clip">
      {/* Background atmospheric mountain texture */}
      <img
        src="/images/diary-bg.jpg"
        alt="Misty forest background"
        className="absolute inset-0 w-full h-full object-cover opacity-35"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0A1B15]/95 via-[#0B1E18]/80 to-[#0B1D17]/88" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left Sticky Header */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-[#D2B47C]/60" />
              <span className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#D2B47C]">
                Toolkit
              </span>
              <span className="h-px w-8 bg-[#D2B47C]/60" />
            </div>

            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.06] text-[#F5F1E8] mb-5">
              What I
              <br />
              <span className="text-[#DFC28C] font-normal italic">Work With.</span>
            </h2>

            <p className="text-sm sm:text-base text-[#C6CEC5] leading-relaxed max-w-xs mb-8">
              A practical mix of development, marketing and creative tools that help me build, grow and bring ideas to life.
            </p>

            <svg viewBox="0 0 180 24" fill="none" className="w-40 opacity-75">
              <path d="M2 20 C 50 4, 120 2, 176 14" stroke="#D2B47C" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>

          {/* Right Cards Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {TOOLKIT_GROUPS.map((group) => {
              const GroupIcon = GROUP_ICONS[group.icon];
              return (
                <div
                  key={group.title}
                  className="forest-card rounded-2xl p-6 sm:p-7 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5"
                >
                  <div className="flex items-start gap-3.5 mb-5">
                    <div className="shrink-0 w-9 h-9 rounded-lg bg-[#D2B47C]/12 border border-[#D2B47C]/25 flex items-center justify-center text-[#DFC28C]">
                      <GroupIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-editorial text-xl sm:text-2xl text-[#F5F1E8] mb-1">
                        {group.title}
                      </h3>
                      <p className="text-xs sm:text-[13px] text-[#AEB9B1] leading-relaxed">
                        {group.description}
                      </p>
                    </div>
                  </div>

                  <div className="divide-y divide-white/[0.08] border-t border-white/[0.08]">
                    {group.items.map((item) => {
                      const ItemIcon = ITEM_ICONS[item] || Layers;
                      return (
                        <div key={item} className="flex items-center gap-3 py-3 text-sm text-[#E7E3D8]">
                          <ItemIcon className="w-4 h-4 text-[#D2B47C]/75 shrink-0" />
                          <span>{item}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}

            {/* Full-width bottom Product Card */}
            <div className="md:col-span-2 forest-card rounded-2xl p-6 sm:px-8 sm:py-6 backdrop-blur-md flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="flex items-center gap-4">
                <div className="shrink-0 w-10 h-10 rounded-lg bg-[#D2B47C]/12 border border-[#D2B47C]/25 flex items-center justify-center text-[#DFC28C]">
                  <Rocket className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-editorial text-xl sm:text-2xl text-[#F5F1E8]">Product</h3>
                  <p className="text-xs sm:text-sm text-[#AEB9B1]">
                    Turning ideas into practical, usable and scalable products.
                  </p>
                </div>
              </div>

              <div className="sm:border-l sm:border-white/10 sm:pl-6 flex items-center gap-3 text-sm text-[#EFEAE0]">
                <Box className="w-4 h-4 text-[#D2B47C]" />
                <span>Product Planning and MVP Development</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
