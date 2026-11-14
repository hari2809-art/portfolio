import React, { useState } from 'react';
import { Mail, Linkedin, Github, MapPin, Send, CheckCircle2, AlertCircle, Copy, Check, ArrowUpRight } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { PERSONAL_INFO } from '../data/portfolioData';
import { ContactFormData } from '../types';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'fallback' | 'error'>('idle');
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Validate form
  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof ContactFormData, string>> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Please provide your full name.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Please provide your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please provide a valid email address.';
    }

    if (!formData.subject.trim()) {
      newErrors.subject = 'Please provide a subject.';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please provide your message.';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate() || isSubmitting) return;

    setIsSubmitting(true);
    setSubmitStatus('idle');

    // Check if EmailJS environment variables are set
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (serviceId && templateId && publicKey) {
      try {
        // Dynamic fetch to EmailJS API directly without extra heavy SDK
        const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            service_id: serviceId,
            template_id: templateId,
            user_id: publicKey,
            template_params: {
              from_name: formData.name,
              from_email: formData.email,
              subject: formData.subject,
              message: formData.message,
              to_email: PERSONAL_INFO.email,
            },
          }),
        });

        if (response.ok) {
          setSubmitStatus('success');
          setFormData({ name: '', email: '', subject: '', message: '' });
        } else {
          setSubmitStatus('fallback');
        }
      } catch {
        setSubmitStatus('fallback');
      } finally {
        setIsSubmitting(false);
      }
    } else {
      // Integration not configured in environment: simulated realistic send delay,
      // and present user with direct mailto link / copy email option.
      setTimeout(() => {
        setIsSubmitting(false);
        setSubmitStatus('fallback');
      }, 700);
    }
  };

  const openDirectEmail = () => {
    const mailtoUrl = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
      formData.subject || 'Portfolio Inquiry'
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;
    window.location.href = mailtoUrl;
  };

  return (
    <section id="contact" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader
          category="Get In Touch"
          title="Let's Discuss Opportunities"
          subtitle="Open to data analyst roles, technical internships, and collaborative data science discussions."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          
          {/* Left Column: Contact Channels & Socials */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Direct Email Card with One-Click Copy */}
            <div className="rounded-2xl border border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface p-6 shadow-sm hover:border-accent/40 transition-all">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2 text-xs font-mono text-accent uppercase font-semibold">
                  <Mail size={15} />
                  <span>Direct Email</span>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1 text-[11px] font-mono text-light-muted dark:text-dark-muted hover:text-accent transition-colors"
                  title="Copy email to clipboard"
                >
                  {copiedEmail ? (
                    <>
                      <Check size={12} className="text-emerald-500" />
                      <span className="text-emerald-500">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={12} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="text-base sm:text-lg font-bold text-light-text dark:text-dark-text hover:text-accent transition-colors break-all"
              >
                {PERSONAL_INFO.email}
              </a>
              <p className="text-xs text-light-muted dark:text-dark-muted mt-2">
                Typically responds within 24 hours.
              </p>
            </div>

            {/* Location Card */}
            <div className="rounded-2xl border border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface p-6 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-mono text-accent uppercase font-semibold mb-2">
                <MapPin size={15} />
                <span>Base Location</span>
              </div>
              <p className="text-base font-bold text-light-text dark:text-dark-text">
                {PERSONAL_INFO.location}
              </p>
              <p className="text-xs text-light-muted dark:text-dark-muted mt-1">
                Open to on-site, hybrid, and remote roles.
              </p>
            </div>

            {/* Social Channels */}
            <div className="rounded-2xl border border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface p-6 shadow-sm">
              <span className="block text-xs font-mono text-accent uppercase font-semibold mb-4">
                Professional Networks
              </span>
              <div className="space-y-3">
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border hover:border-accent hover:text-accent transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <Linkedin size={18} className="text-accent" />
                    <span className="text-sm font-semibold text-light-text dark:text-dark-text group-hover:text-accent transition-colors">
                      LinkedIn Profile
                    </span>
                  </div>
                  <ArrowUpRight size={15} className="text-light-muted group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>

                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-light-bg dark:bg-dark-bg border border-light-border dark:border-dark-border hover:border-accent hover:text-accent transition-all group"
                >
                  <div className="flex items-center gap-3">
                    <Github size={18} className="text-accent" />
                    <span className="text-sm font-semibold text-light-text dark:text-dark-text group-hover:text-accent transition-colors">
                      GitHub Profile
                    </span>
                  </div>
                  <ArrowUpRight size={15} className="text-light-muted group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface p-6 sm:p-8 lg:p-10 shadow-lg">
              
              <h3 className="text-xl font-bold text-light-text dark:text-dark-text tracking-tight mb-2">
                Send a Message
              </h3>
              <p className="text-xs sm:text-sm text-light-muted dark:text-dark-muted mb-6">
                Fill out the form below to initiate a conversation directly with Harinath.
              </p>

              {/* Status Alerts */}
              {submitStatus === 'success' && (
                <div className="mb-6 p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-start gap-3">
                  <CheckCircle2 size={18} className="flex-shrink-0 mt-0.5" />
                  <div className="text-xs sm:text-sm">
                    <span className="font-bold block">Message Sent Successfully!</span>
                    <span>Thank you for reaching out. Harinath will review your message and reply promptly.</span>
                  </div>
                </div>
              )}

              {submitStatus === 'fallback' && (
                <div className="mb-6 p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-700 dark:text-indigo-300 space-y-2">
                  <div className="flex items-start gap-2.5 text-xs sm:text-sm">
                    <AlertCircle size={18} className="flex-shrink-0 mt-0.5 text-accent" />
                    <div>
                      <span className="font-bold block">One More Step to Deliver</span>
                      <span>To deliver directly without an intermediate server, launch your default email app with this message pre-filled:</span>
                    </div>
                  </div>
                  <button
                    onClick={openDirectEmail}
                    className="mt-2 w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-accent text-white hover:bg-accent-hover transition-colors shadow-sm"
                  >
                    <Mail size={14} />
                    <span>Open in Email Client to Send to {PERSONAL_INFO.email}</span>
                  </button>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* Row: Name and Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-xs font-mono uppercase tracking-wider text-light-text dark:text-dark-text font-semibold mb-1.5"
                    >
                      Your Name <span className="text-accent">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Jane Doe"
                      disabled={isSubmitting}
                      className={`w-full px-4 py-3 rounded-xl bg-light-bg dark:bg-dark-bg border ${
                        errors.name
                          ? 'border-rose-500 focus:border-rose-500'
                          : 'border-light-border dark:border-dark-border focus:border-accent'
                      } text-sm text-light-text dark:text-dark-text placeholder:text-light-subtle dark:placeholder:text-dark-subtle focus:outline-none transition-colors`}
                    />
                    {errors.name && (
                      <span className="text-[11px] text-rose-500 mt-1 block font-medium">
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs font-mono uppercase tracking-wider text-light-text dark:text-dark-text font-semibold mb-1.5"
                    >
                      Email Address <span className="text-accent">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="jane@example.com"
                      disabled={isSubmitting}
                      className={`w-full px-4 py-3 rounded-xl bg-light-bg dark:bg-dark-bg border ${
                        errors.email
                          ? 'border-rose-500 focus:border-rose-500'
                          : 'border-light-border dark:border-dark-border focus:border-accent'
                      } text-sm text-light-text dark:text-dark-text placeholder:text-light-subtle dark:placeholder:text-dark-subtle focus:outline-none transition-colors`}
                    />
                    {errors.email && (
                      <span className="text-[11px] text-rose-500 mt-1 block font-medium">
                        {errors.email}
                      </span>
                    )}
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label
                    htmlFor="subject"
                    className="block text-xs font-mono uppercase tracking-wider text-light-text dark:text-dark-text font-semibold mb-1.5"
                  >
                    Subject <span className="text-accent">*</span>
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="e.g. Job Opportunity: Data Analyst"
                    disabled={isSubmitting}
                    className={`w-full px-4 py-3 rounded-xl bg-light-bg dark:bg-dark-bg border ${
                      errors.subject
                        ? 'border-rose-500 focus:border-rose-500'
                        : 'border-light-border dark:border-dark-border focus:border-accent'
                    } text-sm text-light-text dark:text-dark-text placeholder:text-light-subtle dark:placeholder:text-dark-subtle focus:outline-none transition-colors`}
                  />
                  {errors.subject && (
                    <span className="text-[11px] text-rose-500 mt-1 block font-medium">
                      {errors.subject}
                    </span>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-mono uppercase tracking-wider text-light-text dark:text-dark-text font-semibold mb-1.5"
                  >
                    Message <span className="text-accent">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe your project, team opportunity, or inquiry..."
                    disabled={isSubmitting}
                    className={`w-full px-4 py-3 rounded-xl bg-light-bg dark:bg-dark-bg border ${
                      errors.message
                        ? 'border-rose-500 focus:border-rose-500'
                        : 'border-light-border dark:border-dark-border focus:border-accent'
                    } text-sm text-light-text dark:text-dark-text placeholder:text-light-subtle dark:placeholder:text-dark-subtle focus:outline-none transition-colors resize-none`}
                  ></textarea>
                  {errors.message && (
                    <span className="text-[11px] text-rose-500 mt-1 block font-medium">
                      {errors.message}
                    </span>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-white bg-accent hover:bg-accent-hover transition-all duration-200 shadow-md shadow-accent/20 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none"
                >
                  {isSubmitting ? (
                    <>
                      <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                      <span>Processing...</span>
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      <span>Send Message</span>
                    </>
                  )}
                </button>

                <p className="text-center text-[11px] font-mono text-light-muted dark:text-dark-muted pt-2">
                  Guaranteed privacy. Messages route directly to {PERSONAL_INFO.email}
                </p>

              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
