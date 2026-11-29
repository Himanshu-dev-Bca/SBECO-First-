import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AlertCircle, Clock, ShieldCheck, FileSpreadsheet, Activity, Scale } from 'lucide-react';
import CountUpStat from '../components/CountUpStat';
import GlassCard from '../components/GlassCard';

gsap.registerPlugin(ScrollTrigger);

export default function ProblemSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.problem-header', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
        y: 25,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
      });

      gsap.from('.problem-card', {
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
      id="problem"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-[#04060a] border-t border-white/5 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="problem-header max-w-3xl mx-auto text-center space-y-4 mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#bc490b]/15 border border-[#bc490b]/30 text-[#bc490b] text-xs font-semibold font-mono uppercase tracking-wider">
            <Scale className="w-3.5 h-3.5" />
            <span>Operational Risk & Regulatory Mandate</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Perishable Supply Chains Run on Paper Manifests and Disputed Claims
          </h2>

          <p className="text-base sm:text-lg text-slate-400 leading-relaxed">
            FDA FSMA Rule 204 mandates end-to-end Critical Tracking Event (CTE) electronic records by 2026. Yet over 70% of perishable produce handoffs still rely on manual bills-of-lading and post-hoc USB dataloggers that are inspected only after produce has already spoiled on the dock.
          </p>
        </div>

        {/* 3 Authentic Industry Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-16">
          <GlassCard className="problem-card" glowColor="twilight">
            <CountUpStat
              endValue={1.3}
              suffix="B MT"
              decimals={1}
              accent="twilight"
              label="Global Perishable Loss (SDG 12.3)"
              sublabel="UN FAO benchmark for edible produce lost annually across post-harvest transport and distribution."
            />
          </GlassCard>

          <GlassCard className="problem-card" glowColor="twilight">
            <CountUpStat
              endValue={38.4}
              suffix="%"
              decimals={1}
              accent="twilight"
              label="Undocumented Thermal Abuses"
              sublabel="In-transit temperature spikes that remain unrecorded until receiver pulp-testing triggers shipment rejection."
            />
          </GlassCard>

          <GlassCard className="problem-card" glowColor="gold">
            <CountUpStat
              endValue={6.8}
              suffix=" Days"
              decimals={1}
              accent="gold"
              label="Average Recall Isolation Latency"
              sublabel="Industry standard time to trace contaminated leafy green batches under legacy paper recordkeeping."
            />
          </GlassCard>
        </div>

        {/* Technical Data Stream Comparison */}
        <div className="problem-card grid grid-cols-1 lg:grid-cols-2 gap-6 p-6 sm:p-10 rounded-2xl bg-[#080c14] border border-white/10">
          {/* Legacy Column */}
          <div className="p-6 rounded-xl bg-black/50 border border-white/5 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/5">
              <span className="font-mono text-xs text-rose-400 font-semibold uppercase tracking-wider">
                Legacy Disconnected Operations
              </span>
              <span className="text-[10px] font-mono text-slate-500">MANUAL PROTOCOL</span>
            </div>
            <ul className="space-y-3.5 text-xs sm:text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <span className="text-rose-400 font-mono text-xs mt-0.5 font-bold">01</span>
                <span>Passive USB temp loggers extracted only at final delivery; no mid-transit intervention possible.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-rose-400 font-mono text-xs mt-0.5 font-bold">02</span>
                <span>Paper bills of lading with illegible handwriting, missing lot identifiers, and vulnerable chain-of-custody.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-rose-400 font-mono text-xs mt-0.5 font-bold">03</span>
                <span>Wholesale receivers reject full truckloads upon single perimeter pallet pulp readings, triggering costly broker litigation.</span>
              </li>
            </ul>
          </div>

          {/* FreshTrace Column */}
          <div className="p-6 rounded-xl bg-[#4db2ff]/5 border border-[#4db2ff]/20 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-white/5">
              <span className="font-mono text-xs text-[#4db2ff] font-semibold uppercase tracking-wider">
                FreshTrace Standardized Architecture
              </span>
              <span className="text-[10px] font-mono text-[#d4b483]">FSMA 204 COMPLIANT</span>
            </div>
            <ul className="space-y-3.5 text-xs sm:text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <span className="text-[#4db2ff] font-mono text-xs mt-0.5 font-bold">01</span>
                <span>Continuous cellular IoT and BLE beacons streaming 120-second ambient and setpoint deltas with automated carrier alerts.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-[#4db2ff] font-mono text-xs mt-0.5 font-bold">02</span>
                <span>Cryptographically signed GS1 EPCIS Critical Tracking Events (CTEs) capturing harvest coordinates, cooling times, and lot lineage.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-[#4db2ff] font-mono text-xs mt-0.5 font-bold">03</span>
                <span>Sub-10-minute automated mock recall audits and Arrhenius freshness forecasting that preserves remaining shelf-life days.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
