import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight, QrCode, Shield, Activity, Terminal, Radio } from 'lucide-react';
import Button from '../components/Button';

export default function HeroSection({ onTraceClick, onExploreClick }) {
  const containerRef = useRef(null);
  const badgeRef = useRef(null);
  const headingRef = useRef(null);
  const subtextRef = useRef(null);
  const ctaRef = useRef(null);
  const telemetryRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from(badgeRef.current, {
        y: -15,
        opacity: 0,
        duration: 0.7,
        delay: 0.15,
      })
        .from(
          headingRef.current.querySelectorAll('.hero-line'),
          {
            y: 35,
            opacity: 0,
            duration: 0.9,
            stagger: 0.12,
          },
          '-=0.4'
        )
        .from(
          subtextRef.current,
          {
            y: 20,
            opacity: 0,
            duration: 0.7,
          },
          '-=0.5'
        )
        .from(
          ctaRef.current.children,
          {
            y: 15,
            opacity: 0,
            duration: 0.5,
            stagger: 0.1,
          },
          '-=0.4'
        )
        .from(
          telemetryRef.current,
          {
            scale: 0.96,
            opacity: 0,
            duration: 0.6,
          },
          '-=0.3'
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[92vh] lg:min-h-screen flex items-center pt-28 pb-16 lg:py-0 overflow-hidden bg-grid-pattern"
    >
      {/* Refined ambient atmosphere lighting */}
      <div className="absolute top-1/4 left-[-8%] w-[500px] h-[500px] rounded-full bg-[#4db2ff]/8 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 right-[12%] w-[420px] h-[420px] rounded-full bg-[#bc490b]/8 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Authoritative Product Positioning */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Regulatory & Telemetry Status Pill */}
            <div ref={badgeRef} className="inline-flex items-center gap-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#080c14] border border-[#4db2ff]/25 backdrop-blur-md shadow-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs font-mono font-medium tracking-wide text-slate-300">
                  FDA FSMA 204 Rule Ready
                </span>
                <span className="text-slate-600">·</span>
                <span className="text-xs font-mono text-[#4db2ff]">
                  Continuous In-Transit Telemetry
                </span>
              </div>
            </div>

            {/* Direct, Concrete Headline */}
            <h1
              ref={headingRef}
              className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-extrabold tracking-tight text-white leading-[1.08]"
            >
              <div className="overflow-hidden">
                <span className="hero-line block">Continuous Cold-Chain Telemetry.</span>
              </div>
              <div className="overflow-hidden">
                <span className="hero-line block bg-gradient-to-r from-slate-100 via-[#4db2ff] to-[#d4b483] bg-clip-text text-transparent">
                  Verifiable Lot Lineage.
                </span>
              </div>
            </h1>

            {/* Clear, Grounded Subtext */}
            <p
              ref={subtextRef}
              className="text-base sm:text-lg lg:text-xl text-slate-400 max-w-2xl font-normal leading-relaxed"
            >
              Automate Critical Tracking Events (CTEs) across harvest, refrigerated transit, and retail receiving. Protect operating margin against temperature abuse claims with immutable sensor logs and sub-second QR batch verification.
            </p>

            {/* Purposeful Enterprise CTAs */}
            <div ref={ctaRef} className="flex flex-wrap items-center gap-4 pt-2">
              <Button
                variant="gold"
                size="lg"
                icon={QrCode}
                onClick={onTraceClick}
              >
                Audit Live Lot #CA-9842
              </Button>
              <Button
                variant="glass"
                size="lg"
                icon={ArrowRight}
                iconPosition="right"
                onClick={onExploreClick}
              >
                Explore Critical Tracking Events
              </Button>
            </div>

            {/* Operational Dispatch Feed (Real-World Telemetry Bar) */}
            <div
              ref={telemetryRef}
              className="pt-6 border-t border-white/5"
            >
              <div className="p-3 sm:p-3.5 rounded-xl bg-[#080c14]/90 border border-white/10 backdrop-blur-md flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                <div className="flex items-center gap-2">
                  <Radio className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                  <span className="text-slate-400">DISPATCH:</span>
                  <span className="text-white font-semibold">Lot #CA-9842-ORG</span>
                </div>
                <div className="flex items-center gap-4 text-slate-300">
                  <span>Pulp: <strong className="text-emerald-400">34.0°F</strong></span>
                  <span className="text-slate-600">|</span>
                  <span>Ambient: <strong className="text-[#4db2ff]">34.2°F</strong></span>
                  <span className="text-slate-600">|</span>
                  <span>Delta: <strong className="text-slate-200">±0.2°F</strong></span>
                  <span className="text-slate-600">|</span>
                  <span className="text-[#d4b483]">PrimusGFS Audited</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: 3D Earth Focus Viewport */}
          <div className="lg:col-span-5 h-[320px] sm:h-[400px] lg:h-[620px] relative pointer-events-none">
            {/* Subtle orbital hairline guide rings */}
            <div className="absolute inset-0 flex items-center justify-center opacity-40">
              <div className="w-[320px] h-[320px] sm:w-[460px] sm:h-[460px] rounded-full border border-[#4db2ff]/15" />
              <div className="w-[420px] h-[420px] sm:w-[580px] sm:h-[580px] rounded-full border border-dashed border-white/10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
