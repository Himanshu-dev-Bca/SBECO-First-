import React from 'react';
import { ShieldCheck, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#020306] border-t border-white/10 pt-16 pb-12 overflow-hidden text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/5">
          {/* Column 1: Platform Profile */}
          <div className="md:col-span-1 space-y-3 text-left">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-[#080c14] border border-white/15 flex items-center justify-center">
                <ShieldCheck className="w-4 h-4 text-[#d4b483]" />
              </div>
              <span className="font-heading font-extrabold text-base text-white tracking-tight">
                Fresh<span className="text-[#4db2ff]">Trace</span>
              </span>
            </div>
            <p className="text-slate-400 leading-relaxed text-xs">
              Continuous cold-chain telematics and cryptographic lot traceability for high-velocity agricultural supply chains. Designed for FDA FSMA Rule 204 electronic record compliance.
            </p>
            <div className="flex items-center gap-2 pt-2 text-[11px] font-mono text-slate-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>Consensus Mesh Active · 5 Nodes Synchronized</span>
            </div>
          </div>

          {/* Column 2: Platform Links */}
          <div className="text-left">
            <h4 className="font-mono font-semibold text-white uppercase text-[11px] tracking-wider mb-3">
              Infrastructure
            </h4>
            <ul className="space-y-2">
              <li><a href="#journey" className="hover:text-white transition-colors">Critical Tracking Events (CTEs)</a></li>
              <li><a href="#features" className="hover:text-white transition-colors">Parent-Child Lot Lineage</a></li>
              <li><a href="#preview" className="hover:text-white transition-colors">GS1 Digital Link 2D Resolver</a></li>
              <li><a href="#roles" className="hover:text-white transition-colors">Stakeholder Workflows</a></li>
              <li><a href="#sdg" className="hover:text-white transition-colors">Scope 3 Waste Reductions</a></li>
            </ul>
          </div>

          {/* Column 3: Standards Compliance */}
          <div className="text-left">
            <h4 className="font-mono font-semibold text-white uppercase text-[11px] tracking-wider mb-3">
              Standards & Regulatory
            </h4>
            <ul className="space-y-2">
              <li className="flex items-center gap-1.5 text-slate-300 font-mono text-[11px]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#d4b483]" /> FDA FSMA Rule 204 Ready
              </li>
              <li className="flex items-center gap-1.5 text-slate-300 font-mono text-[11px]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4db2ff]" /> GS1 EPCIS 2.0 & Digital Link
              </li>
              <li className="flex items-center gap-1.5 text-slate-300 font-mono text-[11px]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#bc490b]" /> HACCP Cold-Chain Controls
              </li>
              <li className="flex items-center gap-1.5 text-slate-300 font-mono text-[11px]">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> ISO 22005 Food Pedigree
              </li>
            </ul>
          </div>

          {/* Column 4: System Specifications */}
          <div className="text-left">
            <h4 className="font-mono font-semibold text-white uppercase text-[11px] tracking-wider mb-3">
              System Telemetry
            </h4>
            <div className="p-3 rounded-lg bg-[#080c14] border border-white/10 space-y-2 text-[11px] font-mono">
              <div className="flex justify-between">
                <span className="text-slate-500">Engine:</span>
                <span className="text-white">Three.js WebGPU + TSL</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Sensor Ingestion:</span>
                <span className="text-emerald-400">BLE / Cellular CAN</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Signatures:</span>
                <span className="text-[#d4b483]">ECDSA secp256k1</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© {new Date().getFullYear()} FreshTrace Systems Inc. Built for agricultural cold-chain visibility and compliance.</p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1 text-slate-400 hover:text-white transition-colors focus:outline-none"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
