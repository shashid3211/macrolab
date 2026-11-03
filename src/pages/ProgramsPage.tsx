import React, { useState } from 'react';
import { SITE_CONFIG, ProgramDetails } from '../config/siteConfig';
import { ProgramGraphic } from '../components/illustrations/TechDiagrams';
import {
  Brain,
  Bot,
  Cloud,
  Database,
  GitMerge,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  BookOpen,
  Layers,
  HelpCircle,
  FileCode2,
} from 'lucide-react';

interface ProgramsPageProps {
  onNavigate: (path: string, param?: string) => void;
  onOpenAdvisorModal: (topic?: string) => void;
}

export const ProgramsPage: React.FC<ProgramsPageProps> = ({
  onNavigate,
  onOpenAdvisorModal,
}) => {
  const [selectedProgramId, setSelectedProgramId] = useState<string>('llm-engineer');

  const selectedProgram =
    SITE_CONFIG.advancedPrograms.find((p) => p.id === selectedProgramId) ||
    SITE_CONFIG.advancedPrograms[0];

  const getProgramIcon = (id: string) => {
    switch (id) {
      case 'llm-engineer':
        return <Brain className="w-5 h-5 text-[#7966EF]" />;
      case 'agentic-ai':
        return <Bot className="w-5 h-5 text-[#34B8D4]" />;
      case 'ai-cloud-engineer':
        return <Cloud className="w-5 h-5 text-white" />;
      case 'ai-cloud-data-engineer':
        return <Database className="w-5 h-5 text-[#34B8D4]" />;
      case 'ai-devops-engineer':
        return <GitMerge className="w-5 h-5 text-[#7966EF]" />;
      default:
        return <Layers className="w-5 h-5 text-[#7966EF]" />;
    }
  };

  return (
    <div className="space-y-16 md:space-y-24 py-12 pb-24">
      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono text-[#A8AFC2]">
            <span className="text-[#7966EF]">MACROLAB ADVANCED PROGRAMS</span>
            <span>·</span>
            <span>PROFESSIONAL ENGINEERING</span>
          </div>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-white">
            Advanced Technology & AI Programs
          </h1>
          <p className="text-base sm:text-lg text-[#A8AFC2] leading-relaxed">
            Five specialized engineering curricula engineered for real-world software architecture,
            model operations, cloud scalability, and multi-agent workflows.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              onClick={() => onOpenAdvisorModal(selectedProgram.title)}
              className="px-4 py-2 rounded-xl bg-[#252C46] hover:bg-[#2e3757] border border-[#7966EF]/40 text-xs font-semibold text-white flex items-center gap-2 transition-all"
            >
              <Sparkles className="w-4 h-4 text-[#34B8D4]" />
              <span>Ask Curriculum Advisor (High-Thinking AI)</span>
            </button>
            <div className="text-xs text-[#A8AFC2] font-mono px-3 py-2 rounded-lg bg-white/5 border border-white/5">
              Customizable per institutional requirements
            </div>
          </div>
        </div>
      </section>

      {/* Program Selector Tabs & Deep-Dive Workspace */}
      <section className="max-w-7xl mx-auto px-6">
        {/* Tab Buttons */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 border-b border-white/10 scrollbar-none">
          {SITE_CONFIG.advancedPrograms.map((p) => {
            const isActive = p.id === selectedProgramId;
            return (
              <button
                key={p.id}
                onClick={() => setSelectedProgramId(p.id)}
                className={`flex items-center gap-2 px-4 py-3 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-all ${
                  isActive
                    ? 'bg-[#7966EF] text-white shadow-md shadow-[#7966EF]/30'
                    : 'bg-[#161B33] text-[#A8AFC2] hover:text-white hover:bg-[#252C46] border border-white/5'
                }`}
              >
                {getProgramIcon(p.id)}
                <span>{p.title}</span>
              </button>
            );
          })}
        </div>

        {/* Selected Program In-Depth Breakdown */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Details (8 cols) */}
          <div className="lg:col-span-8 p-8 rounded-3xl bg-[#161B33] border border-white/10 space-y-8">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono text-[#34B8D4]">
                <span>PROGRAM FOCUS</span>
                <span>·</span>
                <span>{selectedProgram.tagline}</span>
              </div>
              <h2 className="font-heading text-3xl font-bold text-white">
                {selectedProgram.title}
              </h2>
              <p className="text-sm sm:text-base text-[#A8AFC2] leading-relaxed">
                {selectedProgram.curriculumOverview}
              </p>
            </div>

            {/* Architecture Preview Graphic */}
            <div>
              <ProgramGraphic programId={selectedProgram.id} className="py-6" />
            </div>

            {/* Syllabus Topics */}
            <div className="space-y-4">
              <h3 className="font-heading font-semibold text-lg text-white flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#7966EF]" />
                <span>Core Curriculum Modules</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {selectedProgram.topics.map((topic, i) => (
                  <div
                    key={i}
                    className="p-3.5 rounded-xl bg-[#252C46]/50 border border-white/5 flex items-start gap-2.5"
                  >
                    <span className="text-[#7966EF] font-mono text-xs font-bold mt-0.5">
                      0{i + 1}.
                    </span>
                    <span className="text-xs text-white/90 leading-relaxed">{topic}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* In-Depth Module Architecture from JSON */}
            {selectedProgram.detailedModules && selectedProgram.detailedModules.length > 0 && (
              <div className="space-y-4">
                <h3 className="font-heading font-semibold text-base text-white flex items-center gap-2">
                  <FileCode2 className="w-4 h-4 text-[#34B8D4]" />
                  <span>Module Progression & Lab Architecture (JSON Curriculum)</span>
                </h3>
                <div className="space-y-3">
                  {selectedProgram.detailedModules.map((mod) => (
                    <div
                      key={mod.moduleNumber}
                      className="p-4 rounded-xl bg-[#101426] border border-white/10 space-y-1.5"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono text-[#34B8D4] bg-[#34B8D4]/10 px-2 py-0.5 rounded border border-[#34B8D4]/20">
                          MODULE {mod.moduleNumber}
                        </span>
                        <h4 className="font-heading font-semibold text-sm text-white">{mod.title}</h4>
                      </div>
                      <p className="text-xs text-[#A8AFC2] leading-relaxed pl-1">{mod.details}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Practical Outcomes */}
            <div className="space-y-4">
              <h3 className="font-heading font-semibold text-lg text-white flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#34B8D4]" />
                <span>Hands-on Engineering Outcomes</span>
              </h3>
              <div className="space-y-2.5">
                {selectedProgram.practicalOutcomes.map((outcome, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-xl bg-[#101426] border border-white/5 text-xs text-white/80 flex items-start gap-3"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-[#34B8D4] mt-1.5 shrink-0" />
                    <span>{outcome}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Technologies */}
            <div className="space-y-3">
              <h4 className="font-heading font-semibold text-xs text-[#A8AFC2] uppercase tracking-wider">
                Key Frameworks & Technologies
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedProgram.keyTechnologies.map((tech, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 rounded-lg bg-[#252C46] border border-white/10 text-xs font-mono text-white"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar & Institutional Cohort Enrollment (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-6 rounded-2xl bg-[#161B33] border border-white/10 space-y-5">
              <div className="space-y-1">
                <h4 className="font-heading font-bold text-base text-white">
                  Program Delivery & Setup
                </h4>
                <p className="text-xs text-[#A8AFC2]">
                  Available for institutional cohorts, college lab integrations, and private batches.
                </p>
              </div>

              <div className="space-y-3 text-xs">
                <div className="p-3 rounded-xl bg-[#252C46]/40 border border-white/5 space-y-1">
                  <div className="text-[11px] font-mono text-[#34B8D4]">Target Audience:</div>
                  <div className="text-white/80">{selectedProgram.targetAudience}</div>
                </div>

                <div className="p-3 rounded-xl bg-[#252C46]/40 border border-white/5 space-y-1">
                  <div className="text-[11px] font-mono text-[#7966EF]">Delivery Format:</div>
                  <div className="text-white/80">{selectedProgram.deliveryFormat}</div>
                </div>
              </div>

              <div className="pt-2 space-y-3">
                <button
                  onClick={() => onNavigate('/contact', selectedProgram.title)}
                  className="w-full py-3 px-4 text-xs font-semibold text-white bg-[#7966EF] hover:bg-[#6853e6] rounded-xl transition-all shadow-md shadow-[#7966EF]/25 text-center flex items-center justify-center gap-1.5"
                >
                  <span>Enquire for {selectedProgram.title}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => onOpenAdvisorModal(selectedProgram.title)}
                  className="w-full py-2.5 px-4 text-xs font-medium text-[#34B8D4] hover:text-white bg-[#252C46] hover:bg-[#2e3757] border border-[#34B8D4]/30 rounded-xl transition-all text-center flex items-center justify-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Synthesize Custom Syllabus</span>
                </button>
              </div>

              <div className="pt-3 border-t border-white/10 text-[11px] text-[#A8AFC2] leading-relaxed">
                * Note: MacroLab tailors cohort depth based on institutional requirements. We do not
                publish fabricated pricing, certifications or placement guarantees.
              </div>
            </div>

            {/* Quick All-5 Overview Cards */}
            <div className="p-6 rounded-2xl bg-[#161B33] border border-white/10 space-y-3">
              <h4 className="font-heading font-semibold text-xs text-white uppercase tracking-wider">
                All 5 Programs at a Glance
              </h4>
              <div className="space-y-2">
                {SITE_CONFIG.advancedPrograms.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setSelectedProgramId(p.id)}
                    className={`w-full text-left p-2.5 rounded-lg border text-xs transition-all flex items-center justify-between ${
                      p.id === selectedProgramId
                        ? 'border-[#7966EF] bg-[#7966EF]/10 text-white'
                        : 'border-transparent hover:border-white/10 text-[#A8AFC2] hover:text-white'
                    }`}
                  >
                    <span>{p.title}</span>
                    <span className="text-[10px] font-mono text-[#34B8D4]">View</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Honest Disclaimer Banner */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="p-6 rounded-2xl bg-[#101426] border border-white/10 text-center max-w-3xl mx-auto space-y-2">
          <div className="text-xs font-mono text-[#34B8D4]">ACADEMIC INTEGRITY NOTICE</div>
          <p className="text-xs text-[#A8AFC2] leading-relaxed">
            Every MacroLab program is designed around practical project execution, rigorous code
            reviews, and modern architecture. Detailed syllabi, schedule timelines, and institutional
            credit mappings are provided upon inquiry and tailored directly to institutional
            academic requirements.
          </p>
        </div>
      </section>
    </div>
  );
};
