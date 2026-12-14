import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { ResearchSection } from './components/ResearchSection';
import { AwardsSection } from './components/AwardsSection';
import { ContactModal } from './components/ContactModal';
import { Footer } from './components/Footer';

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#1E4EE0] text-[#111116] selection:bg-[#D2FD51] selection:text-[#111116]">
      {/* Top Navigation */}
      <Header
        onOpenContact={() => setIsContactOpen(true)}
        onNavigate={handleNavigate}
      />

      {/* Main Content */}
      <main>
        {/* 1. Electric Cobalt Hero & Speaking Video */}
        <Hero onOpenContact={() => setIsContactOpen(true)} />

        {/* 2. Acid Lime Horizontal Showcase Carousel + Full-Screen Lightbox */}
        <Projects />

        {/* 3. Warm Coral Awards & Me on the News */}
        <AwardsSection />

        {/* 4. Editorial Ivory Research Showcase */}
        <ResearchSection />
      </main>

      {/* Acid Lime Interactive Contact Footer */}
      <Footer
        onOpenContact={() => setIsContactOpen(true)}
        onNavigate={handleNavigate}
      />

      {/* Contact Dialog */}
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </div>
  );
}
