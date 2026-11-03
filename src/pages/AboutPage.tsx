import React from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { MacroLabLogo } from '../components/ui/MacroLabLogo';
import {
  MapPin,
  Target,
  Compass,
  Lightbulb,
  Building,
  CheckCircle2,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

interface AboutPageProps {
  onNavigate: (path: string) => void;
  onOpenEdverseModal: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onNavigate,
  onOpenEdverseModal,
}) => {
  return (
    <div className="space-y-16 md:space-y-24 py-12 pb-24">
      {/* 1. Header with Official Brand Identity */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-6 border-b border-white/10">
          <div className="max-w-2xl space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono text-[#A8AFC2]">
              <span className="text-[#34B8D4]">BELAGAVI, KARNATAKA</span>
              <span>·</span>
              <span>ABOUT MACROLAB</span>
            </div>
            <h1 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-white">
              Building the next generation of technology talent.
            </h1>
            <p className="text-base sm:text-lg text-[#A8AFC2] leading-relaxed">
              MacroLab is a technology education and industry enablement company based in Belagavi,
              Karnataka, India. We empower academic institutions and aspiring engineers with
              practical, production-ready capabilities across coding literacy, AI systems, cloud
              infrastructure, and modern DevOps.
            </p>
          </div>

          <div className="shrink-0 flex flex-col items-center sm:items-start p-6 rounded-2xl bg-[#161B33] border border-white/10 space-y-3">
            <span className="text-[10px] font-mono text-[#34B8D4] uppercase tracking-wider">
              Official Brand Identity
            </span>
            <MacroLabLogo variant="full" />
            <span className="text-[11px] font-mono text-[#A8AFC2] text-center sm:text-left">
              Belagavi, Karnataka, India
            </span>
          </div>
        </div>
      </section>

      {/* 2. Mission, Vision & Approach */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Mission */}
          <div className="p-8 rounded-2xl bg-[#161B33] border border-white/10 space-y-4">
            <div className="w-10 h-10 rounded-xl bg-[#7966EF]/20 text-[#7966EF] flex items-center justify-center">
              <Target className="w-5 h-5" />
            </div>
            <h3 className="font-heading font-bold text-xl text-white">Our Mission</h3>
            <p className="text-xs sm:text-sm text-[#A8AFC2] leading-relaxed">
              To dismantle the barrier between theoretical classroom education and high-demand
              industry engineering. We equip learners and institutions with authentic, hands-on
              competencies that translate directly into production software.
            </p>
          </div>

          {/* Vision */}
          <div className="p-8 rounded-2xl bg-[#161B33] border border-white/10 space-y-4">
            <div className="w-10 h-10 rounded-xl bg-[#34B8D4]/20 text-[#34B8D4] flex items-center justify-center">
              <Compass className="w-5 h-5" />
            </div>
            <h3 className="font-heading font-bold text-xl text-white">Our Vision</h3>
            <p className="text-xs sm:text-sm text-[#A8AFC2] leading-relaxed">
              To establish regional innovation ecosystems starting from Belagavi, Karnataka, proving
              that world-class AI engineers and high-impact software creators can be nurtured
              anywhere through structured curricula, dedicated mentorship, and real code.
            </p>
          </div>

          {/* Approach */}
          <div className="p-8 rounded-2xl bg-[#161B33] border border-white/10 space-y-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <Lightbulb className="w-5 h-5" />
            </div>
            <h3 className="font-heading font-bold text-xl text-white">Our Approach</h3>
            <p className="text-xs sm:text-sm text-[#A8AFC2] leading-relaxed">
              We practice a strict &quot;code-first, deliverable-driven&quot; methodology. No slides-only
              lectures or abstract trivia. Every module ends in functional code, git commits, and
              measurable architectural deliverables.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Belagavi Regional Presence & Technical Hub */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="p-8 md:p-12 rounded-3xl bg-[#161B33] border border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="text-xs font-mono text-[#34B8D4]">REGIONAL FOUNDATION</div>
            <h2 className="font-heading text-3xl font-bold text-white tracking-tight">
              Rooted in Belagavi. Connected to global engineering.
            </h2>
            <p className="text-sm text-[#A8AFC2] leading-relaxed">
              Belagavi is an educational powerhouse in Karnataka with premier engineering institutes,
              vibrant universities, and ambitious students. MacroLab was founded with the conviction
              that tier-2 cities hold immense untapped engineering potential.
            </p>
            <p className="text-sm text-[#A8AFC2] leading-relaxed">
              By bringing advanced technology programs (LLM systems, Agentic AI, Cloud infrastructure)
              and foundational school programs through <strong>Edverse</strong> directly to Belagavi
              campuses, we help academic institutions accelerate their modernization without
              relying solely on metro hubs.
            </p>

            <div className="pt-2 flex items-center gap-6 text-xs font-mono text-white/80">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#7966EF]" />
                <span>Belagavi, Karnataka, India</span>
              </div>
              <div className="flex items-center gap-2">
                <Building className="w-4 h-4 text-[#34B8D4]" />
                <span>Campus Partnerships</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 p-6 rounded-2xl bg-[#252C46]/50 border border-white/10 space-y-4">
            <div className="text-xs font-mono text-[#7966EF]">OUR GUIDING PRINCIPLES</div>
            <ul className="space-y-3 text-xs text-white/90">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#34B8D4] shrink-0 mt-0.5" />
                <span>
                  <strong>Practicality over Theory:</strong> We prioritize functional systems that
                  compile, deploy, and scale.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#34B8D4] shrink-0 mt-0.5" />
                <span>
                  <strong>Institutional Empowerment:</strong> We strengthen colleges and schools from
                  within, enabling faculty alongside students.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#34B8D4] shrink-0 mt-0.5" />
                <span>
                  <strong>Ethical Transparency:</strong> We never fabricate false placement
                  guarantees, fake credentials, or fictitious team headshots.
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Client & Institutional Sectors from clients.json */}
        <div className="mt-8 p-8 rounded-3xl bg-[#161B33] border border-white/10 space-y-6">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <div className="text-xs font-mono text-[#34B8D4]">COMMUNITY & INSTITUTIONAL SECTORS</div>
              <h3 className="font-heading font-bold text-xl text-white">
                Institutional Network & Regional Footprint
              </h3>
            </div>
            <span className="text-[10px] font-mono text-[#7966EF] px-2 py-0.5 rounded bg-[#7966EF]/10">
              clients.json
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SITE_CONFIG.clients.map((c) => (
              <div key={c.id} className="p-4 rounded-xl bg-[#252C46]/40 border border-white/5 space-y-2">
                <div className="text-[10px] font-mono text-[#34B8D4]">{c.tier}</div>
                <h4 className="font-heading font-semibold text-sm text-white">{c.name}</h4>
                <p className="text-xs text-[#A8AFC2] leading-relaxed">{c.impactSummary}</p>
                <div className="text-[11px] font-mono text-white/70 pt-1 border-t border-white/5">
                  {c.region}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Contact & Partnership CTA */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="p-8 md:p-12 rounded-3xl bg-gradient-to-r from-[#1E2544] to-[#161B33] border border-[#7966EF]/40 text-center space-y-6">
          <div className="max-w-xl mx-auto space-y-3">
            <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white">
              Collaborate With MacroLab
            </h3>
            <p className="text-xs sm:text-sm text-[#A8AFC2]">
              Whether you are an academic leader in Karnataka or an engineer looking to master modern
              AI stacks, we welcome the opportunity to build together.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => onNavigate('/contact')}
              className="px-6 py-3 text-xs font-semibold text-white bg-[#7966EF] hover:bg-[#6853e6] rounded-xl transition-all shadow-md shadow-[#7966EF]/25 flex items-center gap-2"
            >
              <span>Get in Touch</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={onOpenEdverseModal}
              className="px-6 py-3 text-xs font-semibold text-[#34B8D4] bg-[#252C46] hover:bg-[#2e3757] border border-[#34B8D4]/30 rounded-xl transition-all"
            >
              Learn about Edverse
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
