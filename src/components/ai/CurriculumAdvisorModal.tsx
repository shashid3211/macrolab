import React, { useState, useEffect, useRef } from 'react';
import { MacroLabLogo } from '../ui/MacroLabLogo';
import {
  X,
  Sparkles,
  Send,
  Loader2,
  RotateCcw,
  Bot,
  User,
  Cpu,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

interface CurriculumAdvisorModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTopic?: string;
}

export const CurriculumAdvisorModal: React.FC<CurriculumAdvisorModalProps> = ({
  isOpen,
  onClose,
  initialTopic,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [providerInfo, setProviderInfo] = useState<{
    sdk: string;
    provider: string;
    model: string;
  } | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const sampleQueries = [
    'How should our college integrate Agentic AI into the 6th semester?',
    'What practical projects prepare a software developer for the LLM Engineer track?',
    'How does Edverse scaffold coding from Grade 6 to Grade 12 in schools?',
    'What cloud architecture labs are needed for AI-Cloud Data Engineering?',
  ];

  // Initialize or update when opened
  useEffect(() => {
    if (isOpen) {
      if (initialTopic && messages.length === 0) {
        const starterQuery = `What is the recommended curriculum, prerequisites, and practical projects for the ${initialTopic} program?`;
        handleSendMessage(starterQuery);
      }
    }
  }, [isOpen, initialTopic]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  if (!isOpen) return null;

  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputText).trim();
    if (!text || isLoading) return;

    const userMessage: ChatMessage = {
      id: `usr-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInputText('');
    setIsLoading(true);
    setError(null);

    try {
      // Send conversation to OpenAI SDK endpoint with full provider support
      const res = await fetch('/api/advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: text,
          context: 'MacroLab Institutional & Engineering Curriculum Advisory',
          messages: newMessages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to generate advisory response.');
      }

      const assistantMessage: ChatMessage = {
        id: `ast-${Date.now()}`,
        role: 'assistant',
        content: data.advice,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages([...newMessages, assistantMessage]);
      setProviderInfo({
        sdk: data.sdk || 'OpenAI SDK',
        provider: data.provider || 'OpenAI-Compatible Engine',
        model: data.modelUsed || 'Configured Model',
      });
    } catch (err: any) {
      setError(err.message || 'An error occurred while contacting the AI provider.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([]);
    setError(null);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div
        className="relative w-full max-w-4xl h-[90vh] max-h-[820px] rounded-3xl bg-[#14192F] border border-[#7966EF]/40 shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 border-b border-white/10 flex items-center justify-between bg-[#101426]/80 backdrop-blur-md shrink-0">
          <div className="flex items-center gap-3">
            <MacroLabLogo variant="icon" iconSize="md" />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono text-[#34B8D4]">OPENAI SDK CHAT</span>
                <span className="text-[11px] text-[#A8AFC2]">·</span>
                <span className="text-[11px] font-mono text-emerald-400">Universal Provider Support</span>
              </div>
              <h3 className="font-heading text-lg font-bold text-white tracking-tight">
                MacroLab Technical Curriculum & Engineering Advisor
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {messages.length > 0 && (
              <button
                onClick={handleClearChat}
                className="p-2 rounded-lg text-[#A8AFC2] hover:text-white hover:bg-white/5 transition-colors text-xs flex items-center gap-1.5"
                title="Reset conversation"
              >
                <RotateCcw className="w-4 h-4" />
                <span className="hidden sm:inline">New Session</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-[#A8AFC2] hover:text-white hover:bg-white/5 transition-colors"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Provider Credential Badge */}
        <div className="px-5 py-2 bg-[#1B213B]/70 border-b border-white/5 flex items-center justify-between text-[11px] font-mono text-[#A8AFC2] shrink-0">
          <div className="flex items-center gap-2">
            <Cpu className="w-3.5 h-3.5 text-[#7966EF]" />
            <span>
              Engine:{' '}
              <strong className="text-white">
                {providerInfo ? `${providerInfo.provider} (${providerInfo.model})` : 'OpenAI SDK (.env configured)'}
              </strong>
            </span>
          </div>
          <span className="text-[#34B8D4] hidden sm:inline">
            Supports OpenAI, OpenRouter, Groq, DeepSeek, Gemini
          </span>
        </div>

        {/* Conversation Stream */}
        <div className="flex-1 p-5 overflow-y-auto space-y-4">
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-6">
              <div className="w-16 h-16 rounded-2xl bg-[#1A2038] border border-[#7966EF]/30 flex items-center justify-center p-2.5 shadow-lg shadow-[#7966EF]/10">
                <MacroLabLogo variant="icon" iconSize="lg" />
              </div>
              <div className="max-w-md space-y-2">
                <h4 className="font-heading text-lg font-bold text-white">
                  Welcome to MacroLab AI Advisor
                </h4>
                <p className="text-xs text-[#A8AFC2] leading-relaxed">
                  Ask questions regarding institutional technology adoption, academic syllabus
                  customization, student prerequisites, or engineering career transitions in Belagavi
                  and Karnataka.
                </p>
              </div>

              {/* Starter Query Chips */}
              <div className="w-full max-w-lg space-y-2 text-left">
                <div className="text-[11px] font-mono text-[#34B8D4] text-center">
                  Suggested inquiries to get started:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {sampleQueries.map((q, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSendMessage(q)}
                      className="p-3 text-left rounded-xl bg-[#1E2544]/60 hover:bg-[#1E2544] border border-white/5 hover:border-[#7966EF]/40 text-xs text-white/90 transition-all"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            messages.map((m) => (
              <div
                key={m.id}
                className={`flex gap-3 text-xs leading-relaxed ${
                  m.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {m.role === 'assistant' && (
                  <div className="w-7 h-7 rounded-lg bg-[#1A2038] flex items-center justify-center shrink-0 mt-0.5 border border-[#7966EF]/40 p-1">
                    <MacroLabLogo variant="icon" iconSize="sm" />
                  </div>
                )}

                <div
                  className={`max-w-[85%] rounded-2xl p-4 shadow-sm ${
                    m.role === 'user'
                      ? 'bg-[#7966EF] text-white rounded-br-none'
                      : 'bg-[#1A2038] text-white/95 border border-white/10 rounded-bl-none font-sans'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 text-[10px] font-mono opacity-70 mb-1.5">
                    <span>{m.role === 'user' ? 'You' : 'MacroLab Curriculum Lead'}</span>
                    <span>{m.timestamp}</span>
                  </div>
                  <div className="whitespace-pre-wrap">{m.content}</div>
                </div>

                {m.role === 'user' && (
                  <div className="w-7 h-7 rounded-lg bg-[#252C46] text-white flex items-center justify-center shrink-0 mt-0.5 border border-white/10">
                    <User className="w-4 h-4 text-[#34B8D4]" />
                  </div>
                )}
              </div>
            ))
          )}

          {isLoading && (
            <div className="flex gap-3 text-xs leading-relaxed justify-start">
              <div className="w-7 h-7 rounded-lg bg-[#7966EF]/30 text-[#34B8D4] flex items-center justify-center shrink-0 mt-0.5 border border-[#7966EF]/40">
                <Bot className="w-4 h-4" />
              </div>
              <div className="p-4 rounded-2xl bg-[#1A2038] border border-white/10 rounded-bl-none flex items-center gap-2 text-[#A8AFC2]">
                <Loader2 className="w-4 h-4 animate-spin text-[#34B8D4]" />
                <span className="font-mono text-xs">Generating response via OpenAI SDK...</span>
              </div>
            </div>
          )}

          {error && (
            <div className="p-3.5 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs">
              {error}
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="p-4 border-t border-white/10 bg-[#101426] shrink-0 space-y-2">
          <div className="relative flex items-center gap-2">
            <textarea
              rows={2}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask anything about MacroLab curricula, Edverse, or student readiness... (Press Enter to send)"
              className="flex-1 rounded-2xl bg-[#1A2038] border border-white/15 px-4 py-3 text-xs text-white placeholder-white/40 focus:outline-none focus:border-[#7966EF] transition-all resize-none pr-12"
            />
            <button
              onClick={() => handleSendMessage()}
              disabled={isLoading || !inputText.trim()}
              className="absolute right-3.5 px-3 py-2 rounded-xl bg-[#7966EF] hover:bg-[#6853e6] disabled:opacity-40 text-white text-xs font-semibold flex items-center justify-center transition-all shadow-md shadow-[#7966EF]/25"
              aria-label="Send message"
            >
              {isLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
            </button>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-[#A8AFC2]/70 px-1">
            <span>Shift + Enter for new line · MacroLab Belagavi</span>
            <span>Configured via .env credentials</span>
          </div>
        </div>
      </div>
    </div>
  );
};
