import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Handshake,
  Instagram,
  Laptop,
  MessageCircle,
  MessageSquare,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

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
  { type: 'Freelance project', title: 'Project Enquiry', subtitle: 'Website, app, POS', icon: Laptop },
  { type: 'Work Exchange', title: 'Work Exchange', subtitle: 'Stay, volunteer, collab', icon: Handshake },
  { type: 'Service Request', title: 'Service Request', subtitle: 'Meta ads, GMB, reels', icon: Briefcase },
  { type: 'General Enquiry', title: 'General Enquiry', subtitle: 'Ideas & partnerships', icon: MessageSquare },
];

export const ContactSection: React.FC<ContactSectionProps> = ({
  preselectedType,
  preselectedService,
  prefillMessage,
}) => {
  const { services: SERVICES, siteConfig: SITE_CONFIG, addEnquiry } = useSiteData();
  const [enquiryType, setEnquiryType] = useState<EnquiryType>('Freelance project');
  const [service, setService] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [deliveredRemote, setDeliveredRemote] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedType) setEnquiryType(preselectedType);
  }, [preselectedType]);

  useEffect(() => {
    if (preselectedService !== undefined) setService(preselectedService);
  }, [preselectedService]);

  useEffect(() => {
    if (prefillMessage) setMessage(prefillMessage);
  }, [prefillMessage]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    setSubmitting(true);
    setSubmitError(null);
    setDeliveredRemote(false);

    // Always store locally for the /admin preview console
    addEnquiry({ enquiryType, service, name, email, phone, company, message });

    const web3FormsKey = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;
    const formspreeUrl = import.meta.env.VITE_FORMSPREE_URL as string | undefined;

    try {
      if (web3FormsKey) {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: web3FormsKey,
            subject: `[Portfolio] ${enquiryType} — ${name}`,
            from_name: name,
            email,
            phone,
            company,
            service,
            message,
          }),
        });
        if (!res.ok) throw new Error('Could not deliver via Web3Forms.');
        setDeliveredRemote(true);
      } else if (formspreeUrl) {
        const res = await fetch(formspreeUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            enquiryType,
            service,
            name,
            email,
            phone,
            company,
            message,
          }),
        });
        if (!res.ok) throw new Error('Could not deliver via Formspree.');
        setDeliveredRemote(true);
      }
    } catch {
      setSubmitError(
        'Direct email delivery failed right now — please tap WhatsApp or Email below so your message reaches me immediately.'
      );
    } finally {
      setSubmitting(false);
      setSubmitted(true);
    }
  };

  const formattedWhatsappMessage = () => {
    const lines = [
      `Hi Aditya! New ${enquiryType} from your portfolio:`,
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
    <section id="contact" className="relative py-24 sm:py-32 bg-obsidian-grid overflow-x-clip border-t border-white/[0.06]">
      <div className="pointer-events-none absolute left-1/4 bottom-0 w-[480px] h-[340px] rounded-full bg-[#6366F1]/[0.08] blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left intro */}
          <div className="lg:col-span-5">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#F5C576] mb-3.5">
              // Contact — 05
            </p>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.04] text-white mb-4">
              Have something{' '}
              <span className="font-editorial italic font-normal text-gold-gradient">in mind?</span>
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed mb-6 max-w-md">
              Tell me about your website, app, restaurant POS, property, or barter idea. Direct response on WhatsApp, Instagram, or Email.
            </p>
            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] border border-white/[0.12] text-xs font-medium text-zinc-200 hover:border-pink-400/60 hover:text-white transition-colors mb-7"
            >
              <Instagram className="w-4 h-4 text-pink-400" />
              <span>DM on Instagram @{SITE_CONFIG.instagramHandle}</span>
            </a>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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
                        ? 'bg-[#141822] border-[#F5C576]/70 shadow-lg'
                        : 'bg-white/[0.03] border-white/[0.08] hover:border-white/25'
                    }`}
                  >
                    <Icon className={`w-4 h-4 mt-0.5 shrink-0 ${active ? 'text-[#F5C576]' : 'text-zinc-500'}`} />
                    <div>
                      <p className="text-sm font-semibold text-white">{card.title}</p>
                      <p className="text-[11px] text-zinc-400 mt-0.5">{card.subtitle}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Form Console */}
          <div className="lg:col-span-7">
            <div className="glass-bento rounded-3xl p-6 sm:p-9">
              <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] pb-5 mb-6">
                <div className="flex items-center gap-2.5">
                  <Send className="w-4 h-4 text-[#F5C576]" />
                  <h3 className="text-xl font-semibold text-white">Send an Enquiry</h3>
                </div>
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                  Direct Reply
                </span>
              </div>

              {submitted ? (
                <div className="py-10 text-center animate-fade-in">
                  <div className="w-14 h-14 mx-auto rounded-full bg-emerald-500/15 border border-emerald-400/40 flex items-center justify-center text-emerald-300 mb-5">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h4 className="text-2xl font-bold text-white mb-2">
                    {deliveredRemote ? `Message sent, ${name}!` : `Ready to send, ${name}!`}
                  </h4>
                  <p className="text-sm text-zinc-400 max-w-md mx-auto mb-4 leading-relaxed">
                    {deliveredRemote ? (
                      <>
                        Your <strong className="text-[#F5C576]">{enquiryType}</strong> has been delivered. For an even faster reply, you can also ping me on WhatsApp below.
                      </>
                    ) : (
                      <>
                        Choose WhatsApp or Email below to send your <strong className="text-[#F5C576]">{enquiryType}</strong> directly.
                      </>
                    )}
                  </p>
                  {submitError && (
                    <p className="text-xs text-amber-300 bg-amber-500/10 border border-amber-500/30 rounded-xl px-4 py-2.5 max-w-md mx-auto mb-5">
                      {submitError}
                    </p>
                  )}
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={formattedWhatsappMessage()}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 min-h-[46px] px-6 py-3 rounded-full bg-white text-[#07080B] text-sm font-semibold hover:bg-[#F5C576] transition-colors"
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
                      className="inline-flex items-center gap-2 min-h-[46px] px-6 py-3 rounded-full border border-white/20 text-zinc-100 text-sm font-medium hover:border-[#F5C576] transition-colors"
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
                    className="mt-6 text-xs text-zinc-400 underline hover:text-[#F5C576]"
                  >
                    Edit details
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-zinc-400 mb-2">
                        Enquiry Type
                      </label>
                      <select
                        value={enquiryType}
                        onChange={(e) => setEnquiryType(e.target.value as EnquiryType)}
                        className="w-full min-h-[46px] rounded-xl bg-[#090B10] border border-white/[0.12] px-3.5 py-2.5 text-base sm:text-sm text-white focus:outline-none focus:border-[#F5C576] transition-colors"
                      >
                        <option value="Freelance project">Freelance project</option>
                        <option value="Work Exchange">Work Exchange</option>
                        <option value="Service Request">Service Request</option>
                        <option value="General Enquiry">General Enquiry</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-zinc-400 mb-2">
                        Service (Optional)
                      </label>
                      <select
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full min-h-[46px] rounded-xl bg-[#090B10] border border-white/[0.12] px-3.5 py-2.5 text-base sm:text-sm text-white focus:outline-none focus:border-[#F5C576] transition-colors"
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
                      <label className="block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-zinc-400 mb-2">
                        Name
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full min-h-[46px] rounded-xl bg-[#090B10] border border-white/[0.12] px-3.5 py-2.5 text-base sm:text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#F5C576] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-zinc-400 mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full min-h-[46px] rounded-xl bg-[#090B10] border border-white/[0.12] px-3.5 py-2.5 text-base sm:text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#F5C576] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-zinc-400 mb-2">
                        Phone / WhatsApp
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Your contact number"
                        className="w-full min-h-[46px] rounded-xl bg-[#090B10] border border-white/[0.12] px-3.5 py-2.5 text-base sm:text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#F5C576] transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-zinc-400 mb-2">
                        Company (Optional)
                      </label>
                      <input
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Your company or brand"
                        className="w-full min-h-[46px] rounded-xl bg-[#090B10] border border-white/[0.12] px-3.5 py-2.5 text-base sm:text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#F5C576] transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono-tech text-[10px] uppercase tracking-[0.18em] text-zinc-400 mb-2">
                      Message
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell me about your requirement, idea, or project..."
                      className="w-full rounded-xl bg-[#090B10] border border-white/[0.12] px-3.5 py-3 text-base sm:text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-[#F5C576] transition-colors resize-none"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-full bg-white text-[#07080B] text-sm font-semibold hover:bg-[#F5C576] transition-all shadow-lg hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      <Send className="w-4 h-4" />
                      <span>{submitting ? 'Sending...' : 'Send enquiry'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <div className="flex items-start gap-2 text-[11px] text-zinc-500 max-w-[230px]">
                      <ShieldCheck className="w-4 h-4 text-[#F5C576] shrink-0 mt-0.5" />
                      <span>Private &amp; used only to reply to your enquiry.</span>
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
