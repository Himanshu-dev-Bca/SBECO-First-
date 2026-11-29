import React from 'react';
import { X, ShieldCheck, CheckCircle2, ExternalLink, Download, FileText, Activity } from 'lucide-react';
import Button from './Button';

export default function ScanModal({ isOpen, onClose, batchId = 'LOT-CA-9842-ORG' }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-xl rounded-2xl bg-[#080c14] border border-white/10 p-6 sm:p-8 shadow-2xl text-left z-10 space-y-5 animate-scaleIn">
        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#4db2ff]/10 border border-[#4db2ff]/25 flex items-center justify-center text-[#4db2ff]">
              <ShieldCheck className="w-5 h-5 text-[#d4b483]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] uppercase font-mono text-[#d4b483] font-bold">
                  FDA FSMA 204 KDE AUDIT RECORD
                </span>
                <span className="text-slate-600">·</span>
                <span className="text-[10px] font-mono text-emerald-400">STATUS: VERIFIED</span>
              </div>
              <h3 className="font-heading font-bold text-base sm:text-lg text-white">
                Lot Provenance: {batchId}
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Verification Summary Banner */}
        <div className="p-3.5 rounded-xl bg-black/50 border border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div>
            <p className="text-[10px] font-mono uppercase text-slate-400">GS1 GTIN-14 / SSCC</p>
            <p className="font-mono text-white font-bold mt-0.5">10850012984201 / (00) 008500120000984214</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-mono uppercase text-slate-400">Current DFI Score</p>
            <p className="font-mono text-[#d4b483] font-bold text-sm">98.4 / 100 (Optimal)</p>
          </div>
        </div>

        {/* Critical Tracking Events Sequence */}
        <div className="space-y-2.5 text-xs">
          <h4 className="font-mono uppercase text-slate-400 text-[10px] tracking-wider">
            Critical Tracking Events (CTE) Audit Log
          </h4>

          <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
            <div className="flex justify-between font-semibold text-white">
              <span className="font-mono">CTE-01: Harvest & Initial Packing</span>
              <span className="text-[#4db2ff] font-mono text-[11px]">05:30:14 PST</span>
            </div>
            <p className="text-slate-400 text-[11px] leading-relaxed">
              Salinas Valley, CA (36.6777° N, 121.6555° W). Hydro-cooled pulp core temp: 34.0°F. PrimusGFS GAP certification: #PGFS-89104.
            </p>
          </div>

          <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
            <div className="flex justify-between font-semibold text-white">
              <span className="font-mono">CTE-02: Refrigerated Line-Haul Transit</span>
              <span className="text-[#4db2ff] font-mono text-[11px]">In Transit (I-80 East)</span>
            </div>
            <p className="text-slate-400 text-[11px] leading-relaxed">
              Carrier Fleet Reefer #104. Continuous BLE datalogger setpoint: 34.0°F, ambient return-air: 34.2°F (Delta: +0.2°F). Zero thermal excursion.
            </p>
          </div>

          <div className="p-3 rounded-lg bg-black/40 border border-white/5 space-y-1">
            <div className="flex justify-between font-semibold text-white">
              <span className="font-mono">CTE-03: Destination Terminal Receiving</span>
              <span className="text-[#d4b483] font-mono text-[11px]">Scheduled 08:00 EST</span>
            </div>
            <p className="text-slate-400 text-[11px] leading-relaxed">
              Consignee: Hunts Point Distribution Center, Dock 22. Optical inspection pre-arrival score: Grade A+ (Ethylene 0.012 ppm).
            </p>
          </div>
        </div>

        {/* Cryptographic Signature Fingerprint */}
        <div className="p-3 rounded-lg bg-[#04060a] border border-white/10 font-mono text-[10px] text-slate-400 flex flex-wrap justify-between items-center gap-2">
          <div>
            <span className="text-slate-500 block">ECDSA secp256k1 Signature:</span>
            <span className="text-slate-300">0x9c4f1a82d093e4210bc78d1033fa90812e312bc8</span>
          </div>
          <span className="text-[#4db2ff] flex items-center gap-1">
            Ledger Block #18,492,012 <ExternalLink className="w-3 h-3" />
          </span>
        </div>

        {/* Footer CTAs */}
        <div className="flex items-center gap-3 pt-2">
          <Button
            variant="glass"
            size="sm"
            className="w-full text-xs font-mono"
            icon={Download}
            onClick={() => {
              alert('Exporting FDA FSMA 204 Electronic Traceability Spreadsheet (CSV/JSON)...');
            }}
          >
            Export FSMA 204 Spreadsheet
          </Button>
          <Button
            variant="gold"
            size="sm"
            className="w-full text-xs"
            onClick={onClose}
          >
            Dismiss Record
          </Button>
        </div>
      </div>
    </div>
  );
}
