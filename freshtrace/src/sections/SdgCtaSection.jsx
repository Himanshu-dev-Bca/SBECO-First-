import React, { useState } from 'react';
import { Globe, ArrowRight, QrCode, Search, ShieldCheck, FileSpreadsheet } from 'lucide-react';
import Button from '../components/Button';

export default function SdgCtaSection({ onTraceBatch }) {
  const [batchInput, setBatchInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const target = batchInput.trim() || 'LOT-CA-9842-ORG';
    onTraceBatch(target);
  };

  return (
    <section id="sdg" className="relative py-28 sm:py-36 bg-[#04060a] border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* UN SDG Alignment Strip */}
        <div className="mb-20 p-7 sm:p-10 rounded-2xl bg-[#080c14] border border-white/10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d4b483]/15 border border-[#d4b483]/30 text-[#d4b483] text-xs font-semibold font-mono uppercase tracking-wider">
                <Globe className="w-3.5 h-3.5" />
                <span>UN SDG 12.3 & Scope 3 Emissions</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-heading font-extrabold text-white">
                Eliminating Cold-Chain Waste at Industrial Scale
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                By detecting thermal degradation in real time rather than at final dock rejection, FreshTrace enables mid-route rerouting, dynamic markdowns, and targeted inventory allocation — directly advancing the United Nations SDG Target 12.3 goal to halve post-harvest food waste by 2030.
              </p>
            </div>

            {/* SDG Badges */}
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              {/* SDG 12 Badge */}
              <div className="p-3.5 rounded-xl bg-[#bf8b2e]/15 border border-[#bf8b2e]/30 flex items-center gap-3 w-56">
                <div className="w-11 h-11 rounded-lg bg-[#bf8b2e] text-[#04060a] font-heading font-extrabold flex items-center justify-center text-lg shrink-0">
                  12
                </div>
                <div>
                  <span className="text-[9px] uppercase font-mono tracking-wider text-[#d4b483] block font-bold">
                    UN TARGET 12.3
                  </span>
                  <p className="text-xs font-bold text-white leading-tight">
                    Responsible Consumption & Cold Chain
                  </p>
                </div>
              </div>

              {/* SDG 3 Badge */}
              <div className="p-3.5 rounded-xl bg-[#4c9f38]/15 border border-[#4c9f38]/30 flex items-center gap-3 w-56">
                <div className="w-11 h-11 rounded-lg bg-[#4c9f38] text-white font-heading font-extrabold flex items-center justify-center text-lg shrink-0">
                  3
                </div>
                <div>
                  <span className="text-[9px] uppercase font-mono tracking-wider text-emerald-400 block font-bold">
                    FOOD SAFETY
                  </span>
                  <p className="text-xs font-bold text-white leading-tight">
                    Pathogen Prevention & Public Health
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Audit Search Bar & Verification Trigger */}
        <div className="relative rounded-2xl bg-gradient-to-b from-[#080c14] to-[#04060a] border border-white/10 p-8 sm:p-14 text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#4db2ff]/10 border border-[#4db2ff]/25 text-[#4db2ff] text-xs font-mono font-semibold mb-5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#d4b483]" />
            <span>Interactive Live Audit Engine</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4">
            Audit Any Perishable Lot in Under 60 Seconds
          </h2>

          <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto mb-8">
            Test the live cryptographic ledger. Input a production GS1 lot code or select one of our verified shipments currently in refrigerated transit.
          </p>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-xl mx-auto mb-6"
          >
            <div className="relative w-full">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={batchInput}
                onChange={(e) => setBatchInput(e.target.value)}
                placeholder="Enter Lot Code (e.g. LOT-CA-9842-ORG)"
                className="w-full pl-11 pr-4 py-3 rounded-full bg-black/60 border border-white/15 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#4db2ff] focus:ring-1 focus:ring-[#4db2ff] font-mono"
              />
            </div>
            <Button
              variant="gold"
              size="md"
              className="w-full sm:w-auto shrink-0 py-3"
              icon={ArrowRight}
              iconPosition="right"
              onClick={() => {
                const target = batchInput || 'LOT-CA-9842-ORG';
                setBatchInput(target);
                onTraceBatch(target);
              }}
            >
              Audit Lot
            </Button>
          </form>

          {/* Sample Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-slate-400 font-mono">
            <span>Verified in-transit lots:</span>
            {['LOT-CA-9842-ORG', 'LOT-FL-4109-BERRY', 'LOT-MX-8201-AVO'].map((sample) => (
              <button
                key={sample}
                type="button"
                onClick={() => {
                  setBatchInput(sample);
                  onTraceBatch(sample);
                }}
                className="text-[11px] px-2.5 py-1 rounded bg-white/5 hover:bg-[#4db2ff]/15 hover:text-[#4db2ff] border border-white/10 transition-colors"
              >
                {sample}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
