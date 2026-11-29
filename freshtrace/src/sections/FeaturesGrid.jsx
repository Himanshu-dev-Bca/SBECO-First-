import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GitBranch, QrCode, Radio, Cpu, BarChart3, Database } from 'lucide-react';
import GlassCard from '../components/GlassCard';

gsap.registerPlugin(ScrollTrigger);

const FEATURES = [
  {
    icon: GitBranch,
    tag: 'GRAPH LINEAGE ENGINE',
    title: 'Parent-Child Lot Genealogy',
    description:
      'Manage multi-field harvests, bulk wash commingling, and crate repackaging. The directed acyclic graph (DAG) preserves upstream seed origin and chemical application logs across all downstream split pallet shipments.',
    glow: 'blue',
    spec: 'GS1 EPCIS 2.0 Compliant',
  },
  {
    icon: QrCode,
    tag: 'STANDARD IDENTIFIERS',
    title: 'GS1 Digital Link Resolution',
    description:
      'Dual-purpose 2D barcodes that scan simultaneously on industrial Zebra fixed warehouse cameras and native smartphone camera viewfinders. Zero app installation, zero proprietary walled-gardens.',
    glow: 'gold',
    spec: 'Sub-400ms Edge Resolver',
  },
  {
    icon: Radio,
    tag: 'IN-TRANSIT TELEMETRY',
    title: 'Cellular & BLE Logger Ingestion',
    description:
      'Native telematics integration with Thermo King, Carrier Transicold, and Emerson discrete loggers. Automated webhooks fire instant alerts when ambient return-air deviates from setpoint by more than ±1.5°F for 15+ minutes.',
    glow: 'blue',
    spec: '±0.1°F Sensor Precision',
  },
  {
    icon: BarChart3,
    tag: 'PREDICTIVE QUALITY',
    title: 'Arrhenius Biochemical Shelf-Life Modeling',
    description:
      'Replaces arbitrary printed "Best By" guesses with dynamic respiration and decay curves calculated from continuous thermal exposure integrals. Enables precision dynamic markdowns to prevent dock dumpsters.',
    glow: 'twilight',
    spec: 'Real-Time DFI Algorithm',
  },
];

export default function FeaturesGrid() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.feature-card', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="features"
      ref={sectionRef}
      className="relative py-28 sm:py-36 bg-[#04060a] border-t border-white/5 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#4db2ff]/10 border border-[#4db2ff]/25 text-[#4db2ff] text-xs font-semibold font-mono uppercase tracking-wider">
            <Cpu className="w-3.5 h-3.5" />
            <span>Industrial Core Architecture</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Engineered for High-Throughput Perishable Logistics
          </h2>

          <p className="text-base sm:text-lg text-slate-400">
            A unified infrastructure bridging hardware cold-chain sensors, cryptographic custody signatures, and biochemical decay forecasting.
          </p>
        </div>

        {/* 2x2 Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {FEATURES.map((feat) => {
            const Icon = feat.icon;
            return (
              <GlassCard
                key={feat.title}
                enableTilt
                glowColor={feat.glow}
                className="feature-card flex flex-col justify-between h-full p-7 sm:p-8 group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-11 h-11 rounded-xl bg-[#4db2ff]/10 border border-[#4db2ff]/25 flex items-center justify-center text-[#4db2ff] group-hover:scale-105 group-hover:border-[#4db2ff] transition-all duration-200">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-[11px] px-2.5 py-1 rounded bg-white/5 text-[#d4b483] border border-white/10">
                      {feat.spec}
                    </span>
                  </div>

                  <span className="text-[10px] uppercase font-mono font-semibold tracking-widest text-[#4db2ff] block mb-2">
                    {feat.tag}
                  </span>

                  <h3 className="text-xl sm:text-2xl font-heading font-bold text-white mb-3 group-hover:text-[#4db2ff] transition-colors">
                    {feat.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {feat.description}
                  </p>
                </div>

                <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-slate-500 font-mono">
                  <span>Cryptographic Primitive: ECDSA secp256k1</span>
                  <span className="text-slate-400 group-hover:text-white transition-colors">
                    Technical Specs →
                  </span>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
