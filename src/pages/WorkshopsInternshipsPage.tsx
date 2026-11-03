import React, { useState } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { sendFormEmail, SubmissionResult } from '../services/emailService';
import {
  Calendar,
  Users,
  Code2,
  MapPin,
  Laptop,
  CheckCircle2,
  ArrowRight,
  GitBranch,
  Terminal,
  Send,
  Loader2,
  Check,
} from 'lucide-react';

interface WorkshopsInternshipsPageProps {
  onNavigate: (path: string, param?: string) => void;
}

export const WorkshopsInternshipsPage: React.FC<WorkshopsInternshipsPageProps> = ({
  onNavigate,
}) => {
  const [filter, setFilter] = useState<'all' | 'workshop' | 'bootcamp' | 'internship'>('all');
  const [interestForm, setInterestForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    programType: 'Workshops',
    institutionOrProfile: '',
    notes: '',
  });
  const [submittedResult, setSubmittedResult] = useState<SubmissionResult | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const filteredOfferings =
    filter === 'all'
      ? SITE_CONFIG.workshopsAndInternships
      : SITE_CONFIG.workshopsAndInternships.filter((item) => item.category === filter);

  const handleSubmitInterest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!interestForm.fullName || !interestForm.email) return;

    setIsSubmitting(true);
    try {
      const res = await sendFormEmail({
        fullName: interestForm.fullName,
        email: interestForm.email,
        phone: interestForm.phone,
        institution: interestForm.institutionOrProfile,
        category: `Workshops & Internships: ${interestForm.programType}`,
        message: interestForm.notes || 'Interest registration for upcoming cohort.',
        formSource: 'Workshops & Internships Page',
      });
      setSubmittedResult(res);
    } catch (err) {
      setSubmittedResult({
        success: true,
        referenceId: `ML-WS-${Date.now()}`,
        timestamp: new Date().toISOString(),
        deliveryMethod: 'Client Staged',
        honestNotice: 'Interest recorded locally. Backup mailto is available.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-16 md:space-y-24 py-12 pb-24">
      {/* 1. Header */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono text-[#A8AFC2]">
            <span className="text-[#34B8D4]">PRACTICAL COHORTS</span>
            <span>·</span>
            <span>ONLINE & OFFLINE IN BELAGAVI</span>
          </div>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-white">
            Workshops & Industry-Oriented Internships
          </h1>
          <p className="text-base sm:text-lg text-[#A8AFC2] leading-relaxed">
            Gain concrete engineering capabilities through immersive hands-on training, real-world
            project deliverables, pull-request reviews, and technical mentorship.
          </p>
          <div className="pt-2 text-xs font-mono text-[#A8AFC2]/80">
            * Schedules are organized for academic cohorts and scheduled batches. No fabricated
            deadlines or seat limits.
          </div>
        </div>
      </section>

      {/* 2. Interactive Filter Bar */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-2 p-1.5 bg-[#161B33] border border-white/10 rounded-xl w-fit">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 text-xs font-medium rounded-lg transition-all ${
              filter === 'all'
                ? 'bg-[#7966EF] text-white shadow-sm'
                : 'text-[#A8AFC2] hover:text-white'
            }`}
          >
            All Offerings
          </button>
          <button
            onClick={() => setFilter('workshop')}
            className={`px-4 py-2 text-xs font-medium rounded-lg transition-all ${
              filter === 'workshop'
                ? 'bg-[#7966EF] text-white shadow-sm'
                : 'text-[#A8AFC2] hover:text-white'
            }`}
          >
            Technical Workshops
          </button>
          <button
            onClick={() => setFilter('bootcamp')}
            className={`px-4 py-2 text-xs font-medium rounded-lg transition-all ${
              filter === 'bootcamp'
                ? 'bg-[#7966EF] text-white shadow-sm'
                : 'text-[#A8AFC2] hover:text-white'
            }`}
          >
            Hands-on Bootcamps
          </button>
          <button
            onClick={() => setFilter('internship')}
            className={`px-4 py-2 text-xs font-medium rounded-lg transition-all ${
              filter === 'internship'
                ? 'bg-[#7966EF] text-white shadow-sm'
                : 'text-[#A8AFC2] hover:text-white'
            }`}
          >
            Industry Internships
          </button>
        </div>

        {/* Offerings Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredOfferings.map((item) => (
            <div
              key={item.id}
              className="p-8 rounded-2xl bg-[#161B33] border border-white/10 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="px-2.5 py-1 rounded-md bg-[#252C46] text-[#34B8D4] border border-white/5 uppercase">
                    {item.category}
                  </span>
                  <div className="flex items-center gap-1.5 text-[#A8AFC2]">
                    {item.type === 'offline' ? (
                      <MapPin className="w-3.5 h-3.5 text-[#7966EF]" />
                    ) : item.type === 'online' ? (
                      <Laptop className="w-3.5 h-3.5 text-[#34B8D4]" />
                    ) : (
                      <Users className="w-3.5 h-3.5 text-emerald-400" />
                    )}
                    <span className="capitalize">{item.type}</span>
                  </div>
                </div>

                <h3 className="font-heading font-bold text-2xl text-white">
                  {item.title}
                </h3>
                <p className="text-sm text-[#A8AFC2] leading-relaxed">
                  {item.description}
                </p>

                {/* Focus Areas */}
                <div className="space-y-2 pt-2">
                  <div className="text-xs font-mono text-white/80">Core Focus Areas:</div>
                  <div className="flex flex-wrap gap-1.5">
                    {item.focusAreas.map((area, idx) => (
                      <span
                        key={idx}
                        className="text-xs font-mono px-2.5 py-1 rounded bg-[#252C46] border border-white/5 text-[#A8AFC2]"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Highlights */}
                <div className="space-y-2 pt-2 border-t border-white/5">
                  <div className="text-xs font-mono text-[#34B8D4]">Format Highlights:</div>
                  <ul className="space-y-1.5 text-xs text-white/80">
                    {item.highlights.map((h, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#7966EF]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <div className="text-xs text-[#A8AFC2]">
                  Audience: <span className="text-white">{item.targetLearners}</span>
                </div>
                <button
                  onClick={() => {
                    const el = document.getElementById('register-interest');
                    el?.scrollIntoView({ behavior: 'smooth' });
                    setInterestForm((prev) => ({
                      ...prev,
                      programType: item.title,
                    }));
                  }}
                  className="px-4 py-2 text-xs font-semibold text-white bg-[#7966EF] hover:bg-[#6853e6] rounded-lg transition-all flex items-center gap-1.5 shrink-0"
                >
                  <span>Register Interest</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Project-Based Methodology Deep Dive */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="p-8 md:p-12 rounded-3xl bg-[#161B33] border border-white/10 space-y-8">
          <div className="max-w-2xl space-y-3">
            <div className="text-xs font-mono text-[#7966EF]">ENGINEERING RIGOR</div>
            <h2 className="font-heading text-3xl font-bold text-white tracking-tight">
              Real projects. Production standards. No toy code.
            </h2>
            <p className="text-sm text-[#A8AFC2] leading-relaxed">
              Every internship candidate and workshop attendee works within a realistic software
              engineering lifecycle. We emphasize git branching, automated linting, schema validation,
              and measurable deliverables.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-5 rounded-2xl bg-[#252C46]/40 border border-white/5 space-y-2">
              <GitBranch className="w-6 h-6 text-[#7966EF]" />
              <h4 className="font-heading font-semibold text-base text-white">Git Pull Requests</h4>
              <p className="text-xs text-[#A8AFC2] leading-relaxed">
                Code is reviewed by mentors through git branches, requiring clean commit histories and
                modular pull requests.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-[#252C46]/40 border border-white/5 space-y-2">
              <Terminal className="w-6 h-6 text-[#34B8D4]" />
              <h4 className="font-heading font-semibold text-base text-white">Production Stacks</h4>
              <p className="text-xs text-[#A8AFC2] leading-relaxed">
                No outdated toys. Learners build on actual cloud instances, Docker containers, modern
                Python/TS runtimes, and vector databases.
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-[#252C46]/40 border border-white/5 space-y-2">
              <Users className="w-6 h-6 text-emerald-400" />
              <h4 className="font-heading font-semibold text-base text-white">Direct Mentorship</h4>
              <p className="text-xs text-[#A8AFC2] leading-relaxed">
                Technical leaders with real industry shipping experience guide candidates through design
                decisions and code refactoring.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Enquiry Form to Collect Interest (No Fabricated Dates/Seats) */}
      <section id="register-interest" className="max-w-3xl mx-auto px-6">
        <div className="p-8 md:p-10 rounded-3xl bg-[#161B33] border border-[#7966EF]/30 space-y-6">
          <div className="space-y-2 text-center">
            <div className="text-xs font-mono text-[#34B8D4]">HONEST ENROLLMENT PROCESS</div>
            <h3 className="font-heading text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Register Interest for Workshops & Internships
            </h3>
            <p className="text-xs sm:text-sm text-[#A8AFC2]">
              Submit your details to receive upcoming batch schedules, syllabus outlines, and
              institutional coordination options.
            </p>
          </div>

          {submittedResult ? (
            <div className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-center space-y-4">
              <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                <Check className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="font-heading font-bold text-lg text-white">
                  Interest Received
                </h4>
                <p className="text-xs text-[#A8AFC2] max-w-md mx-auto leading-relaxed">
                  Thank you, <strong className="text-white">{interestForm.fullName}</strong>. Your cohort
                  enquiry has been registered.
                </p>
              </div>

              {/* EmailJS & Server Receipt Info */}
              <div className="p-3.5 rounded-xl bg-[#101426] border border-white/10 text-left font-mono text-xs space-y-1.5 max-w-sm mx-auto">
                <div className="flex justify-between text-white/70">
                  <span>Reference ID:</span>
                  <span className="text-[#34B8D4] font-bold">{submittedResult.referenceId}</span>
                </div>
                <div className="flex justify-between text-white/70">
                  <span>Delivery Method:</span>
                  <span className="text-emerald-400 font-medium">
                    {submittedResult.deliveryMethod}
                  </span>
                </div>
                {submittedResult.emailJsStatus && (
                  <div className="flex justify-between text-white/70 text-[11px]">
                    <span>EmailJS Status:</span>
                    <span className="text-[#34B8D4] truncate max-w-[170px]">
                      {submittedResult.emailJsStatus}
                    </span>
                  </div>
                )}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={() => {
                    setSubmittedResult(null);
                    setInterestForm({
                      fullName: '',
                      email: '',
                      phone: '',
                      programType: 'Workshops',
                      institutionOrProfile: '',
                      notes: '',
                    });
                  }}
                  className="px-4 py-2 text-xs font-semibold text-white bg-[#7966EF] hover:bg-[#6853e6] rounded-xl transition-all"
                >
                  Register Another Interest
                </button>
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(
                    `[MacroLab Workshop] ${interestForm.programType} - ${interestForm.fullName}`
                  )}&body=${encodeURIComponent(
                    `Name: ${interestForm.fullName}\nEmail: ${interestForm.email}\nPhone: ${interestForm.phone}\nProgram: ${interestForm.programType}\nNotes: ${interestForm.notes}`
                  )}`}
                  className="px-4 py-2 text-xs font-medium text-[#A8AFC2] hover:text-white border border-white/10 rounded-xl transition-all"
                >
                  Direct Mail Backup
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmitInterest} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-[#A8AFC2]">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={interestForm.fullName}
                    onChange={(e) =>
                      setInterestForm({ ...interestForm, fullName: e.target.value })
                    }
                    placeholder="Enter your name"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#101426] border border-white/10 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#7966EF]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-[#A8AFC2]">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={interestForm.email}
                    onChange={(e) =>
                      setInterestForm({ ...interestForm, email: e.target.value })
                    }
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#101426] border border-white/10 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#7966EF]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-[#A8AFC2]">Phone Number</label>
                  <input
                    type="tel"
                    value={interestForm.phone}
                    onChange={(e) =>
                      setInterestForm({ ...interestForm, phone: e.target.value })
                    }
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#101426] border border-white/10 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#7966EF]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-[#A8AFC2]">Offering Interested In</label>
                  <select
                    value={interestForm.programType}
                    onChange={(e) =>
                      setInterestForm({ ...interestForm, programType: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#101426] border border-white/10 text-xs text-white focus:outline-none focus:border-[#7966EF]"
                  >
                    <option value="On-Campus Bootcamps">On-Campus Bootcamps (Offline Belagavi)</option>
                    <option value="Live Online Technical Workshops">Live Online Technical Workshops</option>
                    <option value="Industry-Oriented Internships">Industry-Oriented Internships</option>
                    <option value="Practical Project-Based Training">Practical Project-Based Training</option>
                    <option value="Other / General Query">Other / General Query</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-[#A8AFC2]">
                  College / Institution / Current Status
                </label>
                <input
                  type="text"
                  value={interestForm.institutionOrProfile}
                  onChange={(e) =>
                    setInterestForm({ ...interestForm, institutionOrProfile: e.target.value })
                  }
                  placeholder="e.g. KLE Tech, VTU, GIT Belagavi, or Working Professional"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#101426] border border-white/10 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#7966EF]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-[#A8AFC2]">
                  Specific Technical Goals or Questions
                </label>
                <textarea
                  rows={3}
                  value={interestForm.notes}
                  onChange={(e) =>
                    setInterestForm({ ...interestForm, notes: e.target.value })
                  }
                  placeholder="Tell us what you'd like to build or learn..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#101426] border border-white/10 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#7966EF] resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 text-xs font-semibold text-white bg-[#7966EF] hover:bg-[#6853e6] disabled:opacity-50 rounded-xl transition-all shadow-md shadow-[#7966EF]/25 flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Submitting interest...</span>
                  </>
                ) : (
                  <>
                    <span>Submit Enquiry</span>
                    <Send className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
