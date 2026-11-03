import React, { useState } from 'react';
import { SITE_CONFIG } from '../config/siteConfig';
import { sendFormEmail } from '../services/emailService';
import {
  MapPin,
  Mail,
  Phone,
  Send,
  Loader2,
  CheckCircle,
  ExternalLink,
  Building2,
  ShieldCheck,
  RotateCcw,
  Check,
} from 'lucide-react';

interface ContactPageProps {
  initialCategory?: string;
}

export const ContactPage: React.FC<ContactPageProps> = ({ initialCategory }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    institution: '',
    email: '',
    phone: '',
    category: initialCategory || 'School/College Partnership',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successReceipt, setSuccessReceipt] = useState<{
    referenceId: string;
    timestamp: string;
    honestNotice: string;
    deliveryMethod?: string;
    emailJsStatus?: string;
  } | null>(null);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required.';
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim()) newErrors.message = 'Please provide details of your enquiry.';
    if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const result = await sendFormEmail({
        fullName: formData.fullName,
        institution: formData.institution,
        email: formData.email,
        phone: formData.phone,
        category: formData.category,
        message: formData.message,
        formSource: 'Main Contact Page',
      });

      setSuccessReceipt({
        referenceId: result.referenceId,
        timestamp: result.timestamp,
        honestNotice: result.honestNotice,
        deliveryMethod: result.deliveryMethod,
        emailJsStatus: result.emailJsStatus,
      });
    } catch (err: any) {
      setSuccessReceipt({
        referenceId: `ML-LOCAL-${Date.now()}`,
        timestamp: new Date().toISOString(),
        honestNotice:
          'Your inquiry has been staged. As an immediate backup, you may also dispatch this via your default email client.',
        deliveryMethod: 'Client Staged',
        emailJsStatus: 'Dispatch fallback triggered',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const getMailtoLink = () => {
    const subject = encodeURIComponent(`[MacroLab Enquiry] ${formData.category} - ${formData.fullName}`);
    const body = encodeURIComponent(
      `Name: ${formData.fullName}\nInstitution/Company: ${formData.institution || 'N/A'}\nEmail: ${formData.email}\nPhone: ${formData.phone || 'N/A'}\nCategory: ${formData.category}\n\nMessage:\n${formData.message}`
    );
    return `mailto:${SITE_CONFIG.contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="space-y-16 md:space-y-24 py-12 pb-24">
      {/* 1. Header */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl space-y-4">
          <div className="flex items-center gap-2 text-xs font-mono text-[#A8AFC2]">
            <span className="text-[#34B8D4]">COMMUNICATIONS DESK</span>
            <span>·</span>
            <span>BELAGAVI, KARNATAKA</span>
          </div>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight text-white">
            Start a Conversation
          </h1>
          <p className="text-base sm:text-lg text-[#A8AFC2] leading-relaxed">
            Whether you are exploring institutional coding with <strong>Edverse</strong>, enrolling a
            cohort in advanced AI engineering, or seeking a campus workshop in Karnataka, we are
            ready to collaborate.
          </p>
        </div>
      </section>

      {/* 2. Main Contact Grid */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Form (7 cols) */}
          <div className="lg:col-span-7 p-8 rounded-3xl bg-[#161B33] border border-white/10">
            {successReceipt ? (
              <div className="space-y-6 text-center py-6">
                <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle className="w-7 h-7" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-heading text-2xl font-bold text-white">
                    Enquiry Acknowledged
                  </h3>
                  <p className="text-xs sm:text-sm text-[#A8AFC2] max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-white">{formData.fullName}</strong>. Your
                    enquiry regarding <strong className="text-[#34B8D4]">{formData.category}</strong>{' '}
                    has been submitted to our Belagavi admissions and institutional coordination team.
                  </p>
                </div>

                {/* Receipt Details with EmailJS Delivery Status */}
                <div className="p-4 rounded-xl bg-[#101426] border border-white/10 text-left font-mono text-xs space-y-2 max-w-md mx-auto">
                  <div className="flex justify-between text-white/70">
                    <span>Reference ID:</span>
                    <span className="text-[#34B8D4] font-bold">{successReceipt.referenceId}</span>
                  </div>
                  <div className="flex justify-between text-white/70">
                    <span>Delivery Channel:</span>
                    <span className="text-emerald-400 font-medium">
                      {successReceipt.deliveryMethod || 'EmailJS & Server Logged'}
                    </span>
                  </div>
                  {successReceipt.emailJsStatus && (
                    <div className="flex justify-between text-white/70 text-[11px]">
                      <span>EmailJS Status:</span>
                      <span className="text-[#34B8D4] text-right truncate max-w-[200px]">
                        {successReceipt.emailJsStatus}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-white/70">
                    <span>Recipient Desk:</span>
                    <span>{SITE_CONFIG.contact.email}</span>
                  </div>
                </div>

                {/* Mailto Fallback Action (Honest Direct Email Option) */}
                <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={getMailtoLink()}
                    className="w-full sm:w-auto px-5 py-2.5 text-xs font-semibold text-white bg-[#7966EF] hover:bg-[#6853e6] rounded-xl transition-all flex items-center justify-center gap-1.5"
                  >
                    <span>Open in Email Client (Backup Copy)</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    onClick={() => {
                      setSuccessReceipt(null);
                      setFormData({
                        fullName: '',
                        institution: '',
                        email: '',
                        phone: '',
                        category: 'School/College Partnership',
                        message: '',
                      });
                    }}
                    className="w-full sm:w-auto px-4 py-2.5 text-xs font-medium text-[#A8AFC2] hover:text-white border border-white/10 rounded-xl transition-all flex items-center justify-center gap-1.5"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Submit Another Enquiry</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-1">
                  <h3 className="font-heading font-bold text-xl text-white">
                    Submit an Enquiry
                  </h3>
                  <p className="text-xs text-[#A8AFC2]">
                    All inquiries are handled directly by our technical coordinators in Belagavi.
                  </p>
                </div>

                {/* Full Name & Institution */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-[#A8AFC2]">
                      Full Name <span className="text-rose-400">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="e.g. Dr. Ramesh Patil or Priya Sharma"
                      className={`w-full px-4 py-2.5 rounded-xl bg-[#101426] border text-xs text-white placeholder-white/30 focus:outline-none transition-all ${
                        errors.fullName ? 'border-rose-500' : 'border-white/10 focus:border-[#7966EF]'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="text-[11px] text-rose-400">{errors.fullName}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-[#A8AFC2]">
                      Institution / Company
                    </label>
                    <input
                      type="text"
                      value={formData.institution}
                      onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                      placeholder="e.g. Engineering College, School, or Tech Org"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#101426] border border-white/10 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#7966EF]"
                    />
                  </div>
                </div>

                {/* Email & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-[#A8AFC2]">
                      Email Address <span className="text-rose-400">*</span>
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="contact@institution.edu.in"
                      className={`w-full px-4 py-2.5 rounded-xl bg-[#101426] border text-xs text-white placeholder-white/30 focus:outline-none transition-all ${
                        errors.email ? 'border-rose-500' : 'border-white/10 focus:border-[#7966EF]'
                      }`}
                    />
                    {errors.email && (
                      <p className="text-[11px] text-rose-400">{errors.email}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-medium text-[#A8AFC2]">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 XXXXX XXXXX"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#101426] border border-white/10 text-xs text-white placeholder-white/30 focus:outline-none focus:border-[#7966EF]"
                    />
                  </div>
                </div>

                {/* Enquiry Category */}
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-[#A8AFC2]">
                    Enquiry Category <span className="text-rose-400">*</span>
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-[#101426] border border-white/10 text-xs text-white focus:outline-none focus:border-[#7966EF]"
                  >
                    {SITE_CONFIG.enquiryCategories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-[#A8AFC2]">
                    Message / Collaboration Details <span className="text-rose-400">*</span>
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your student cohort, institution requirements, or program interest..."
                    className={`w-full px-4 py-3 rounded-xl bg-[#101426] border text-xs text-white placeholder-white/30 focus:outline-none transition-all resize-none ${
                      errors.message ? 'border-rose-500' : 'border-white/10 focus:border-[#7966EF]'
                    }`}
                  />
                  {errors.message && (
                    <p className="text-[11px] text-rose-400">{errors.message}</p>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-6 py-3.5 text-xs font-semibold text-white bg-[#7966EF] hover:bg-[#6853e6] disabled:opacity-50 rounded-xl transition-all shadow-md shadow-[#7966EF]/25 flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Submitting enquiry...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Enquiry</span>
                        <Send className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>

                  <a
                    href={getMailtoLink()}
                    className="w-full sm:w-auto px-4 py-3.5 text-xs font-medium text-[#A8AFC2] hover:text-white border border-white/10 hover:border-white/20 rounded-xl transition-all text-center flex items-center justify-center gap-1.5"
                    title="Send directly using your email software"
                  >
                    <span>Direct Mailto Fallback</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </form>
            )}
          </div>

          {/* Right Column: Office & Institutional Channels (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 rounded-3xl bg-[#161B33] border border-white/10 space-y-6">
              <div className="space-y-1">
                <span className="text-xs font-mono text-[#34B8D4]">HEADQUARTERS</span>
                <h3 className="font-heading font-bold text-xl text-white">
                  Belagavi Operations
                </h3>
                <p className="text-xs text-[#A8AFC2] leading-relaxed">
                  Located in the educational corridor of North Karnataka, serving regional and
                  pan-India institutions.
                </p>
              </div>

              <div className="space-y-4 pt-2 border-t border-white/5 text-xs font-mono text-white/80">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#7966EF] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-white font-semibold">{SITE_CONFIG.companyName}</div>
                    <div className="text-[#A8AFC2] font-sans text-xs">
                      {SITE_CONFIG.location.displayAddress}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#34B8D4] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[#A8AFC2]">General Correspondence:</div>
                    <a
                      href={`mailto:${SITE_CONFIG.contact.email}`}
                      className="text-white hover:text-[#34B8D4] transition-colors"
                    >
                      {SITE_CONFIG.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Building2 className="w-4 h-4 text-[#7966EF] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[#A8AFC2]">Institutional Desk:</div>
                    <a
                      href={`mailto:${SITE_CONFIG.contact.institutionalDeskEmail}`}
                      className="text-white hover:text-[#7966EF] transition-colors"
                    >
                      {SITE_CONFIG.contact.institutionalDeskEmail}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[#A8AFC2]">Desk Phone:</div>
                    <div className="text-white">{SITE_CONFIG.contact.phone}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Official Domain & Security Badge */}
            <div className="p-6 rounded-2xl bg-[#101426] border border-white/10 space-y-2 text-xs">
              <div className="flex items-center gap-2 text-[#34B8D4] font-mono text-[11px]">
                <ShieldCheck className="w-4 h-4" />
                <span>OFFICIAL CHANNELS ONLY</span>
              </div>
              <p className="text-[#A8AFC2] leading-relaxed">
                Official communications are conducted solely via <code className="text-white">macrolab.net.in</code>.
                We do not solicit payments through unverified personal channels.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
