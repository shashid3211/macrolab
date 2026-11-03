import React from 'react';

export const EdverseClassroomIllustration: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 bg-[#151A30] p-6 flex flex-col justify-between ${className}`}>
      {/* Decorative background grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#34B8D4_1px,transparent_1px)] [background-size:20px_20px] opacity-10" />
      <div className="absolute -top-10 -right-10 w-48 h-48 bg-[#34B8D4]/15 rounded-full blur-3xl pointer-events-none" />

      {/* Editor Mock Header */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
          <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
          <span className="text-xs font-mono text-white/50 ml-2">edverse-lab.py</span>
        </div>
        <div className="text-[11px] font-mono text-[#34B8D4] px-2 py-0.5 rounded bg-[#34B8D4]/10 border border-[#34B8D4]/20">
          Institutional Sandbox
        </div>
      </div>

      {/* Visual Code Canvas */}
      <div className="relative z-10 py-4 font-mono text-xs leading-relaxed space-y-1.5 text-white/80">
        <div className="text-[#7966EF]"># Edverse Institutional Programming Framework</div>
        <div>
          <span className="text-[#34B8D4]">class</span> <span className="text-white font-semibold">StudentCapability</span>:
        </div>
        <div className="pl-4 text-white/60">
          def __init__(self, cohort: <span className="text-emerald-400">"K12_or_College"</span>):
        </div>
        <div className="pl-8 text-white/60">
          self.foundations = [<span className="text-amber-300">"Logic"</span>, <span className="text-amber-300">"Data Structures"</span>, <span className="text-amber-300">"Algorithms"</span>]
        </div>
        <div className="pl-8 text-white/60">
          self.practical_deliverables = <span className="text-[#7966EF]">RealWorldProjects()</span>
        </div>
        <div className="pl-4 text-white/60">
          def empower_institution(self):
        </div>
        <div className="pl-8 text-[#34B8D4]">
          return self.practical_deliverables.ship_to_production()
        </div>
      </div>

      {/* Interactive Highlights Bar */}
      <div className="relative z-10 grid grid-cols-3 gap-2 pt-3 border-t border-white/10 text-center font-mono">
        <div className="p-2 rounded-lg bg-[#252C46]/60 border border-white/5">
          <div className="text-xs text-white font-medium">Grades 6–12</div>
          <div className="text-[10px] text-[#A8AFC2]">Logic & Web</div>
        </div>
        <div className="p-2 rounded-lg bg-[#252C46]/60 border border-white/5">
          <div className="text-xs text-[#34B8D4] font-medium">Undergraduate</div>
          <div className="text-[10px] text-[#A8AFC2]">Core Systems</div>
        </div>
        <div className="p-2 rounded-lg bg-[#252C46]/60 border border-white/5">
          <div className="text-xs text-[#7966EF] font-medium">Faculty FDP</div>
          <div className="text-[10px] text-[#A8AFC2]">Curriculum Prep</div>
        </div>
      </div>
    </div>
  );
};
