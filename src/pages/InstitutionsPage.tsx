import React from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { EdverseClassroomIllustration } from '../components/illustrations/EdverseClassroomIllustration';
import {
  School,
  GraduationCap,
  Users,
  Code2,
  Cpu,
  ArrowRight,
  Sparkles,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  Workflow,
  BookOpen,
} from 'lucide-react';

interface InstitutionsPageProps {
  onNavigate: (path: string, param?: string) => void;
  onOpenEdverseModal: () => void;
  onOpenAdvisorModal: (topic?: string) => void;
}

export const InstitutionsPage: React.FC<InstitutionsPageProps> = ({
  onNavigate,
  onOpenEdverseModal,
  onOpenAdvisorModal,
}) => {
  return (
    <div className="space-y-16 md:space-y-24 py-12 pb-24">
      {/* 1. Header */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono text-[#A8AFC2]">
            <span className="text-[#34B8D4]">INSTITUTIONAL ENABLEMENT</span>
            <span>·</span>
            <span>SCHOOLS & HIGHER EDUCATION</span>
          </div>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-white">
            Modernize your institution&apos;s technology education.
          </h1>
          <p className="text-base sm:text-lg text-[#A8AFC2] leading-relaxed">
            MacroLab partners with school managements, college leadership, and technical academies to
            deliver structured coding literacy through <strong>Edverse</strong>, cutting-edge AI labs,
            and continuous faculty enablement.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <button
              onClick={() => onNavigate('/contact', 'School/College Partnership')}
              className="px-6 py-3.5 text-xs font-semibold text-white bg-[#7966EF] hover:bg-[#6853e6] rounded-xl transition-all shadow-md shadow-[#7966EF]/25 flex items-center gap-2"
            >
              <span>Initiate Institutional Partnership</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={onOpenEdverseModal}
              className="px-5 py-3.5 text-xs font-semibold text-[#34B8D4] bg-[#252C46] hover:bg-[#2e3757] border border-[#34B8D4]/30 rounded-xl transition-all flex items-center gap-2"
            >
              <span>Explore Edverse Platform</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => onOpenAdvisorModal('Institutional Curriculum Integration')}
              className="px-4 py-3.5 text-xs font-mono text-[#A8AFC2] hover:text-white border border-white/10 rounded-xl transition-all flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#7966EF]" />
              <span>Ask Curriculum Advisor</span>
            </button>
          </div>
        </div>
      </section>

      {/* 2. Edverse Product Showcase */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-8 md:p-12 rounded-3xl bg-[#161B33] border border-[#34B8D4]/30">
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <div className="text-xs font-mono text-[#34B8D4]">FEATURED PRODUCT</div>
              <h2 className="font-heading text-3xl font-bold text-white tracking-tight">
                Edverse — Institutional Coding Education
              </h2>
              <p className="text-sm text-[#A8AFC2] leading-relaxed">
                Edverse is MacroLab&apos;s flagship coding education product for schools and colleges.
                It provides turn-key classroom coding programs, progressive curricula from visual
                logic to industry-standard Python and JavaScript, and hands-on laboratory setups.
              </p>
            </div>

            <div className="space-y-3">
              {SITE_CONFIG.edverse.keyPillars.map((pillar, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-[#252C46]/50 border border-white/5 space-y-1"
                >
                  <div className="font-heading font-semibold text-xs text-white flex items-center gap-2">
                    <span className="text-[#34B8D4] font-mono text-[11px]">0{idx + 1}.</span>
                    <span>{pillar.title}</span>
                  </div>
                  <p className="text-xs text-[#A8AFC2] leading-relaxed pl-5">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-2 flex items-center gap-4">
              <button
                onClick={onOpenEdverseModal}
                className="px-5 py-2.5 text-xs font-semibold text-white bg-[#34B8D4] hover:bg-[#2ba1bb] rounded-xl transition-all flex items-center gap-1.5"
              >
                <span>Explore Edverse In-Depth</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <span className="text-xs font-mono text-[#A8AFC2]">Central Config: macrolab.net.in</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <EdverseClassroomIllustration />
          </div>
        </div>

        {/* Dynamic Edverse Stages from edverse.json */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* School Stages */}
          <div className="p-6 rounded-2xl bg-[#161B33] border border-white/10 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-heading font-bold text-base text-white flex items-center gap-2">
                <School className="w-4 h-4 text-[#34B8D4]" />
                <span>K-12 School Curriculum Progression</span>
              </h3>
              <span className="text-[10px] font-mono text-[#34B8D4] px-2 py-0.5 rounded bg-[#34B8D4]/10">
                edverse.json
              </span>
            </div>
            <div className="space-y-3">
              {SITE_CONFIG.edverse.schoolCurriculumStages?.map((stage, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-[#252C46]/50 border border-white/5 space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-white">{stage.name}</span>
                    <span className="font-mono text-[#34B8D4] text-[11px]">{stage.stage}</span>
                  </div>
                  <p className="text-xs text-[#A8AFC2] leading-relaxed">{stage.focus}</p>
                </div>
              ))}
            </div>
          </div>

          {/* College Stages */}
          <div className="p-6 rounded-2xl bg-[#161B33] border border-white/10 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-heading font-bold text-base text-white flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-[#7966EF]" />
                <span>Collegiate Semester Engineering Roadmap</span>
              </h3>
              <span className="text-[10px] font-mono text-[#7966EF] px-2 py-0.5 rounded bg-[#7966EF]/10">
                edverse.json
              </span>
            </div>
            <div className="space-y-3">
              {SITE_CONFIG.edverse.collegeCurriculumStages?.map((stage, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-[#252C46]/50 border border-white/5 space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-white">{stage.name}</span>
                    <span className="font-mono text-[#7966EF] text-[11px]">{stage.stage}</span>
                  </div>
                  <p className="text-xs text-[#A8AFC2] leading-relaxed">{stage.focus}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Offerings for Different Institutional Tiers */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="space-y-3 mb-10 max-w-2xl">
          <div className="text-xs font-mono text-[#7966EF]">INSTITUTIONAL TIERS</div>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Tailored for your academic institution
          </h2>
          <p className="text-sm text-[#A8AFC2]">
            Discover how MacroLab integrates seamlessly into your academic framework:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Schools */}
          <div className="p-8 rounded-2xl bg-[#161B33] border border-white/10 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#34B8D4]/20 text-[#34B8D4] flex items-center justify-center">
                <School className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-xl text-white">Schools (Grades 6–12)</h3>
                <span className="text-xs font-mono text-[#A8AFC2]">Foundational Coding Literacy</span>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-[#A8AFC2] leading-relaxed">
              We help schools establish future-ready computer labs and structured progressive curricula
              empowering students with logical thinking, algorithm design, and early programming skills.
            </p>
            <ul className="space-y-2 text-xs text-white/80 pt-2 border-t border-white/5">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#34B8D4]" />
                <span>Integrated into the weekly academic timetable</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#34B8D4]" />
                <span>Structured textbooks, worksheets, and cloud sandbox</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#34B8D4]" />
                <span>Teacher support and ongoing lesson facilitation</span>
              </li>
            </ul>
            <button
              onClick={() => onNavigate('/contact', 'School Coding Partnership')}
              className="text-xs font-semibold text-[#34B8D4] hover:text-white flex items-center gap-1 pt-2"
            >
              <span>Enquire for School Program</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Colleges & Universities */}
          <div className="p-8 rounded-2xl bg-[#161B33] border border-white/10 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#7966EF]/20 text-[#7966EF] flex items-center justify-center">
                <GraduationCap className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-xl text-white">Colleges & Universities</h3>
                <span className="text-xs font-mono text-[#A8AFC2]">Industry-Grade Engineering Tracks</span>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-[#A8AFC2] leading-relaxed">
              Upgrade undergraduate and postgraduate computer science programs with production stacks:
              LLM systems, Agentic AI, Cloud infrastructure, and DevOps pipelines.
            </p>
            <ul className="space-y-2 text-xs text-white/80 pt-2 border-t border-white/5">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#7966EF]" />
                <span>Credit-mapped or elective semester courses</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#7966EF]" />
                <span>Industry mentors conducting regular code evaluations</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#7966EF]" />
                <span>Real-world capstone project deliverables</span>
              </li>
            </ul>
            <button
              onClick={() => onNavigate('/contact', 'College Engineering Partnership')}
              className="text-xs font-semibold text-[#7966EF] hover:text-[#9081f2] flex items-center gap-1 pt-2"
            >
              <span>Enquire for College Program</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Faculty Enablement (FDP) */}
          <div className="p-8 rounded-2xl bg-[#161B33] border border-white/10 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-xl text-white">Faculty Development Programs (FDP)</h3>
                <span className="text-xs font-mono text-[#A8AFC2]">Empowering Academic Educators</span>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-[#A8AFC2] leading-relaxed">
              Equip your professors and teaching staff with practical mastery over emergent technology
              frameworks, cloud sandboxes, and modern pedagogical code-review methodologies.
            </p>
            <ul className="space-y-2 text-xs text-white/80 pt-2 border-t border-white/5">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Hands-on coding bootcamps for CS / IT faculty</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Curriculum guides and lab manual provisioning</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Continuous mentor support throughout the academic year</span>
              </li>
            </ul>
            <button
              onClick={() => onNavigate('/contact', 'Faculty Enablement FDP')}
              className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 flex items-center gap-1 pt-2"
            >
              <span>Enquire for Faculty Enablement</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Customized Tech Solutions & Labs */}
          <div className="p-8 rounded-2xl bg-[#161B33] border border-white/10 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#7966EF]/20 text-[#7966EF] flex items-center justify-center">
                <Cpu className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-xl text-white">Customized Tech Solutions & Labs</h3>
                <span className="text-xs font-mono text-[#A8AFC2]">Infrastructure & Lab Setup</span>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-[#A8AFC2] leading-relaxed">
              From configuring dedicated AI development sandboxes to architecting automated testing
              harnesses for student evaluations, MacroLab engineers custom solutions for campuses.
            </p>
            <ul className="space-y-2 text-xs text-white/80 pt-2 border-t border-white/5">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#7966EF]" />
                <span>Cloud sandbox setup with cost management guardrails</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#7966EF]" />
                <span>Automated student submission test suites</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#7966EF]" />
                <span>On-campus technical workshops in Belagavi & Karnataka</span>
              </li>
            </ul>
            <button
              onClick={() => onNavigate('/contact', 'Technical Solutions')}
              className="text-xs font-semibold text-[#7966EF] hover:text-[#9081f2] flex items-center gap-1 pt-2"
            >
              <span>Enquire for Custom Solutions</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 4. Institutional Conversion CTA */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="p-10 rounded-3xl bg-gradient-to-r from-[#1E2544] to-[#161B33] border border-[#7966EF]/40 text-center space-y-6">
          <div className="max-w-xl mx-auto space-y-3">
            <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white">
              Schedule an Institutional Consultation
            </h3>
            <p className="text-xs sm:text-sm text-[#A8AFC2]">
              Our technical education consultants will visit your campus or schedule an online session
              to discuss your curriculum objectives, batch sizes, and timelines.
            </p>
          </div>
          <button
            onClick={() => onNavigate('/contact', 'Institutional Partnership')}
            className="px-8 py-3.5 text-xs font-semibold text-white bg-[#7966EF] hover:bg-[#6853e6] rounded-xl transition-all shadow-md shadow-[#7966EF]/30"
          >
            Start Institutional Conversation
          </button>
        </div>
      </section>
    </div>
  );
};
