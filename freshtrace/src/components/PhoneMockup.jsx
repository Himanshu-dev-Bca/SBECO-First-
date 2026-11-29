import React, { useState } from 'react';
import {
  ShieldCheck,
  Thermometer,
  MapPin,
  Calendar,
  Lock,
  ExternalLink,
  Award,
  Sparkles,
  Fingerprint,
} from 'lucide-react';

export default function PhoneMockup() {
  const [activeTab, setActiveTab] = useState('telemetry'); // 'telemetry' | 'pedigree'
  const [unit, setUnit] = useState('F'); // 'F' | 'C'

  const tempDisplay = unit === 'F' ? '34.0°F' : '1.1°C';
  const rangeDisplay = unit === 'F' ? '33.8°F – 34.4°F' : '1.0°C – 1.3°C';

  return (
    <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[370px]">
      {/* Subtle outer reflection glow */}
      <div className="absolute -inset-3 rounded-[46px] bg-gradient-to-tr from-[#4db2ff]/10 via-[#d4b483]/10 to-transparent blur-xl pointer-events-none" />

      {/* Titanium-finish chassis */}
      <div className="relative rounded-[42px] bg-[#0c121e] p-3 shadow-2xl border border-white/10 ring-1 ring-black">
        {/* Dynamic Island Speaker cutout */}
        <div className="absolute top-5 left-1/2 -translate-x-1/2 w-24 h-4 bg-black rounded-full z-30 flex items-center justify-end px-2.5">
          <div className="w-2 h-2 rounded-full bg-[#4db2ff]/30 ring-1 ring-[#4db2ff]/50" />
        </div>

        {/* Screen Display */}
        <div className="relative rounded-[32px] bg-[#04060a] overflow-hidden text-left text-xs border border-white/5 pt-8 pb-5 px-3.5">
          {/* Status Bar */}
          <div className="flex justify-between items-center text-[10px] text-slate-400 mb-2 px-1">
            <span className="font-mono">09:41</span>
            <div className="flex items-center gap-1.5">
              <span className="font-mono text-[9px] text-[#4db2ff]">LTE</span>
              <div className="w-3.5 h-2 border border-slate-400 rounded-2xs p-0.5">
                <div className="w-full h-full bg-[#d4b483] rounded-3xs" />
              </div>
            </div>
          </div>

          {/* Safari / Chrome Minimal Address Bar */}
          <div className="flex items-center justify-center gap-1.5 py-1 px-3 mb-3 rounded-full bg-white/5 border border-white/5 text-[9px] text-slate-400 font-mono">
            <Lock className="w-2.5 h-2.5 text-emerald-400" />
            <span className="truncate">freshtrace.id/01/00850012/10/LOT-CA-9842</span>
          </div>

          {/* GS1 Digital Link Resolved Header */}
          <div className="flex items-center justify-between pb-2.5 border-b border-white/10">
            <div>
              <span className="text-[9px] uppercase font-mono tracking-wider text-slate-400 block">
                GS1 GTIN-14: 10850012984201
              </span>
              <h4 className="font-heading font-bold text-sm text-white">
                Organic Baby Spinach (16oz)
              </h4>
            </div>
            <span className="px-2 py-0.5 rounded text-[9px] font-mono font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
              PASS: FSMA 204
            </span>
          </div>

          {/* Dynamic Freshness Score Card */}
          <div className="mt-2.5 p-3 rounded-xl bg-gradient-to-br from-[#0c121e] to-[#04060a] border border-[#4db2ff]/20 flex items-center justify-between">
            <div>
              <span className="text-[9px] uppercase tracking-wider text-slate-400 font-mono">
                Dynamic Freshness Index (DFI)
              </span>
              <div className="flex items-baseline gap-1 mt-0.5">
                <span className="font-heading text-2xl font-extrabold text-white">98.4</span>
                <span className="text-[10px] text-[#4db2ff] font-mono font-semibold">/ 100</span>
              </div>
              <p className="text-[10px] text-slate-300 mt-0.5 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-[#d4b483]" /> 8 Days Projected Shelf Life
              </p>
            </div>
            <div className="relative w-12 h-12 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-slate-800"
                  strokeWidth="3.2"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-[#4db2ff]"
                  strokeDasharray="98.4, 100"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <Award className="w-4 h-4 text-[#d4b483] absolute" />
            </div>
          </div>

          {/* Tab Controls */}
          <div className="mt-2.5 grid grid-cols-2 p-0.5 rounded-lg bg-white/5 text-[10px] font-mono">
            <button
              onClick={() => setActiveTab('telemetry')}
              className={`py-1 rounded font-medium transition-all ${
                activeTab === 'telemetry' ? 'bg-[#4db2ff]/20 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Cold Telemetry
            </button>
            <button
              onClick={() => setActiveTab('pedigree')}
              className={`py-1 rounded font-medium transition-all ${
                activeTab === 'pedigree' ? 'bg-[#4db2ff]/20 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Farm Origin
            </button>
          </div>

          {activeTab === 'telemetry' ? (
            <div className="mt-2 space-y-2">
              {/* Cold-Chain Chart */}
              <div className="p-2.5 rounded-xl bg-black/40 border border-white/5">
                <div className="flex items-center justify-between text-[10px] mb-1">
                  <div className="flex items-center gap-1.5 text-slate-300">
                    <Thermometer className="w-3 h-3 text-[#4db2ff]" />
                    <span>Continuous Temp History</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => setUnit('F')}
                      className={`px-1 py-0.5 rounded text-[8px] font-mono ${unit === 'F' ? 'bg-white/20 text-white' : 'text-slate-500'}`}
                    >
                      °F
                    </button>
                    <button
                      onClick={() => setUnit('C')}
                      className={`px-1 py-0.5 rounded text-[8px] font-mono ${unit === 'C' ? 'bg-white/20 text-white' : 'text-slate-500'}`}
                    >
                      °C
                    </button>
                  </div>
                </div>

                <div className="flex justify-between items-baseline mb-1">
                  <span className="font-mono text-sm font-bold text-white">{tempDisplay}</span>
                  <span className="font-mono text-[9px] text-emerald-400">Range: {rangeDisplay}</span>
                </div>

                {/* Micro hourly bar graph */}
                <div className="h-8 w-full flex items-end gap-1 pt-1 border-b border-white/5 pb-1">
                  {[48, 50, 49, 51, 48, 50, 49, 48, 50, 47, 49, 48].map((h, i) => (
                    <div
                      key={i}
                      style={{ height: `${h}%` }}
                      className="flex-1 bg-gradient-to-t from-[#4db2ff]/40 to-[#4db2ff] rounded-t-3xs"
                    />
                  ))}
                </div>
                <div className="flex justify-between text-[8px] text-slate-500 mt-0.5 font-mono">
                  <span>05:30 Harvest</span>
                  <span>14:00 Transit</span>
                  <span>08:15 Dock Intake</span>
                </div>
              </div>

              {/* Verified Key Data Elements */}
              <div className="p-2 rounded-xl bg-black/40 border border-white/5 space-y-1 text-[10px]">
                <div className="flex justify-between">
                  <span className="text-slate-400">Carrier Logger ID</span>
                  <span className="font-mono text-slate-200">BLE-TK-90812-C</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Reefer Seal #</span>
                  <span className="font-mono text-emerald-400">SEAL-89104 (INTACT)</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-2 space-y-2">
              <div className="p-2.5 rounded-xl bg-black/40 border border-white/5 space-y-1.5 text-[10px]">
                <div className="flex items-start gap-1.5">
                  <MapPin className="w-3 h-3 text-[#bc490b] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">GreenValley Organic Producers</p>
                    <p className="text-[9px] text-slate-400 font-mono">Salinas Valley, CA · Field 14B</p>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-1 border-t border-white/5">
                  <span className="text-slate-400">Harvest Date & Time</span>
                  <span className="text-slate-200 font-mono text-[9px]">Today, 05:30:14 PST</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">Audit Protocol</span>
                  <span className="text-[#d4b483] font-mono text-[9px]">PrimusGFS GAP Certified</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-slate-400">ECDSA Lot Hash</span>
                  <span className="text-slate-400 font-mono text-[9px]">0x9c4f...e312</span>
                </div>
              </div>
            </div>
          )}

          {/* Bottom Footnote */}
          <div className="mt-2.5 text-center py-1.5 px-2 rounded bg-white/5 border border-white/5">
            <p className="text-[9px] font-mono text-slate-400">
              Resolved via native camera · Standard GS1 Digital Link
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
