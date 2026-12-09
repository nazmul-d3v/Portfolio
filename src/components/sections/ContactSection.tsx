import React, { useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send,
  Twitter,
} from 'lucide-react';
import { toast } from 'sonner';
import { BentoCard } from '../ui/BentoCard';
import { SectionHeading } from '../ui/SectionHeading';
import { PROFILE } from '../../data/profile';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const web3FormsKey = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;
  const isConfigured = Boolean(web3FormsKey && web3FormsKey.trim().length > 0);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      toast.success('Email copied to clipboard', {
        description: PROFILE.email,
      });
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Copy failed', { description: PROFILE.email });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error('Please fill in your name, email, and message.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      toast.error('Please enter a valid email address.');
      return;
    }

    if (!isConfigured) {
      const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
        form.subject.trim() || `Portfolio Inquiry from ${form.name.trim()}`
      )}&body=${encodeURIComponent(
        `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
      )}`;
      window.location.href = mailtoUrl;
      toast.info('Opening your email client', {
        description:
          'VITE_WEB3FORMS_KEY is not configured yet—redirected to mailto fallback.',
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: web3FormsKey,
          name: form.name.trim(),
          email: form.email.trim(),
          subject:
            form.subject.trim() || `New portfolio message from ${form.name.trim()}`,
          message: form.message.trim(),
          from_name: 'Nazmul Portfolio Contact Form',
        }),
      });

      const data = (await res.json()) as { success?: boolean; message?: string };

      if (res.ok && data.success) {
        toast.success('Message sent successfully!', {
          description: 'Thanks for reaching out—I will get back to you soon.',
        });
        setForm(INITIAL_FORM);
      } else {
        throw new Error(data.message || 'Submission failed');
      }
    } catch {
      toast.error('Could not send via form API', {
        description: `Please email me directly at ${PROFILE.email}`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-14">
      <SectionHeading
        eyebrow="Get in Touch"
        title="Let's Work Together"
        description="Open to software engineering internships, full-stack developer roles, and interesting collaborative builds."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left (Col-span 7): Validated Contact Form */}
        <BentoCard className="lg:col-span-7 p-6 sm:p-8" hoverLift={false}>
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium text-muted mb-1.5"
                >
                  Name <span className="text-rose-500">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-black/[0.1] dark:border-white/[0.1] bg-black/[0.02] dark:bg-white/[0.03] px-3.5 py-2.5 text-sm text-[#09090B] dark:text-[#FAFAFA] placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium text-muted mb-1.5"
                >
                  Email <span className="text-rose-500">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-black/[0.1] dark:border-white/[0.1] bg-black/[0.02] dark:bg-white/[0.03] px-3.5 py-2.5 text-sm text-[#09090B] dark:text-[#FAFAFA] placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-xs font-medium text-muted mb-1.5"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="Internship opportunity, project collaboration..."
                className="w-full rounded-xl border border-black/[0.1] dark:border-white/[0.1] bg-black/[0.02] dark:bg-white/[0.03] px-3.5 py-2.5 text-sm text-[#09090B] dark:text-[#FAFAFA] placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-medium text-muted mb-1.5"
              >
                Message <span className="text-rose-500">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your team, project, or timeline..."
                className="w-full resize-y rounded-xl border border-black/[0.1] dark:border-white/[0.1] bg-black/[0.02] dark:bg-white/[0.03] px-3.5 py-2.5 text-sm text-[#09090B] dark:text-[#FAFAFA] placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
              />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-indigo-500/20 transition-all"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>{isConfigured ? 'Send Message' : 'Send via Email App'}</span>
                  </>
                )}
              </button>

              {!isConfigured && (
                <span className="font-mono text-[11px] text-muted">
                  Direct mailto fallback active (add VITE_WEB3FORMS_KEY to enable API)
                </span>
              )}
            </div>
          </form>
        </BentoCard>

        {/* Right (Col-span 5): Direct Contact Bento Cards */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <BentoCard className="p-6">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                <Clock className="h-3 w-3" />
                {PROFILE.responseBadge}
              </span>
            </div>

            <div className="mt-5">
              <p className="text-xs font-mono uppercase tracking-wider text-muted">
                Direct Email
              </p>
              <div className="mt-2 flex items-center justify-between gap-2 rounded-xl border border-black/[0.08] dark:border-white/[0.08] bg-black/[0.02] dark:bg-white/[0.03] px-3.5 py-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <Mail className="h-4 w-4 shrink-0 text-indigo-500" />
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="truncate font-mono text-xs sm:text-sm font-medium text-[#09090B] dark:text-[#FAFAFA] hover:text-indigo-500 transition-colors"
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#111113] px-2.5 py-1 text-xs font-medium text-[#09090B] dark:text-[#FAFAFA] hover:border-indigo-500/40 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      <span className="text-emerald-500">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </BentoCard>

          <BentoCard className="p-6 flex-1 flex flex-col justify-between">
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-muted">
                Social Profiles
              </p>
              <div className="mt-3 space-y-2.5">
                {PROFILE.socials.map((social) => (
                  <a
                    key={social.key}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-black/[0.08] dark:border-white/[0.08] bg-black/[0.02] dark:bg-white/[0.03] px-4 py-3 hover:border-indigo-500/40 hover:bg-indigo-500/5 transition-all"
                  >
                    <div className="flex items-center gap-3">
                      {social.key === 'github' && <Github className="h-4 w-4 text-[#09090B] dark:text-[#FAFAFA]" />}
                      {social.key === 'linkedin' && <Linkedin className="h-4 w-4 text-blue-500" />}
                      {social.key === 'x' && <Twitter className="h-4 w-4 text-[#09090B] dark:text-[#FAFAFA]" />}
                      <div>
                        <div className="text-sm font-semibold text-[#09090B] dark:text-[#FAFAFA]">
                          {social.label}
                        </div>
                        <div className="font-mono text-xs text-muted">
                          {social.handle}
                        </div>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-indigo-600 dark:text-indigo-400">
                      Visit &rarr;
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </BentoCard>
        </div>
      </div>
    </section>
  );
}
