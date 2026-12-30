import React, { useState } from 'react';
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
    setPrefillMessage(`Hi Aditya, I saw your "${projectTitle}" case study and would love to build something similar.`);
    scrollToContact();
  };

  return (
    <div className="min-h-screen bg-[#0B1D17] text-[#F3EFE6]">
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
    </div>
  );
}

export default App;
