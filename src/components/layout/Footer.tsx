import React from 'react';
import { SITE_CONFIG } from '../../config/siteConfig';
import { MacroLabLogo } from '../ui/MacroLabLogo';
import { MapPin, Mail, Phone, ExternalLink, ArrowRight } from 'lucide-react';

interface FooterProps {
  onNavigate: (path: string) => void;
  onOpenEdverseModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenEdverseModal }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#0C0F1D] text-[#A8AFC2]">
      {/* Top CTA Accent Line */}
      <div className="h-1 w-full bg-gradient-to-r from-transparent via-[#7966EF] to-[#34B8D4]" />

      <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12">
          {/* Brand & Overview Column */}
          <div className="lg:col-span-2 space-y-4">
            <button
              onClick={() => {
                onNavigate('/');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-left hover:opacity-90 transition-opacity"
              aria-label="MacroLab Home"
            >
              <MacroLabLogo variant="hero" iconSize="md" showTagline={true} />
            </button>

            <p className="text-sm leading-relaxed text-[#A8AFC2] max-w-sm">
              {SITE_CONFIG.supportingStatement}
            </p>

            {/* Location & Contact Information */}
            <div className="pt-2 space-y-2 text-xs font-mono text-white/70">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#7966EF] shrink-0" />
                <span>{SITE_CONFIG.location.displayAddress}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#34B8D4] shrink-0" />
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="hover:text-white transition-colors"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Desk: {SITE_CONFIG.contact.phone}</span>
              </div>
            </div>
          </div>

          {/* Column 2: Advanced Programs */}
          <div className="space-y-3">
            <h4 className="font-heading font-semibold text-xs tracking-wider uppercase text-white">
              Advanced Programs
            </h4>
            <ul className="space-y-2 text-xs">
              {SITE_CONFIG.advancedPrograms.map((program) => (
                <li key={program.id}>
                  <button
                    onClick={() => {
                      onNavigate('/programs');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="hover:text-white transition-colors text-left"
                  >
                    {program.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Institutional & Edverse */}
          <div className="space-y-3">
            <h4 className="font-heading font-semibold text-xs tracking-wider uppercase text-white">
              Institutions & Edverse
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={onOpenEdverseModal}
                  className="text-[#34B8D4] hover:text-[#34B8D4]/80 flex items-center gap-1 font-medium transition-colors"
                >
                  <span>Edverse Platform</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onNavigate('/institutions');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors text-left"
                >
                  School Coding Programs
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onNavigate('/institutions');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors text-left"
                >
                  Collegiate Engineering Labs
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onNavigate('/institutions');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors text-left"
                >
                  Faculty Enablement (FDP)
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onNavigate('/workshops-internships');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors text-left"
                >
                  Workshops & Internships
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Company & Legal */}
          <div className="space-y-3">
            <h4 className="font-heading font-semibold text-xs tracking-wider uppercase text-white">
              Company
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => {
                    onNavigate('/about');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors"
                >
                  About MacroLab
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onNavigate('/contact');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white transition-colors"
                >
                  Contact & Inquiries
                </button>
              </li>
              <li>
                <span className="text-[#A8AFC2]/60">Belagavi Tech Hub</span>
              </li>
              <li>
                <span className="text-[#A8AFC2]/60 font-mono text-[11px]">Domain: macrolab.net.in</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Disclaimers */}
        <div className="mt-14 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-white/50">
          <div>
            &copy; {currentYear} {SITE_CONFIG.companyName}. All rights reserved.
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <span>Belagavi, Karnataka, India</span>
            <span>·</span>
            <span>Outcome-Oriented Technology Training</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
