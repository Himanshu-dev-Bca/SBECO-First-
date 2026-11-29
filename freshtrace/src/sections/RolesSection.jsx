import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Users, Shield, Sprout, Truck, Store, UserCheck, Key, CheckCircle, FileText } from 'lucide-react';
import GlassCard from '../components/GlassCard';

gsap.registerPlugin(ScrollTrigger);

const ROLES = [
  {
    id: 'farmer',
    name: 'Grower & Packhouse',
    icon: Sprout,
    tag: 'CTE-HARVEST / COMMISSION',
    requiresLogin: true,
    accent: 'gold',
    description:
      'Creates the genesis Key Data Element (KDE) record upon harvest. Binds field coordinates, hydro-cooler pulp temperature logs, organic certifications, and assigns GS1 GTIN-14 lot identifiers.',
    capabilities: [
      'Commission GS1 Digital Link 2D barcode labels at packhouse scales',
      'Bind pre-harvest chemical application and soil test logs to lot ID',
      'Assign wireless BLE cold-chain logger to pallet SSCC tags',
      'Sign initial bill of lading with cryptographic hardware key',
    ],
  },
  {
    id: 'transporter',
    name: 'Reefer Carrier & Dispatch',
    icon: Truck,
    tag: 'CTE-SHIPPING / IN-TRANSIT',
    requiresLogin: true,
    accent: 'blue',
    description:
      'Refrigerated line-haul carriers and 3PL dispatchers. Continuous telematics stream ambient and return-air sensor deltas into the ledger, establishing undeniable proof of carrier cold-chain compliance.',
    capabilities: [
      'Automated custody transfer upon electronic BOL handoff',
      'Real-time ±1.5°F thermal breach webhook alerts to dispatch',
      'Continuous GPS geofence tracking and door-opening logs',
      'Carrier liability defense against unwarranted receiver dock rejections',
    ],
  },
  {
    id: 'retailer',
    name: 'Distribution & Retail QA',
    icon: Store,
    tag: 'CTE-RECEIVING / INTAKE',
    requiresLogin: true,
    accent: 'twilight',
    description:
      'Receiving dock inspectors at distribution centers and supermarkets. Instant multi-sensor verification determines shipment acceptance within 60 seconds of dock arrival.',
    capabilities: [
      'Instant electronic dock acceptance or automated quarantine flag',
      'Dynamic inventory rotation prioritized by Arrhenius Freshness Index',
      'RFID smart display shelf sync with automated markdown schedules',
      'Targeted lot recall isolation executed in under 2 minutes',
    ],
  },
  {
    id: 'consumer',
    name: 'Shopper & Commercial Kitchen',
    icon: UserCheck,
    tag: 'GS1 DIGITAL LINK RESOLUTION',
    requiresLogin: false,
    accent: 'gold',
    description:
      'Supermarket shoppers, restaurant head chefs, and hospital dietary directors. Scans the carton 2D barcode directly via native camera with zero app download or login required.',
    capabilities: [
      'Resolve complete harvest hour, field location, and cold-chain log in < 400ms',
      'Verify PrimusGFS, USDA Organic, and GAP safety certifications',
      'Check calculated remaining days of peak freshness',
      'Zero user tracking, zero account creation, zero friction',
    ],
  },
  {
    id: 'admin',
    name: 'FSMA 204 & Safety Auditor',
    icon: Shield,
    tag: 'REGULATORY AUDIT / FDA',
    requiresLogin: true,
    accent: 'blue',
    description:
      'FDA food safety officers, state agricultural inspectors, and corporate quality assurance executives requiring comprehensive supply chain traceability spreadsheets within 24 hours.',
    capabilities: [
      'Generate FDA FSMA 204 sortable electronic spreadsheet on demand',
      'Trace contaminated lot distribution across all downstream consignees in 10 minutes',
      'Audit cryptographic signatures across multi-carrier custody transfers',
      'Analyze network-wide cold-chain efficiency and Scope 3 food waste offsets',
    ],
  },
];

export default function RolesSection() {
  const [selectedRole, setSelectedRole] = useState(ROLES[0]);
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.roles-header', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
        y: 25,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="roles"
      ref={sectionRef}
      className="relative py-28 sm:py-36 bg-[#04060a] border-t border-white/5 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="roles-header max-w-3xl mx-auto text-center space-y-4 mb-16 sm:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#4db2ff]/10 border border-[#4db2ff]/25 text-[#4db2ff] text-xs font-semibold font-mono uppercase tracking-wider">
            <Users className="w-3.5 h-3.5" />
            <span>Multi-Stakeholder Architecture</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Role-Based Workflows Across the Cold-Chain Lifecycle
          </h2>

          <p className="text-base sm:text-lg text-slate-400">
            Tailored interfaces, cryptographic permission models, and compliance reporting designed specifically for growers, carriers, retail buyers, and consumers.
          </p>
        </div>

        {/* Roles Selector Tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-2.5 mb-10">
          {ROLES.map((role) => {
            const Icon = role.icon;
            const isSelected = selectedRole.id === role.id;

            return (
              <button
                key={role.id}
                onClick={() => setSelectedRole(role)}
                className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 select-none cursor-pointer border ${
                  isSelected
                    ? 'bg-[#4db2ff]/15 border-[#4db2ff] text-white shadow-sm'
                    : 'bg-[#080c14] border-white/10 text-slate-400 hover:text-white hover:border-white/20'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-[#d4b483]' : 'text-slate-400'}`} />
                <span>{role.name}</span>
                {!role.requiresLogin && (
                  <span className="text-[9px] uppercase font-mono px-1.5 py-0.5 rounded bg-[#d4b483]/20 text-[#d4b483]">
                    Public
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Selected Role Detailed Panel */}
        <div className="max-w-4xl mx-auto">
          <GlassCard
            glowColor={selectedRole.accent}
            className="p-7 sm:p-10 transition-all duration-300"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left: Role Profile */}
              <div className="lg:col-span-6 space-y-4 text-left">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#4db2ff]/10 border border-[#4db2ff]/25 flex items-center justify-center text-[#4db2ff]">
                    <selectedRole.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#d4b483]">
                      {selectedRole.tag}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-heading font-extrabold text-white">
                      {selectedRole.name}
                    </h3>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {selectedRole.description}
                </p>

                <div className="pt-2 flex items-center gap-4 text-xs font-mono">
                  <div className="flex items-center gap-1.5 text-slate-400">
                    <Key className="w-3.5 h-3.5 text-[#4db2ff]" />
                    <span>Auth: {selectedRole.requiresLogin ? 'SAML 2.0 / Hardware WebAuthn' : 'Public GS1 URL Resolver'}</span>
                  </div>
                </div>
              </div>

              {/* Right: Concrete Capabilities */}
              <div className="lg:col-span-6 bg-black/50 rounded-xl p-5 sm:p-6 border border-white/5 space-y-3">
                <div className="flex items-center justify-between border-b border-white/5 pb-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                    Operational Permissions
                  </span>
                  <span className="text-[9px] font-mono text-[#d4b483]">VERIFIED</span>
                </div>
                <ul className="space-y-2.5">
                  {selectedRole.capabilities.map((cap, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle className="w-3.5 h-3.5 text-[#d4b483] shrink-0 mt-0.5" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}
