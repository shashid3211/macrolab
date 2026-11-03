import React from 'react';
import {
  Brain,
  Bot,
  Cloud,
  Database,
  GitMerge,
  Cpu,
  Layers,
  Sparkles,
  Server,
  Workflow,
} from 'lucide-react';

export const ProgramGraphic: React.FC<{ programId: string; className?: string }> = ({
  programId,
  className = '',
}) => {
  switch (programId) {
    case 'llm-engineer':
      return (
        <div className={`p-4 rounded-xl bg-[#1B213B] border border-[#7966EF]/30 relative overflow-hidden flex items-center justify-between ${className}`}>
          <div className="space-y-1 z-10">
            <div className="flex items-center gap-2 text-xs font-mono text-[#34B8D4]">
              <Brain className="w-4 h-4 text-[#7966EF]" />
              <span>RAG & Vector Pipeline</span>
            </div>
            <div className="text-[11px] text-[#A8AFC2] font-mono">
              Embedding &gt; Vector Search &gt; Prompt Synth &gt; Guardrails
            </div>
          </div>
          <div className="z-10 px-2 py-1 bg-[#7966EF]/20 border border-[#7966EF]/40 rounded text-[11px] font-mono text-white">
            LLM
          </div>
          <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-[#7966EF]/15 rounded-full blur-xl" />
        </div>
      );

    case 'agentic-ai':
      return (
        <div className={`p-4 rounded-xl bg-[#1B213B] border border-[#34B8D4]/30 relative overflow-hidden flex items-center justify-between ${className}`}>
          <div className="space-y-1 z-10">
            <div className="flex items-center gap-2 text-xs font-mono text-[#34B8D4]">
              <Bot className="w-4 h-4 text-[#34B8D4]" />
              <span>Multi-Agent Swarm</span>
            </div>
            <div className="text-[11px] text-[#A8AFC2] font-mono">
              Plan &gt; Tool Calling &gt; Memory State &gt; Human-in-Loop
            </div>
          </div>
          <div className="z-10 px-2 py-1 bg-[#34B8D4]/20 border border-[#34B8D4]/40 rounded text-[11px] font-mono text-[#34B8D4]">
            Agents
          </div>
          <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-[#34B8D4]/15 rounded-full blur-xl" />
        </div>
      );

    case 'ai-cloud-engineer':
      return (
        <div className={`p-4 rounded-xl bg-[#1B213B] border border-white/10 relative overflow-hidden flex items-center justify-between ${className}`}>
          <div className="space-y-1 z-10">
            <div className="flex items-center gap-2 text-xs font-mono text-white">
              <Cloud className="w-4 h-4 text-[#7966EF]" />
              <span>GPU Cluster & Scale</span>
            </div>
            <div className="text-[11px] text-[#A8AFC2] font-mono">
              Autoscaling &gt; Low-Latency Ingress &gt; VPC Mesh
            </div>
          </div>
          <div className="z-10 px-2 py-1 bg-white/10 border border-white/20 rounded text-[11px] font-mono text-white">
            Cloud
          </div>
          <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-white/10 rounded-full blur-xl" />
        </div>
      );

    case 'ai-cloud-data-engineer':
      return (
        <div className={`p-4 rounded-xl bg-[#1B213B] border border-[#7966EF]/30 relative overflow-hidden flex items-center justify-between ${className}`}>
          <div className="space-y-1 z-10">
            <div className="flex items-center gap-2 text-xs font-mono text-[#34B8D4]">
              <Database className="w-4 h-4 text-[#34B8D4]" />
              <span>Streaming & ETL/ELT</span>
            </div>
            <div className="text-[11px] text-[#A8AFC2] font-mono">
              Ingest &gt; Cleaning &gt; Embeddings &gt; Lakehouse Storage
            </div>
          </div>
          <div className="z-10 px-2 py-1 bg-[#7966EF]/20 border border-[#7966EF]/40 rounded text-[11px] font-mono text-white">
            Data
          </div>
          <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-[#7966EF]/15 rounded-full blur-xl" />
        </div>
      );

    case 'ai-devops-engineer':
      return (
        <div className={`p-4 rounded-xl bg-[#1B213B] border border-[#34B8D4]/30 relative overflow-hidden flex items-center justify-between ${className}`}>
          <div className="space-y-1 z-10">
            <div className="flex items-center gap-2 text-xs font-mono text-[#34B8D4]">
              <GitMerge className="w-4 h-4 text-[#7966EF]" />
              <span>GitOps & Observability</span>
            </div>
            <div className="text-[11px] text-[#A8AFC2] font-mono">
              IaC Terraform &gt; CI/CD &gt; Containers &gt; Tracing
            </div>
          </div>
          <div className="z-10 px-2 py-1 bg-[#34B8D4]/20 border border-[#34B8D4]/40 rounded text-[11px] font-mono text-[#34B8D4]">
            DevOps
          </div>
          <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-[#34B8D4]/15 rounded-full blur-xl" />
        </div>
      );

    default:
      return null;
  }
};
