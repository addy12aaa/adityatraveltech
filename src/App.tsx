import React, { useState } from 'react';
import { Briefcase, MessageCircle, Send } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TravelDiary } from './components/TravelDiary';
import { CurrentlyHere } from './components/CurrentlyHere';
import { SelectedWork } from './components/SelectedWork';
import { Toolkit } from './components/Toolkit';
import { TravelJournal } from './components/TravelJournal';
import { Services } from './components/Services';
import { WorkExchange } from './components/WorkExchange';
import { ContactSection, EnquiryType } from './components/ContactSection';
import { Footer } from './components/Footer';
import { SITE_CONFIG } from './data/siteData';

export function App() {
  const [enquiryType, setEnquiryType] = useState<EnquiryType>('Freelance project');
  const [selectedService, setSelectedService] = useState<string>('');
  const [prefillMessage, setPrefillMessage] = useState<string>('');

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleInviteWorkExchange = () => {
    setEnquiryType('Work Exchange');
    setSelectedService('');
    setPrefillMessage("Hi Aditya, I'd love to invite you for a work exchange collaboration at our property/project.");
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
    setPrefillMessage(`Hi Aditya, I saw your "${projectTitle}" project and would love to build something similar.`);
    scrollToContact();
  };

  const whatsappHref = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    SITE_CONFIG.whatsappPrefill
  )}`;

  return (
    <div className="min-h-screen bg-[#0B1D17] text-[#F3EFE6] pb-[72px] md:pb-0">
      <Navbar />
      <main>
        <Hero onInviteWorkExchange={handleInviteWorkExchange} />
        <TravelDiary />
        <CurrentlyHere onInviteClick={handleInviteWorkExchange} />
        <SelectedWork onEnquireProject={handleEnquireProject} />
        <Toolkit />
        <TravelJournal />
        <Services onSelectService={handleSelectService} />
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
        <div className="pointer-events-auto mx-auto max-w-sm rounded-full bg-[#0A1E17]/94 backdrop-blur-xl border border-[#D2B47C]/30 p-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.65)] grid grid-cols-3 gap-1">
          <a
            href="#projects"
            className="flex items-center justify-center gap-1.5 min-h-[42px] rounded-full text-xs font-medium text-[#EFEAE0] hover:bg-white/10 active:scale-95 transition-all"
          >
            <Briefcase className="w-3.5 h-3.5 text-[#D2B47C]" />
            <span>Projects</span>
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-1.5 min-h-[42px] rounded-full text-xs font-medium text-[#EFEAE0] hover:bg-white/10 active:scale-95 transition-all"
          >
            <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
            <span>WhatsApp</span>
          </a>
          <a
            href="#contact"
            className="flex items-center justify-center gap-1.5 min-h-[42px] rounded-full bg-[#D2B47C] text-[#0B1D17] text-xs font-semibold active:scale-95 transition-all shadow"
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
