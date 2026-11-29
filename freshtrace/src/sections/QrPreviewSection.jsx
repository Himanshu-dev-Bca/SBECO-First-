import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { QrCode, ScanLine, Smartphone, CheckCircle, ShieldCheck, FileCheck } from 'lucide-react';
import PhoneMockup from '../components/PhoneMockup';
import Button from '../components/Button';

gsap.registerPlugin(ScrollTrigger);

export default function QrPreviewSection({ onSimulateScan }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.qr-preview-text', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
        x: -30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      });

      gsap.from('.qr-preview-phone', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
        x: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="preview"
      ref={sectionRef}
      className="relative py-28 sm:py-36 bg-[#04060a] border-t border-white/5 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Context & Specifications */}
          <div className="lg:col-span-6 space-y-6 text-left qr-preview-text">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d4b483]/15 border border-[#d4b483]/30 text-[#d4b483] text-xs font-semibold font-mono uppercase tracking-wider">
              <ScanLine className="w-3.5 h-3.5" />
              <span>Standard GS1 2D Barcode Resolver</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
              One Scan Resolves the Full Cold-Chain Audit Trail
            </h2>

            <p className="text-base sm:text-lg text-slate-400 leading-relaxed">
              When retail dock inspectors, restaurant chefs, or supermarket shoppers scan a FreshTrace 2D barcode, the standardized GS1 Digital Link resolves in under 400ms. No proprietary app required — just continuous temperature logs, harvest field coordinates, and USDA/PrimusGFS verification.
            </p>

            {/* Technical checklist */}
            <div className="space-y-3.5 pt-2">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded bg-[#4db2ff]/10 border border-[#4db2ff]/25 flex items-center justify-center text-[#4db2ff] shrink-0 mt-0.5">
                  <ShieldCheck className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Tamper-Proof Inception Record</h4>
                  <p className="text-xs text-slate-400">Cryptographically anchored to farm packhouse scale meters and hydro-cooler loggers.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded bg-[#bc490b]/10 border border-[#bc490b]/25 flex items-center justify-center text-[#bc490b] shrink-0 mt-0.5">
                  <FileCheck className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Continuous Time-Temperature Integral</h4>
                  <p className="text-xs text-slate-400">Replaces static dates with genuine biochemical shelf-life scoring (0–100 DFI).</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-6 h-6 rounded bg-[#d4b483]/10 border border-[#d4b483]/25 flex items-center justify-center text-[#d4b483] shrink-0 mt-0.5">
                  <Smartphone className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">Native Camera Compatibility</h4>
                  <p className="text-xs text-slate-400">Standard web resolution across iOS and Android without app store gating.</p>
                </div>
              </div>
            </div>

            <div className="pt-3">
              <Button
                variant="gold"
                size="md"
                icon={QrCode}
                onClick={onSimulateScan}
              >
                Simulate Consumer GS1 Scan
              </Button>
            </div>
          </div>

          {/* Right Column: Mobile Web Mockup */}
          <div className="lg:col-span-6 flex justify-center qr-preview-phone">
            <PhoneMockup />
          </div>
        </div>
      </div>
    </section>
  );
}
