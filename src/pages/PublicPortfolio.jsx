import React, { useState } from 'react';
import BackgroundGlow from '../components/BackgroundGlow';
import Header from '../components/Header';
import Footer from '../components/Footer';

import Hero from '../sections/Hero';
import About from '../sections/About';
import Skills from '../sections/Skills';
import Projects from '../sections/Projects';
import Services from '../sections/Services';
import Journey from '../sections/Journey';
import ResumeSection from '../sections/ResumeSection';
import Contact from '../sections/Contact';

import ResumeModal from '../ui/ResumeModal';

/**
 * Public Portfolio View
 * Preserves the exact Stitch design, animations, background glows, and section layouts.
 */
export default function PublicPortfolio() {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-transparent text-on-surface relative font-body-md selection:bg-primary-container selection:text-on-primary">
      {/* Fixed Ambient Developer Grid & Glow Effects */}
      <BackgroundGlow />

      {/* Sticky Navigation Header */}
      <Header />

      {/* Main Single-Page Sections Content */}
      <main className="flex-1 flex flex-col relative w-full pt-16 bg-transparent">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Services />
        <Journey />
        <ResumeSection onOpenModal={() => setIsResumeModalOpen(true)} />
        <Contact />
        <Footer />
      </main>

      {/* Controlled Interactive Resume Modal */}
      <ResumeModal
        isOpen={isResumeModalOpen}
        onClose={() => setIsResumeModalOpen(false)}
      />
    </div>
  );
}
