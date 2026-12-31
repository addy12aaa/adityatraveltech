import React, { Suspense, lazy, useEffect, useState } from 'react';
import { Briefcase, MessageCircle, Send } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TravelDiary } from './components/TravelDiary';
import { CurrentlyHere } from './components/CurrentlyHere';
import { SelectedWork } from './components/SelectedWork';
import { HowIWork } from './components/HowIWork';
import { Toolkit } from './components/Toolkit';
import { TravelJournal } from './components/TravelJournal';
import { Services } from './components/Services';
import { WorkExchange } from './components/WorkExchange';
import { ContactSection, EnquiryType } from './components/ContactSection';
import { Footer } from './components/Footer';
import { useSiteData } from './context/SiteDataContext';

const AdminPanel = lazy(() =>
  import('./components/AdminPanel').then((mod) => ({ default: mod.AdminPanel }))
);

function isAdminRoute() {
  if (typeof window === 'undefined') return false;
  return (
    window.location.pathname.startsWith('/admin') ||
    window.location.hash === '#admin'
  );
}

export function App() {
  const { siteConfig } = useSiteData();
  const [showAdmin, setShowAdmin] = useState<boolean>(() => isAdminRoute());
  const [enquiryType, setEnquiryType] = useState<EnquiryType>('Freelance project');
  const [selectedService, setSelectedService] = useState<string>('');
  const [prefillMessage, setPrefillMessage] = useState<string>('');

  useEffect(() => {
    const syncRoute = () => setShowAdmin(isAdminRoute());
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  const exitAdmin = () => {
    window.history.pushState({}, '', '/');
    setShowAdmin(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  if (showAdmin) {
    return (
      <Suspense
        fallback={
          <div className="min-h-screen bg-[#07080B] text-zinc-300 flex items-center justify-center font-mono-tech text-xs">
            Loading workspace...
          </div>
        }
      >
        <AdminPanel onExit={exitAdmin} />
      </Suspense>
    );
  }

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleInviteWorkExchange = () => {
    setEnquiryType('Work Exchange');
    setSelectedService('');
    setPrefillMessage(
      "Hi Aditya, I'd love to invite you for a work exchange collaboration at our property/project."
    );
    scrollToContact();
  };

  const handleSelectService = (serviceTitle: string) => {
    setEnquiryType('Service Request');
    setSelectedService(serviceTitle);
    setPrefillMessage(`Hi Aditya, I'm interested in discussing "${serviceTitle}" for my business.`);
    scrollToContact();
  };

  const handleEnquireProject = (projectTitle: string) => {
    setEnquiryType('Freelance project');
    setSelectedService('Website Development');
    setPrefillMessage(
      `Hi Aditya, I saw your "${projectTitle}" project and would love to build something similar.`
    );
    scrollToContact();
  };

  const whatsappHref = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    siteConfig.whatsappPrefill
  )}`;

  return (
    <div className="min-h-screen bg-[#07080B] text-[#F4F4F5] pb-[72px] md:pb-0">
      <Navbar />
      <main>
        <Hero onInviteWorkExchange={handleInviteWorkExchange} />
        <SelectedWork onEnquireProject={handleEnquireProject} />
        <HowIWork />
        <Services onSelectService={handleSelectService} />
        <Toolkit />
        <CurrentlyHere onInviteClick={handleInviteWorkExchange} />
        <TravelDiary />
        <TravelJournal />
        <WorkExchange onInviteWorkExchange={handleInviteWorkExchange} />
        <ContactSection
          preselectedType={enquiryType}
          preselectedService={selectedService}
          prefillMessage={prefillMessage}
        />
      </main>
      <Footer />

      {/* Sleek Mobile Quick-Action Bottom Dock */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 px-3 pt-2 pb-safe pointer-events-none">
        <div className="pointer-events-auto mx-auto max-w-sm rounded-full bg-[#0C0F16]/94 backdrop-blur-2xl border border-white/[0.12] p-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.85)] grid grid-cols-3 gap-1">
          <a
            href="#projects"
            className="flex items-center justify-center gap-1.5 min-h-[42px] rounded-full text-xs font-medium text-zinc-200 hover:bg-white/10 active:scale-95 transition-all"
          >
            <Briefcase className="w-3.5 h-3.5 text-[#F5C576]" />
            <span>Work</span>
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-1.5 min-h-[42px] rounded-full text-xs font-medium text-zinc-200 hover:bg-white/10 active:scale-95 transition-all"
          >
            <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
            <span>WhatsApp</span>
          </a>
          <a
            href="#contact"
            className="flex items-center justify-center gap-1.5 min-h-[42px] rounded-full bg-white text-[#07080B] text-xs font-semibold active:scale-95 transition-all shadow"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Hire Me</span>
          </a>
        </div>
      </div>
    </div>
  );
}

export default App;
