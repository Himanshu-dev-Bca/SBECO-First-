import React, { useState, useEffect } from 'react';
import { QrCode, Menu, X, ArrowUpRight, ShieldCheck } from 'lucide-react';
import Button from './Button';

export default function Navbar({ onScanClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Risk Analysis', href: '#problem' },
    { label: 'Tracking Events', href: '#journey' },
    { label: 'Architecture', href: '#features' },
    { label: 'GS1 Resolver', href: '#preview' },
    { label: 'Workflows', href: '#roles' },
    { label: 'SDG 12.3', href: '#sdg' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-[#04060a]/90 backdrop-blur-md border-b border-white/10 py-3 shadow-lg'
          : 'bg-transparent py-5 border-b border-white/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-3 group focus:outline-none">
          <div className="relative w-8 h-8 rounded-lg bg-[#080c14] border border-white/15 flex items-center justify-center group-hover:border-[#4db2ff]/50 transition-colors">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 absolute top-1.5 right-1.5" />
            <ShieldCheck className="w-4 h-4 text-[#d4b483]" />
          </div>
          <div className="flex flex-col text-left">
            <span className="font-heading font-extrabold text-base sm:text-lg tracking-tight text-white flex items-center gap-1">
              Fresh<span className="text-[#4db2ff]">Trace</span>
            </span>
            <span className="text-[9px] uppercase font-mono tracking-widest text-slate-500 -mt-1 hidden sm:block">
              FSMA 204 Telemetry
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 p-1 rounded-full bg-[#080c14]/80 border border-white/10 backdrop-blur-md">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-xs font-medium text-slate-300 hover:text-white px-3.5 py-1.5 rounded-full hover:bg-white/5 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right CTA */}
        <div className="hidden sm:flex items-center gap-3">
          <Button
            variant="gold"
            size="sm"
            icon={QrCode}
            onClick={onScanClick}
          >
            Audit a Lot
          </Button>
        </div>

        {/* Mobile Hamburger Toggle */}
        <div className="flex sm:hidden items-center gap-2">
          <Button
            variant="gold"
            size="sm"
            icon={QrCode}
            onClick={onScanClick}
            className="px-3"
          >
            Audit
          </Button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-white focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#080c14]/98 backdrop-blur-xl border-b border-white/10 px-6 py-6 transition-all">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-slate-300 hover:text-white py-2 border-b border-white/5 flex items-center justify-between"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="w-4 h-4 text-[#4db2ff]" />
              </a>
            ))}
            <div className="pt-2">
              <Button
                variant="gold"
                size="md"
                className="w-full"
                icon={QrCode}
                onClick={() => {
                  setMobileMenuOpen(false);
                  onScanClick();
                }}
              >
                Audit a Lot
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
