import React from 'react';
import { SITE_CONFIG } from '../../config/siteConfig';
import { X, ExternalLink, School, GraduationCap, Code2, Users, ArrowRight } from 'lucide-react';
import { EdverseClassroomIllustration } from '../illustrations/EdverseClassroomIllustration';
import { MacroLabLogo } from '../ui/MacroLabLogo';

interface EdverseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateContact: () => void;
}

export const EdverseModal: React.FC<EdverseModalProps> = ({
  isOpen,
  onClose,
  onNavigateContact,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div
        className="relative w-full max-w-3xl rounded-2xl bg-[#161B33] border border-white/15 p-6 md:p-8 shadow-2xl overflow-y-auto max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-lg text-[#A8AFC2] hover:text-white hover:bg-white/5 transition-colors"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="space-y-2 mb-6 pr-8">
          <div className="flex items-center gap-2">
            <MacroLabLogo variant="icon" iconSize="sm" />
            <span className="text-xs font-mono text-[#34B8D4]">PRODUCT VERTICAL</span>
            <span className="text-xs text-[#A8AFC2]">·</span>
            <span className="text-xs font-mono text-[#A8AFC2]">MacroLab Institutional</span>
          </div>
          <h2 className="font-heading text-2xl md:text-3xl font-bold text-white tracking-tight">
            Edverse — Institutional Coding Education
          </h2>
          <p className="text-sm text-[#A8AFC2] leading-relaxed">
            {SITE_CONFIG.edverse.description}
          </p>
        </div>

        {/* Visual Illustration */}
        <div className="mb-6">
          <EdverseClassroomIllustration />
        </div>

        {/* Core Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          {SITE_CONFIG.edverse.keyPillars.map((pillar, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-[#252C46]/50 border border-white/5 space-y-1.5"
            >
              <h4 className="font-heading font-semibold text-sm text-white flex items-center gap-2">
                {idx === 0 && <School className="w-4 h-4 text-[#34B8D4]" />}
                {idx === 1 && <GraduationCap className="w-4 h-4 text-[#7966EF]" />}
                {idx === 2 && <Code2 className="w-4 h-4 text-[#34B8D4]" />}
                {idx === 3 && <Users className="w-4 h-4 text-[#7966EF]" />}
                <span>{pillar.title}</span>
              </h4>
              <p className="text-xs text-[#A8AFC2] leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        {/* Configured External URL Notice & Actions */}
        <div className="p-4 rounded-xl bg-[#101426] border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-0.5 text-left w-full sm:w-auto">
            <div className="text-xs font-mono text-white/90">
              Configured Product Endpoint:
            </div>
            <div className="text-xs font-mono text-[#34B8D4] truncate max-w-xs">
              {SITE_CONFIG.edverse.externalUrl}
            </div>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            <button
              onClick={() => {
                onClose();
                onNavigateContact();
              }}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#7966EF] hover:bg-[#6853e6] rounded-lg transition-all flex items-center gap-1.5 shrink-0"
            >
              <span>Partner for Edverse</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <a
              href={SITE_CONFIG.edverse.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-xs font-medium text-[#A8AFC2] hover:text-white border border-white/10 rounded-lg transition-all flex items-center gap-1.5 shrink-0"
              title="Visit external Edverse product portal"
            >
              <span>Direct Link</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
