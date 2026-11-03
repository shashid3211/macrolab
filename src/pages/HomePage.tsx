import React from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { HeroNeuralMatrix } from '../components/illustrations/HeroNeuralMatrix';
import { ProgramGraphic } from '../components/illustrations/TechDiagrams';
import {
  ArrowRight,
  Sparkles,
  School,
  GraduationCap,
  Code2,
  Building2,
  Calendar,
  Layers,
  ChevronRight,
  ExternalLink,
  Laptop,
  Check,
} from 'lucide-react';

interface HomePageProps {
  onNavigate: (path: string) => void;
  onOpenEdverseModal: () => void;
  onOpenAdvisorModal: (topic?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenEdverseModal,
  onOpenAdvisorModal,
}) => {
  return (
    <div className="space-y-24 md:space-y-32 pb-24">
      {/* 1. Hero Section */}
      <section className="relative pt-12 md:pt-20 overflow-hidden bg-radial-hero">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Column: Editorial Headline & Actions */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-2 text-xs font-mono text-[#A8AFC2]">
                <span className="text-[#34B8D4]">MACROLAB</span>
                <span aria-hidden="true">·</span>
                <span>BELAGAVI, KARNATAKA</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#7966EF]">INDUSTRY ENABLEMENT</span>
              </div>

              <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1] text-balance">
                From classrooms to the cutting edge of AI.
              </h1>

              <p className="text-base sm:text-lg text-[#A8AFC2] leading-relaxed max-w-2xl">
                Empowering institutions and aspiring technology professionals through coding
                education, advanced AI engineering programs, workshops and industry-oriented
                solutions.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => onNavigate('/programs')}
                  className="px-6 py-3.5 text-sm font-semibold text-white bg-[#7966EF] hover:bg-[#6853e6] active:scale-[0.98] rounded-xl transition-all shadow-md shadow-[#7966EF]/25 flex items-center gap-2"
                >
                  <span>Explore Programs</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onNavigate('/institutions')}
                  className="px-6 py-3.5 text-sm font-semibold text-white bg-[#252C46] hover:bg-[#2d3554] border border-white/10 rounded-xl transition-all flex items-center gap-2"
                >
                  <span>Partner With MacroLab</span>
                  <Building2 className="w-4 h-4 text-[#34B8D4]" />
                </button>
                <button
                  onClick={() => onOpenAdvisorModal()}
                  className="px-4 py-3.5 text-xs font-mono text-[#34B8D4] hover:text-white border border-[#34B8D4]/30 hover:border-[#34B8D4] rounded-xl transition-all flex items-center gap-1.5"
                  title="Ask the AI Curriculum Advisor"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Curriculum Advisor</span>
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="pt-6 border-t border-white/10 flex flex-wrap items-center gap-6 text-xs text-[#A8AFC2]">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#7966EF]" />
                  <span>K-12 & Collegiate Pathways</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#34B8D4]" />
                  <span>Hands-on Code Cohorts</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>Custom Institutional Curricula</span>
                </div>
              </div>
            </div>

            {/* Right Column: Visually Rich Abstract Vector Neural Graphic */}
            <div className="lg:col-span-5">
              <HeroNeuralMatrix />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Capabilities Section */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="p-8 rounded-2xl bg-[#161B33] border border-white/10">
          <div className="text-xs font-mono text-[#34B8D4] mb-3">CORE CAPABILITIES</div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="space-y-2 p-4 rounded-xl bg-[#252C46]/40 border border-white/5">
              <div className="w-8 h-8 rounded-lg bg-[#7966EF]/20 text-[#7966EF] flex items-center justify-center">
                <School className="w-4 h-4" />
              </div>
              <h3 className="font-heading font-semibold text-base text-white">
                School & College Coding
              </h3>
              <p className="text-xs text-[#A8AFC2] leading-relaxed">
                Foundational computational thinking, structured data structures, and practical coding
                via our dedicated Edverse product vertical.
              </p>
            </div>

            <div className="space-y-2 p-4 rounded-xl bg-[#252C46]/40 border border-white/5">
              <div className="w-8 h-8 rounded-lg bg-[#34B8D4]/20 text-[#34B8D4] flex items-center justify-center">
                <Layers className="w-4 h-4" />
              </div>
              <h3 className="font-heading font-semibold text-base text-white">
                Advanced AI Programs
              </h3>
              <p className="text-xs text-[#A8AFC2] leading-relaxed">
                Five specialized programs: LLM Engineer, Agentic AI, AI-Cloud, AI-Cloud Data, and
                AI-DevOps engineering tracks.
              </p>
            </div>

            <div className="space-y-2 p-4 rounded-xl bg-[#252C46]/40 border border-white/5">
              <div className="w-8 h-8 rounded-lg bg-[#7966EF]/20 text-[#7966EF] flex items-center justify-center">
                <Calendar className="w-4 h-4" />
              </div>
              <h3 className="font-heading font-semibold text-base text-white">
                Workshops & Internships
              </h3>
              <p className="text-xs text-[#A8AFC2] leading-relaxed">
                Online and offline deep-dives, hands-on bootcamps in Belagavi, and industry-oriented
                semester internships.
              </p>
            </div>

            <div className="space-y-2 p-4 rounded-xl bg-[#252C46]/40 border border-white/5">
              <div className="w-8 h-8 rounded-lg bg-[#34B8D4]/20 text-[#34B8D4] flex items-center justify-center">
                <Building2 className="w-4 h-4" />
              </div>
              <h3 className="font-heading font-semibold text-base text-white">
                Institute Solutions
              </h3>
              <p className="text-xs text-[#A8AFC2] leading-relaxed">
                Turnkey lab setups, Faculty Development Programs (FDPs), and customized academic
                courseware aligned with accredited engineering syllabi.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Two Learning Pathways */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="space-y-4 text-center max-w-2xl mx-auto mb-12">
          <div className="text-xs font-mono text-[#7966EF]">STRUCTURED PATHWAYS</div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Two specialized verticals. One unified standard.
          </h2>
          <p className="text-sm text-[#A8AFC2] leading-relaxed">
            Whether institutional coding literacy for youth or cutting-edge AI engineering for
            graduates and working professionals, MacroLab provides targeted enablement.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Card 1: Edverse */}
          <div className="p-8 rounded-2xl bg-gradient-to-br from-[#161B33] to-[#1E2544] border border-[#34B8D4]/30 relative overflow-hidden flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-[#34B8D4] tracking-wider uppercase">
                  Institutional Product
                </span>
                <span className="text-[11px] font-mono text-[#A8AFC2] px-2 py-0.5 rounded bg-white/5 border border-white/10">
                  Schools & Colleges
                </span>
              </div>
              <h3 className="font-heading text-2xl font-bold text-white">
                Edverse
              </h3>
              <p className="text-sm text-[#A8AFC2] leading-relaxed">
                Institutional coding education engineered for school students and collegiate
                undergraduates. Provides practical technology learning, structured curricula, coding
                challenges, and institutional partnerships.
              </p>
              <ul className="space-y-2 text-xs text-white/80 pt-2">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#34B8D4]" />
                  <span>K-12 computational thinking & algorithmic foundations</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#34B8D4]" />
                  <span>College-level programming & modern full-stack workflows</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#34B8D4]" />
                  <span>Institutional partnerships and faculty enablement (FDP)</span>
                </li>
              </ul>
            </div>

            <div className="pt-6 border-t border-white/10 flex items-center justify-between">
              <button
                onClick={onOpenEdverseModal}
                className="px-5 py-2.5 text-xs font-semibold text-white bg-[#34B8D4]/20 hover:bg-[#34B8D4]/30 border border-[#34B8D4]/40 rounded-xl transition-all flex items-center gap-2"
              >
                <span>Explore Edverse</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <span className="text-xs font-mono text-[#A8AFC2]">edverse.macrolab.net.in</span>
            </div>
          </div>

          {/* Card 2: MacroLab Advanced Programs */}
          <div className="p-8 rounded-2xl bg-gradient-to-br from-[#161B33] to-[#252C46] border border-[#7966EF]/40 relative overflow-hidden flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-[#7966EF] tracking-wider uppercase">
                  Professional Vertical
                </span>
                <span className="text-[11px] font-mono text-[#A8AFC2] px-2 py-0.5 rounded bg-white/5 border border-white/10">
                  Engineering & AI
                </span>
              </div>
              <h3 className="font-heading text-2xl font-bold text-white">
                MacroLab Advanced Programs
              </h3>
              <p className="text-sm text-[#A8AFC2] leading-relaxed">
                Rigorous, industry-oriented technology and AI engineering programs. Built to bridge
                the gap between standard academic curricula and production-grade software
                architectures.
              </p>
              <ul className="space-y-2 text-xs text-white/80 pt-2">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#7966EF]" />
                  <span>LLM Engineer & Production RAG Systems</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#7966EF]" />
                  <span>Agentic AI Orchestration & Tool Systems</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#7966EF]" />
                  <span>AI-Cloud, AI-Cloud Data, and AI-DevOps tracks</span>
                </li>
              </ul>
            </div>

            <div className="pt-6 border-t border-white/10 flex items-center justify-between">
              <button
                onClick={() => onNavigate('/programs')}
                className="px-5 py-2.5 text-xs font-semibold text-white bg-[#7966EF] hover:bg-[#6853e6] rounded-xl transition-all shadow-md shadow-[#7966EF]/25 flex items-center gap-2"
              >
                <span>Explore Programs</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <span className="text-xs font-mono text-[#A8AFC2]">5 Advanced Tracks</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Advanced Programs Grid */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="space-y-2">
            <div className="text-xs font-mono text-[#34B8D4]">PROFESSIONAL CURRICULA</div>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Five Advanced Technology Programs
            </h2>
            <p className="text-sm text-[#A8AFC2] max-w-xl">
              Curricula designed for software developers, engineering students, and institutional
              batches. Practical, code-driven, and continuously updated.
            </p>
          </div>
          <button
            onClick={() => onNavigate('/programs')}
            className="text-xs font-medium text-[#7966EF] hover:text-[#9081f2] flex items-center gap-1 shrink-0"
          >
            <span>View detailed syllabi</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SITE_CONFIG.advancedPrograms.map((program) => (
            <div
              key={program.id}
              className="p-6 rounded-2xl bg-[#161B33] border border-white/10 hover:border-[#7966EF]/40 transition-all flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <ProgramGraphic programId={program.id} />
                <h3 className="font-heading font-bold text-lg text-white">
                  {program.title}
                </h3>
                <p className="text-xs text-[#A8AFC2] leading-relaxed line-clamp-3">
                  {program.description}
                </p>

                {/* Topics preview */}
                <div className="pt-2 border-t border-white/5 space-y-1.5">
                  <div className="text-[11px] font-mono text-[#34B8D4]">Topics Covered:</div>
                  <div className="space-y-1 text-xs text-white/70">
                    {program.topics.slice(0, 3).map((topic, i) => (
                      <div key={i} className="flex items-center gap-1.5 truncate">
                        <span className="text-[#7966EF] text-[10px]">›</span>
                        <span className="truncate">{topic}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <button
                  onClick={() => onNavigate('/programs')}
                  className="text-xs font-semibold text-[#7966EF] hover:text-[#9384f5] flex items-center gap-1"
                >
                  <span>Explore Program</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => onOpenAdvisorModal(program.title)}
                  className="text-[11px] font-mono text-[#A8AFC2] hover:text-white flex items-center gap-1"
                  title="Ask AI Advisor about this program"
                >
                  <Sparkles className="w-3 h-3 text-[#34B8D4]" />
                  <span>Advisor</span>
                </button>
              </div>
            </div>
          ))}

          {/* Callout Card: Customized Syllabi */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-[#252C46]/50 to-[#101426] border border-white/10 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <span className="text-xs font-mono text-[#34B8D4]">INSTITUTIONAL TAILORING</span>
              <h3 className="font-heading font-bold text-lg text-white">
                Customized Curriculum
              </h3>
              <p className="text-xs text-[#A8AFC2] leading-relaxed">
                Programs are fully customizable according to institutional timelines, academic
                credit structures, and cohort proficiency levels.
              </p>
            </div>
            <button
              onClick={() => onNavigate('/contact')}
              className="w-full py-2.5 px-4 text-xs font-semibold text-white bg-[#252C46] hover:bg-[#2d3554] border border-white/10 rounded-xl transition-all text-center"
            >
              Request Custom Syllabus
            </button>
          </div>
        </div>
      </section>

      {/* 5. Institutional Solutions */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="p-8 md:p-12 rounded-3xl bg-[#161B33] border border-white/10">
          <div className="max-w-2xl space-y-3 mb-10">
            <div className="text-xs font-mono text-[#7966EF]">INSTITUTIONAL EMPOWERMENT</div>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white tracking-tight">
              How MacroLab partners with educational institutions
            </h2>
            <p className="text-sm text-[#A8AFC2] leading-relaxed">
              We collaborate with schools, engineering colleges, coding academies, and technical
              training institutes to elevate technical capabilities through turnkey enablement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SITE_CONFIG.institutionalSolutions.map((sol) => (
              <div
                key={sol.id}
                className="p-5 rounded-xl bg-[#252C46]/40 border border-white/5 space-y-3 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <h4 className="font-heading font-semibold text-base text-white">
                    {sol.title}
                  </h4>
                  <p className="text-xs text-[#A8AFC2] leading-relaxed">
                    {sol.description}
                  </p>
                  <ul className="pt-2 space-y-1.5 text-xs text-white/75">
                    {sol.features.slice(0, 3).map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="text-[#34B8D4] text-[10px] mt-0.5">●</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-4 border-t border-white/5">
                  <button
                    onClick={() => onNavigate('/institutions')}
                    className="text-xs font-medium text-[#34B8D4] hover:text-white flex items-center gap-1"
                  >
                    <span>Learn more</span>
                    <ChevronRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs text-[#A8AFC2]">
              Looking to upgrade your institution&apos;s coding and AI infrastructure?
            </span>
            <button
              onClick={() => onNavigate('/institutions')}
              className="px-5 py-2.5 text-xs font-semibold text-white bg-[#7966EF] hover:bg-[#6853e6] rounded-xl transition-all shrink-0"
            >
              Explore Institutional Framework
            </button>
          </div>
        </div>
      </section>

      {/* 6. Workshops & Internships Preview */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="space-y-3 mb-10">
          <div className="text-xs font-mono text-[#34B8D4]">PRACTICAL APPLICATION</div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Workshops & Industry-Oriented Internships
          </h2>
          <p className="text-sm text-[#A8AFC2] max-w-xl">
            From intensive 2-day on-campus hackathons to semester-long project internships in
            Belagavi and online.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SITE_CONFIG.workshopsAndInternships.map((offering) => (
            <div
              key={offering.id}
              className="p-6 rounded-2xl bg-[#161B33] border border-white/10 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="text-[#7966EF] uppercase">{offering.category}</span>
                  <span className="text-[#A8AFC2]">{offering.type}</span>
                </div>
                <h4 className="font-heading font-bold text-base text-white">
                  {offering.title}
                </h4>
                <p className="text-xs text-[#A8AFC2] leading-relaxed">
                  {offering.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/5 space-y-3">
                <div className="flex flex-wrap gap-1">
                  {offering.focusAreas.slice(0, 2).map((area, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-mono text-white/70 bg-white/5 px-2 py-0.5 rounded border border-white/5"
                    >
                      {area}
                    </span>
                  ))}
                </div>
                <button
                  onClick={() => onNavigate('/workshops-internships')}
                  className="text-xs font-semibold text-[#34B8D4] hover:text-white flex items-center gap-1"
                >
                  <span>Enquire for Cohort</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Institutional Partner Sectors (from clients.json) */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="p-8 rounded-3xl bg-[#161B33] border border-white/10 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="text-xs font-mono text-[#34B8D4]">INSTITUTIONAL ECOSYSTEM</div>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Partner Sectors & Technical Engagements
              </h2>
            </div>
            <div className="text-xs font-mono text-[#A8AFC2]">Belagavi & Regional Hubs</div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SITE_CONFIG.clients.map((client) => (
              <div
                key={client.id}
                className="p-5 rounded-2xl bg-[#252C46]/40 border border-white/5 space-y-2.5 flex flex-col justify-between"
              >
                <div className="space-y-1.5">
                  <div className="text-[10px] font-mono text-[#7966EF] uppercase tracking-wider">
                    {client.tier}
                  </div>
                  <h4 className="font-heading font-semibold text-sm text-white">{client.name}</h4>
                  <p className="text-xs text-[#A8AFC2] leading-relaxed">{client.engagementType}</p>
                </div>
                <div className="pt-2 border-t border-white/5 text-[11px] font-mono text-[#34B8D4]">
                  {client.cohortSize}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Attributable Testimonials (from testimonials.json) */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="space-y-3 text-center max-w-2xl mx-auto mb-12">
          <div className="text-xs font-mono text-[#7966EF]">INSTITUTIONAL FEEDBACK</div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Trusted by educators and engineers
          </h2>
          <p className="text-sm text-[#A8AFC2]">
            Attributable feedback from professors, academic directors, and engineering candidates.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SITE_CONFIG.testimonials.map((item) => (
            <div
              key={item.id}
              className="p-8 rounded-2xl bg-[#161B33] border border-white/10 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-[#34B8D4]">{item.category}</span>
                  <span className="text-[#A8AFC2]">{item.focus}</span>
                </div>
                <p className="text-sm text-white/90 leading-relaxed italic">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                <div>
                  <div className="text-xs font-semibold text-white">{item.name}</div>
                  <div className="text-[11px] text-[#A8AFC2]">{item.role}</div>
                  <div className="text-[10px] font-mono text-[#A8AFC2]/70">{item.institution}</div>
                </div>
                <div className="text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded border border-emerald-500/20 text-right">
                  {item.metric}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 9. Frequently Asked Questions (from faqs.json) */}
      <section className="max-w-4xl mx-auto px-6">
        <div className="space-y-3 text-center mb-10">
          <div className="text-xs font-mono text-[#34B8D4]">COMMONLY ASKED QUESTIONS</div>
          <h2 className="font-heading text-3xl font-bold text-white tracking-tight">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {SITE_CONFIG.faqs.map((faq) => (
            <div
              key={faq.id}
              className="p-6 rounded-2xl bg-[#161B33] border border-white/10 space-y-2"
            >
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono text-[#7966EF] bg-[#7966EF]/10 px-2 py-0.5 rounded border border-[#7966EF]/20 uppercase">
                  {faq.category}
                </span>
                <h4 className="font-heading font-semibold text-base text-white">{faq.question}</h4>
              </div>
              <p className="text-xs sm:text-sm text-[#A8AFC2] leading-relaxed pl-2 pt-1">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 10. Our Process (4 Steps) */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="space-y-3 text-center max-w-2xl mx-auto mb-14">
          <div className="text-xs font-mono text-[#7966EF]">PROVEN METHODOLOGY</div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Our Process
          </h2>
          <p className="text-sm text-[#A8AFC2]">
            A structured, reliable four-step delivery process built for academic institutions and
            engineering cohorts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SITE_CONFIG.processSteps.map((step) => (
            <div
              key={step.step}
              className="p-6 rounded-2xl bg-[#161B33] border border-white/10 relative space-y-3 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="font-heading text-2xl font-bold text-[#7966EF]">
                  {step.step}.
                </div>
                <div className="text-[10px] font-mono text-[#34B8D4] uppercase">{step.phase}</div>
                <h3 className="font-heading font-semibold text-base text-white">
                  {step.title}
                </h3>
                <p className="text-xs text-[#A8AFC2] leading-relaxed">
                  {step.description}
                </p>
              </div>

              {step.deliverables && (
                <div className="pt-3 border-t border-white/5 space-y-1">
                  <div className="text-[10px] font-mono text-white/60">Milestone Deliverables:</div>
                  {step.deliverables.slice(0, 2).map((del, i) => (
                    <div key={i} className="text-[11px] text-[#A8AFC2] flex items-center gap-1.5 truncate">
                      <span className="text-[#34B8D4]">›</span>
                      <span className="truncate">{del}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 11. Final CTA */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="relative p-10 md:p-16 rounded-3xl bg-gradient-to-r from-[#1E2544] via-[#161B33] to-[#252C46] border border-[#7966EF]/40 overflow-hidden text-center space-y-6">
          <div className="absolute top-0 right-1/4 w-80 h-80 bg-[#7966EF]/20 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <div className="text-xs font-mono text-[#34B8D4]">CONNECT WITH MACROLAB</div>
            <h2 className="font-heading text-3xl sm:text-5xl font-bold text-white tracking-tight text-balance">
              Let&apos;s build the next generation of technology talent.
            </h2>
            <p className="text-sm sm:text-base text-[#A8AFC2] leading-relaxed">
              Partner with MacroLab for school coding, collegiate labs, advanced AI cohorts, and
              custom engineering solutions in Belagavi and beyond.
            </p>
            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={() => onNavigate('/contact')}
                className="px-8 py-4 text-sm font-semibold text-white bg-[#7966EF] hover:bg-[#6853e6] active:scale-[0.98] rounded-xl transition-all shadow-lg shadow-[#7966EF]/30 flex items-center gap-2"
              >
                <span>Start a Conversation</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={onOpenEdverseModal}
                className="px-6 py-4 text-sm font-semibold text-[#34B8D4] bg-[#252C46] hover:bg-[#2d3554] border border-[#34B8D4]/30 rounded-xl transition-all flex items-center gap-2"
              >
                <span>Explore Edverse</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
