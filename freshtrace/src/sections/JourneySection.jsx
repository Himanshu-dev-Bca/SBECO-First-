import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TRACE_NODES } from '../scenes/traceCoordinates';
import {
  Tractor,
  Truck,
  Building2,
  Store,
  QrCode,
  ShieldCheck,
  CheckCircle,
  Activity,
  Layers,
} from 'lucide-react';
import GlassCard from '../components/GlassCard';

gsap.registerPlugin(ScrollTrigger);

const STEP_ICONS = [Tractor, Truck, Building2, Store, QrCode];

export default function JourneySection({ onStepChange }) {
  const sectionRef = useRef(null);
  const triggerRefs = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      triggerRefs.current.forEach((el, index) => {
        if (!el) return;

        ScrollTrigger.create({
          trigger: el,
          start: 'top 60%',
          end: 'bottom 40%',
          onEnter: () => onStepChange(index + 1),
          onEnterBack: () => onStepChange(index + 1),
        });

        gsap.from(el, {
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
          },
          y: 30,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
        });
      });

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top bottom',
        onLeaveBack: () => onStepChange(0),
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [onStepChange]);

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative py-28 sm:py-36 bg-[#04060a]/95 border-t border-white/5 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-20 text-left space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#4db2ff]/10 border border-[#4db2ff]/25 text-[#4db2ff] text-xs font-semibold font-mono uppercase tracking-wider">
            <Layers className="w-3.5 h-3.5" />
            <span>FDA FSMA 204 Critical Tracking Events</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Cryptographic Lot Lineage Across 5 Chain Handoffs
          </h2>

          <p className="text-base sm:text-lg text-slate-400">
            Scroll to follow Lot #CA-9842 in real time. Each stage writes an immutable Key Data Element (KDE) record capturing geospatial coordinates, temperature curves, and multi-party cryptographic signatures.
          </p>
        </div>

        {/* Steps Flow (Vertical Timeline with Clean Architectural Connectors) */}
        <div className="relative border-l border-white/10 ml-4 sm:ml-8 pl-6 sm:pl-12 space-y-14 lg:max-w-2xl">
          {TRACE_NODES.map((node, index) => {
            const Icon = STEP_ICONS[index] || CheckCircle;

            return (
              <div
                key={node.id}
                ref={(el) => (triggerRefs.current[index] = el)}
                className="relative group"
              >
                {/* Node Milestone Indicator */}
                <div className="absolute -left-[31px] sm:-left-[55px] top-6 w-5 h-5 rounded-full bg-[#04060a] border border-[#4db2ff] flex items-center justify-center shadow-[0_0_12px_rgba(77,178,255,0.4)] group-hover:scale-125 transition-transform duration-200">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#d4b483]" />
                </div>

                <GlassCard
                  enableTilt
                  glowColor={index === 0 ? 'gold' : index === 3 ? 'twilight' : 'blue'}
                  className="space-y-4 p-6 sm:p-7"
                >
                  {/* Step Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/5 pb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#4db2ff]/10 border border-[#4db2ff]/25 flex items-center justify-center text-[#4db2ff]">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-[#d4b483]">
                            {node.cteCode}
                          </span>
                          <span className="text-slate-600">·</span>
                          <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400">
                            {node.tag}
                          </span>
                        </div>
                        <h3 className="text-lg font-heading font-bold text-white">
                          {node.title}
                        </h3>
                      </div>
                    </div>
                    <span className="text-xs font-mono text-slate-400 bg-white/5 px-2.5 py-1 rounded border border-white/5">
                      {node.location}
                    </span>
                  </div>

                  {/* Operational Narrative */}
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {node.detail}
                  </p>

                  {/* Dense Telemetry Data Strip */}
                  <div className="grid grid-cols-3 gap-2 pt-1">
                    {Object.entries(node.metrics).map(([key, val]) => (
                      <div
                        key={key}
                        className="p-2.5 rounded-lg bg-black/40 border border-white/5 flex flex-col"
                      >
                        <span className="text-[10px] uppercase font-mono text-slate-400">
                          {key.replace(/([A-Z])/g, ' $1')}
                        </span>
                        <span className="font-mono font-bold text-slate-200 text-xs sm:text-sm mt-0.5">
                          {val}
                        </span>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
