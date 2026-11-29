import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import EarthScene from './scenes/EarthScene';
import HeroSection from './sections/HeroSection';
import ProblemSection from './sections/ProblemSection';
import JourneySection from './sections/JourneySection';
import FeaturesGrid from './sections/FeaturesGrid';
import QrPreviewSection from './sections/QrPreviewSection';
import RolesSection from './sections/RolesSection';
import SdgCtaSection from './sections/SdgCtaSection';
import ScanModal from './components/ScanModal';
import { useReducedMotion } from './hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [activeStep, setActiveStep] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [activeBatchId, setActiveBatchId] = useState('LOT-CA-9842-ORG');
  const [isMobile, setIsMobile] = useState(false);
  const appRef = useRef(null);
  const prefersReduced = useReducedMotion();

  // Responsive device check
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile, { passive: true });
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // GSAP context cleanup
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Global master scroll triggers refresh on load
      ScrollTrigger.refresh();
    }, appRef);

    return () => ctx.revert();
  }, []);

  const handleOpenScan = (batchId = 'LOT-CA-9842-ORG') => {
    setActiveBatchId(batchId);
    setModalOpen(true);
  };

  const handleScrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <div ref={appRef} className="relative min-h-screen bg-[#04060a] text-[#f1f5f9]">
      {/* 3D WebGPU Earth Scene Canvas (Persistent in Hero & Journey) */}
      <EarthScene
        activeStep={prefersReduced ? 0 : activeStep}
        isMobile={isMobile}
      />

      {/* Sticky Glass Navbar */}
      <Navbar onScanClick={() => handleOpenScan('LOT-CA-9842-ORG')} />

      {/* Landing Page Content Sections */}
      <main className="relative z-10">
        {/* Section 2: Authoritative Hero */}
        <HeroSection
          onTraceClick={() => handleOpenScan('LOT-CA-9842-ORG')}
          onExploreClick={() => handleScrollToSection('journey')}
        />

        {/* Section 3: Risk Analysis (FDA FSMA 204 & In-Transit Friction) */}
        <ProblemSection />

        {/* Section 4: Scroll-pinned 5 Critical Tracking Events */}
        <JourneySection onStepChange={setActiveStep} />

        {/* Section 5: Technical Architecture Bento Grid */}
        <FeaturesGrid />

        {/* Section 6: Standard GS1 Digital Link 2D Barcode Resolver */}
        <QrPreviewSection onSimulateScan={() => handleOpenScan('LOT-CA-9842-ORG')} />

        {/* Section 7: Role-Based Supply Chain Workflows */}
        <RolesSection />

        {/* Section 8: SDG 12.3 Strip & Lot Lookup Engine */}
        <SdgCtaSection onTraceBatch={(id) => handleOpenScan(id)} />
      </main>

      {/* Section 9: Footer */}
      <Footer />

      {/* Interactive Cryptographic Trace Report Modal */}
      <ScanModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        batchId={activeBatchId}
      />
    </div>
  );
}
