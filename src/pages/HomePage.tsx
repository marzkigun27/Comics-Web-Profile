import React from 'react';
import { HeroSection } from '../components/HeroSection';
import { ClientMarquee } from '../components/ClientMarquee';
import { EditorialIntro } from '../components/EditorialIntro';
import { FeaturedWorkSection } from '../components/FeaturedWorkSection';
import { ServicesSection } from '../components/ServicesSection';
import { KineticMarquee } from '../components/KineticMarquee';
import { LegacyCardsSection } from '../components/LegacyCardsSection';
import { WhatsNewSection } from '../components/WhatsNewSection';
import { ReadyToRiseBanner } from '../components/ReadyToRiseBanner';

export const HomePage: React.FC = () => {
  return (
    <>
      <HeroSection />
      <ClientMarquee />
      <EditorialIntro />
      <FeaturedWorkSection />
      <ServicesSection />
      <KineticMarquee />
      <LegacyCardsSection />
      <WhatsNewSection />
      <ReadyToRiseBanner />
    </>
  );
};
