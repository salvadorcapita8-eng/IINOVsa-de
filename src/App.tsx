import { useCallback, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AppointmentSection } from './components/AppointmentSection';
import { ContactsSection } from './components/ContactsSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LegalModal } from './components/LegalModal';
import { TeamSection } from './components/TeamSection';
import { TreatmentsSection } from './components/TreatmentsSection';
import { WhyChooseSection } from './components/WhyChooseSection';

export default function App() {
  const [selectedTreatment, setSelectedTreatment] = useState<string>('');
  const [legalModalType, setLegalModalType] = useState<'privacy' | 'legal' | null>(null);

  const scrollToBooking = useCallback(() => {
    const target = document.getElementById('marcacao');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.setTimeout(() => {
        const nameInput = document.getElementById('campo-nome');
        nameInput?.focus({ preventScroll: true });
      }, 450);
    }
  }, []);

  const handleRequestTreatmentInfo = useCallback(
    (treatmentTitle: string) => {
      setSelectedTreatment(treatmentTitle);
      scrollToBooking();
    },
    [scrollToBooking]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FCFBFA] text-[#1A2426]">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[80] focus:px-4 focus:py-2 focus:bg-[#0F4C54] focus:text-white focus:rounded-sm"
      >
        Saltar para o conteúdo principal
      </a>

      <Header onBookClick={scrollToBooking} />

      <main id="conteudo-principal" className="flex-1">
        <HeroSection />
        <AboutSection />
        <TreatmentsSection onRequestInfo={handleRequestTreatmentInfo} />
        <TeamSection />
        <WhyChooseSection />
        <AppointmentSection preselectedTreatment={selectedTreatment} />
        <ContactsSection />
      </main>

      <Footer onOpenLegal={setLegalModalType} />

      <LegalModal type={legalModalType} onClose={() => setLegalModalType(null)} />
    </div>
  );
}
