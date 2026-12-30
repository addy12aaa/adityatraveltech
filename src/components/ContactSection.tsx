import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Handshake,
  Laptop,
  MessageCircle,
  MessageSquare,
  Mountain,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { SERVICES, SITE_CONFIG } from '../data/siteData';

export type EnquiryType =
  | 'Freelance project'
  | 'Work Exchange'
  | 'Service Request'
  | 'General Enquiry';

interface ContactSectionProps {
  preselectedType?: EnquiryType;
  preselectedService?: string;
  prefillMessage?: string;
}

const ENQUIRY_CARDS: {
  type: EnquiryType;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { type: 'Freelance project', title: 'Project Enquiry', subtitle: 'Website, app, design', icon: Laptop },
  { type: 'Work Exchange', title: 'Work Exchange', subtitle: 'Stay, volunteer, collaborate', icon: Handshake },
  { type: 'Service Request', title: 'Service Request', subtitle: 'Marketing, ads, GMB', icon: Briefcase },
  { type: 'General Enquiry', title: 'General Enquiry', subtitle: 'Ideas, partnerships, others', icon: MessageSquare },
];

export const ContactSection: React.FC<ContactSectionProps> = ({
  preselectedType,
  preselectedService,
  prefillMessage,
}) => {
  const [enquiryType, setEnquiryType] = useState<EnquiryType>('Freelance project');
  const [service, setService] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedType) setEnquiryType(preselectedType);
  }, [preselectedType]);

  useEffect(() => {
    if (preselectedService !== undefined) setService(preselectedService);
  }, [preselectedService]);

  useEffect(() => {
    if (prefillMessage) setMessage(prefillMessage);
  }, [prefillMessage]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const formattedWhatsappMessage = () => {
    const lines = [
      `Hi Aditya! New ${enquiryType} from your website:`,
      `Name: ${name}`,
      `Email: ${email}`,
      phone ? `Phone: ${phone}` : '',
      company ? `Company: ${company}` : '',
      service ? `Service: ${service}` : '',
      `Message: ${message}`,
    ].filter(Boolean);
    return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32 bg-[#0A1C16] overflow-hidden">
      {/* Moody dusk background */}
      <img
        src="/images/diary-bg.jpg"
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-35"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F18]/92 via-[#0B1D17]/88 to-[#071511]/95" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left column */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-[#D2B47C]/60" />
              <span className="text-[11px] font-medium tracking-[0.26em] uppercase text-[#D2B47C]">
                Enquiry
              </span>
              <span className="h-px w-8 bg-[#D2B47C]/60" />
            </div>

            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.06] text-[#F5F1E8] mb-5">
              Have something
              <br />
              <span className="italic text-[#DFC28C] font-normal">in mind?</span>
            </h2>

            <p className="text-sm sm:text-base text-[#C8CFC6] leading-relaxed mb-9 max-w-md">
              Tell me about your project, property, collaboration or idea. I usually reply within a couple of days.
            </p>

            {/* 2x2 interactive enquiry type selector cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {ENQUIRY_CARDS.map((card) => {
                const Icon = card.icon;
                const active = enquiryType === card.type;
                return (
                  <button
                    key={card.type}
                    type="button"
                    onClick={() => {
                      setEnquiryType(card.type);
                      setSubmitted(false);
                    }}
                    className={`text-left p-4 rounded-xl border transition-all duration-200 flex items-start gap-3 ${
                      active
                        ? 'bg-[#122D24]/95 border-[#D2B47C]/70 shadow-lg'
                        : 'bg-[#0C2019]/75 border-white/10 hover:border-[#D2B47C]/35'
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 mt-0.5 shrink-0 ${active ? 'text-[#DFC28C]' : 'text-[#A6B3AA]'}`}
                    />
                    <div>
                      <p className="text-sm font-medium text-[#F5F1E8]">{card.title}</p>
                      <p className="text-[11px] text-[#9BA89F] mt-0.5">{card.subtitle}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-[#0D231C]/92 backdrop-blur-md border border-[#D2B47C]/22 p-6 sm:p-9 shadow-2xl">
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-5 mb-6">
                <div className="flex items-center gap-3">
                  <Send className="w-5 h-5 text-[#DFC28C]" />
                  <h3 className="font-editorial text-2xl sm:text-[1.85rem] italic text-[#F5F1E8]">
                    Send an Enquiry
                  </h3>
                </div>
                <div className="w-10 h-10 rounded-full border border-[#D2B47C]/35 bg-[#D2B47C]/10 flex items-center justify-center text-[#DFC28C]">
                  <Mountain className="w-4 h-4" />
                </div>
              </div>

              {submitted ? (
                <div className="py-10 text-center animate-fade-in">
                  <div className="w-14 h-14 mx-auto rounded-full bg-emerald-500/15 border border-emerald-400/40 flex items-center justify-center text-emerald-300 mb-5">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h4 className="font-editorial text-2xl sm:text-3xl text-[#F5F1E8] mb-2.5">
                    Enquiry ready, {name}!
                  </h4>
                  <p className="text-sm text-[#C3CCC4] max-w-md mx-auto mb-7 leading-relaxed">
                    Thank you for reaching out about <strong className="text-[#DFC28C]">{enquiryType}</strong>. Send it directly on WhatsApp or Email for the fastest reply.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={formattedWhatsappMessage()}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#D2B47C] text-[#0B1D17] text-sm font-semibold hover:bg-[#E5CFA0] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send on WhatsApp</span>
                    </a>
                    <a
                      href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
                        `${enquiryType} — ${name}`
                      )}&body=${encodeURIComponent(
                        `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nCompany: ${company}\nService: ${service}\n\n${message}`
                      )}`}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/25 text-[#F3EFE6] text-sm font-medium hover:border-[#D2B47C] transition-colors"
                    >
                      <span>Open in Email</span>
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setMessage('');
                    }}
                    className="mt-6 text-xs text-[#9BA89F] underline hover:text-[#DFC28C]"
                  >
                    Edit enquiry details
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C8C3B6] mb-2">
                        Enquiry Type
                      </label>
                      <select
                        value={enquiryType}
                        onChange={(e) => setEnquiryType(e.target.value as EnquiryType)}
                        className="w-full min-h-[46px] rounded-xl bg-[#091913] border border-white/15 px-3.5 py-2.5 text-base sm:text-sm text-[#F3EFE6] focus:outline-none focus:border-[#D2B47C] transition-colors"
                      >
                        <option value="Freelance project">Freelance project</option>
                        <option value="Work Exchange">Work Exchange</option>
                        <option value="Service Request">Service Request</option>
                        <option value="General Enquiry">General Enquiry</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C8C3B6] mb-2">
                        Service (Optional)
                      </label>
                      <select
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full min-h-[46px] rounded-xl bg-[#091913] border border-white/15 px-3.5 py-2.5 text-base sm:text-sm text-[#F3EFE6] focus:outline-none focus:border-[#D2B47C] transition-colors"
                      >
                        <option value="">—</option>
                        {SERVICES.map((s) => (
                          <option key={s.number} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C8C3B6] mb-2">
                        Name
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full min-h-[46px] rounded-xl bg-[#091913] border border-white/15 px-3.5 py-2.5 text-base sm:text-sm text-[#F3EFE6] placeholder:text-[#6E7E75] focus:outline-none focus:border-[#D2B47C] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C8C3B6] mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full min-h-[46px] rounded-xl bg-[#091913] border border-white/15 px-3.5 py-2.5 text-base sm:text-sm text-[#F3EFE6] placeholder:text-[#6E7E75] focus:outline-none focus:border-[#D2B47C] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C8C3B6] mb-2">
                        Phone / WhatsApp
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Your contact number"
                        className="w-full min-h-[46px] rounded-xl bg-[#091913] border border-white/15 px-3.5 py-2.5 text-base sm:text-sm text-[#F3EFE6] placeholder:text-[#6E7E75] focus:outline-none focus:border-[#D2B47C] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C8C3B6] mb-2">
                        Company (Optional)
                      </label>
                      <input
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Your company or brand"
                        className="w-full min-h-[46px] rounded-xl bg-[#091913] border border-white/15 px-3.5 py-2.5 text-base sm:text-sm text-[#F3EFE6] placeholder:text-[#6E7E75] focus:outline-none focus:border-[#D2B47C] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-[#C8C3B6] mb-2">
                      Message
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about your requirement, idea or project..."
                      className="w-full rounded-xl bg-[#091913] border border-white/15 px-3.5 py-3 text-base sm:text-sm text-[#F3EFE6] placeholder:text-[#6E7E75] focus:outline-none focus:border-[#D2B47C] transition-colors resize-none"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#D2B47C] text-[#0B1D17] text-sm font-semibold hover:bg-[#E5CFA0] transition-all shadow-lg hover:-translate-y-0.5"
                    >
                      <Send className="w-4 h-4" />
                      <span>Send enquiry</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <div className="flex items-start gap-2 text-[11px] text-[#96A59C] max-w-[240px]">
                      <ShieldCheck className="w-4 h-4 text-[#D2B47C] shrink-0 mt-0.5" />
                      <span>Your information is kept private and only used to respond to your enquiry.</span>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
