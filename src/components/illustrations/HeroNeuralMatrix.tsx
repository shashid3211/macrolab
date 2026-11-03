import React from 'react';

export const HeroNeuralMatrix: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`relative w-full aspect-[16/10] max-h-[500px] select-none rounded-2xl overflow-hidden border border-white/10 bg-[#161B33] p-4 flex items-center justify-center ${className}`}>
      {/* Background Grid & Radial Glows */}
      <div className="absolute inset-0 bg-[radial-gradient(#7966EF_1px,transparent_1px)] [background-size:24px_24px] opacity-15" />
      <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-[#7966EF]/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-[#34B8D4]/15 rounded-full blur-3xl pointer-events-none" />

      {/* Main SVG Graphic */}
      <svg
        viewBox="0 0 800 500"
        className="w-full h-full relative z-10"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="primaryGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7966EF" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#34B8D4" stopOpacity="0.8" />
          </linearGradient>
          <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7966EF" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#7966EF" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#34B8D4" stopOpacity="0.8" />
          </linearGradient>
          <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#34B8D4" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#34B8D4" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Structural Neural Graph Lines */}
        <g stroke="url(#lineGrad)" strokeWidth="1.5" strokeDasharray="4 4" className="opacity-60">
          <line x1="140" y1="120" x2="280" y2="180" />
          <line x1="140" y1="260" x2="280" y2="180" />
          <line x1="140" y1="380" x2="280" y2="320" />
          <line x1="280" y1="180" x2="420" y2="240" />
          <line x1="280" y1="320" x2="420" y2="240" />
          <line x1="420" y1="240" x2="560" y2="160" />
          <line x1="420" y1="240" x2="560" y2="340" />
          <line x1="560" y1="160" x2="700" y2="220" />
          <line x1="560" y1="340" x2="700" y2="280" />
          <line x1="280" y1="180" x2="560" y2="160" strokeOpacity="0.3" />
        </g>

        {/* Dynamic Data Flow Wave */}
        <path
          d="M 60 250 C 200 120, 320 380, 480 220 C 600 80, 680 340, 750 240"
          stroke="url(#primaryGrad)"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
          className="opacity-80"
        />

        {/* Central Core Processor Node with Official Brand Icon */}
        <g transform="translate(420, 235)">
          <circle r="46" fill="#101426" stroke="#7966EF" strokeWidth="2" />
          <circle r="54" fill="none" stroke="#34B8D4" strokeWidth="1" strokeDasharray="6 4" opacity="0.6" className="animate-spin origin-center" style={{ animationDuration: '24s' }} />
          <image
            href="/assets/aistudio/MacroLab_Logo__Icon-removebg-preview_2d2ff4b4.png"
            x="-22"
            y="-24"
            width="44"
            height="44"
            preserveAspectRatio="xMidYMid meet"
          />
        </g>

        {/* Node 1: Classroom & Edverse */}
        <g transform="translate(140, 120)">
          <circle r="22" fill="#252C46" stroke="#7966EF" strokeWidth="1.5" />
          <text textAnchor="middle" y="4" fill="#34B8D4" fontSize="10" fontFamily="JetBrains Mono">
            K-12
          </text>
          <text textAnchor="middle" y="36" fill="#A8AFC2" fontSize="11" fontFamily="Inter">
            Edverse Schools
          </text>
        </g>

        {/* Node 2: College Programming */}
        <g transform="translate(140, 260)">
          <circle r="22" fill="#252C46" stroke="#34B8D4" strokeWidth="1.5" />
          <text textAnchor="middle" y="4" fill="#FFFFFF" fontSize="10" fontFamily="JetBrains Mono">
            CODE
          </text>
          <text textAnchor="middle" y="36" fill="#A8AFC2" fontSize="11" fontFamily="Inter">
            College Labs
          </text>
        </g>

        {/* Node 3: Foundational Stacks */}
        <g transform="translate(140, 380)">
          <circle r="20" fill="#252C46" stroke="#7966EF" strokeWidth="1.5" />
          <text textAnchor="middle" y="4" fill="#A8AFC2" fontSize="10" fontFamily="JetBrains Mono">
            DATA
          </text>
          <text textAnchor="middle" y="34" fill="#A8AFC2" fontSize="11" fontFamily="Inter">
            Algorithms
          </text>
        </g>

        {/* Mid Layer Nodes */}
        <g transform="translate(280, 180)">
          <circle r="26" fill="#1B223C" stroke="#7966EF" strokeWidth="2" />
          <text textAnchor="middle" y="4" fill="#FFFFFF" fontSize="10" fontFamily="JetBrains Mono">
            LLM.rag
          </text>
        </g>

        <g transform="translate(280, 320)">
          <circle r="26" fill="#1B223C" stroke="#34B8D4" strokeWidth="2" />
          <text textAnchor="middle" y="4" fill="#FFFFFF" fontSize="10" fontFamily="JetBrains Mono">
            AGENT
          </text>
        </g>

        {/* Advanced Output Nodes */}
        <g transform="translate(560, 160)">
          <circle r="26" fill="#1B223C" stroke="#34B8D4" strokeWidth="2" />
          <text textAnchor="middle" y="4" fill="#34B8D4" fontSize="10" fontFamily="JetBrains Mono">
            CLOUD
          </text>
          <text textAnchor="middle" y="-34" fill="#A8AFC2" fontSize="11" fontFamily="Inter">
            Scale Architecture
          </text>
        </g>

        <g transform="translate(560, 340)">
          <circle r="26" fill="#1B223C" stroke="#7966EF" strokeWidth="2" />
          <text textAnchor="middle" y="4" fill="#FFFFFF" fontSize="10" fontFamily="JetBrains Mono">
            DEVOPS
          </text>
          <text textAnchor="middle" y="42" fill="#A8AFC2" fontSize="11" fontFamily="Inter">
            Production CI/CD
          </text>
        </g>

        {/* Terminal Endpoint: Industry Ready */}
        <g transform="translate(700, 250)">
          <rect x="-45" y="-22" width="90" height="44" rx="8" fill="#252C46" stroke="#7966EF" strokeWidth="1.5" />
          <text textAnchor="middle" y="3" fill="#FFFFFF" fontSize="10" fontWeight="600" fontFamily="Space Grotesk">
            INDUSTRY
          </text>
          <text textAnchor="middle" y="16" fill="#34B8D4" fontSize="9" fontFamily="JetBrains Mono">
            TALENT
          </text>
        </g>

        {/* Luminous Pulsing Dots */}
        <circle cx="280" cy="180" r="4" fill="#34B8D4" />
        <circle cx="420" cy="240" r="4" fill="#FFFFFF" />
        <circle cx="560" cy="160" r="4" fill="#7966EF" />
        <circle cx="560" cy="340" r="4" fill="#34B8D4" />
      </svg>

      {/* Floating Code Telemetry Card Preview */}
      <div className="absolute bottom-4 left-6 hidden sm:flex items-center gap-3 bg-[#101426]/90 backdrop-blur-md px-3 py-2 rounded-lg border border-white/10 text-xs font-mono text-[#A8AFC2]">
        <span className="text-[#34B8D4]">build</span>
        <span>::</span>
        <span className="text-white">classrooms_to_ai_scale</span>
        <span className="text-emerald-400 text-[10px]">active</span>
      </div>

      <div className="absolute top-4 right-6 hidden sm:flex items-center gap-2 bg-[#101426]/90 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 text-xs font-mono text-[#A8AFC2]">
        <span>Hub:</span>
        <span className="text-white font-medium">Belagavi, Karnataka</span>
      </div>
    </div>
  );
};
