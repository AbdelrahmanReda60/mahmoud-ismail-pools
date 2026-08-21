'use client';

import React, { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Hero } from '@/components/sections/Hero';
import { TrustStrip } from '@/components/sections/TrustStrip';
import { Services } from '@/components/sections/Services';
import { FeaturedProjects } from '@/components/sections/FeaturedProjects';
import { BeforeAfterSection } from '@/components/sections/BeforeAfterSection';
import { Experience } from '@/components/sections/Experience';
import { About } from '@/components/sections/About';
import { Process } from '@/components/sections/Process';
import { ContactCTA } from '@/components/sections/ContactCTA';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppFloater } from '@/components/layout/WhatsAppFloater';
import { QuoteWizardModal } from '@/components/interactive/QuoteWizardModal';

export default function HomePage() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [selectedServiceForQuote, setSelectedServiceForQuote] = useState('pools');

  const handleOpenQuoteModal = (serviceId?: string) => {
    if (serviceId) {
      setSelectedServiceForQuote(serviceId);
    }
    setQuoteModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-obsidian-950 text-slate-900 dark:text-slate-100 selection:bg-cyan-500 selection:text-white">
      {/* Sticky Header Navigation */}
      <Header onOpenQuoteModal={() => handleOpenQuoteModal()} />

      {/* Main Page Flow Narrative */}
      <main className="flex-1">
        {/* 1. Hero */}
        <Hero onOpenQuoteModal={() => handleOpenQuoteModal()} />

        {/* 2. Trust & Pillars Strip */}
        <TrustStrip />

        {/* 3. Core Services Grid */}
        <Services onOpenQuoteModal={(id) => handleOpenQuoteModal(id)} />

        {/* 4. Featured Authentic Projects Showcase */}
        <FeaturedProjects />

        {/* 5. Major Feature: Interactive Before & After Transformation Suite */}
        <BeforeAfterSection onOpenQuoteModal={() => handleOpenQuoteModal('maintenance')} />

        {/* 6. Selected Landmark Experience with Transparent Attribution */}
        <Experience />

        {/* 7. About Mahmoud Ismail */}
        <About onOpenQuoteModal={() => handleOpenQuoteModal()} />

        {/* 8. How We Work — 6-Step Execution Process */}
        <Process />

        {/* 9. Direct Consultation & Quote Hub */}
        <ContactCTA onOpenQuoteModal={() => handleOpenQuoteModal()} />
      </main>

      {/* 10. Comprehensive Footer */}
      <Footer onOpenQuoteModal={() => handleOpenQuoteModal()} />

      {/* Persistent WhatsApp Floating Quick-Action */}
      <WhatsAppFloater />

      {/* Interactive Project Quote & Consultation Wizard Modal */}
      <QuoteWizardModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        initialService={selectedServiceForQuote}
      />
    </div>
  );
}
