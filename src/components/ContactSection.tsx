import { FormEvent, useState } from 'react';
import { Check, Copy, Download, ExternalLink, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ContactSectionProps {
  onDownloadResume: () => void;
}

interface SubmittedInquiry {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export function ContactSection({ onDownloadResume }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<SubmittedInquiry | null>(null);
  const [copied, setCopied] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please enter your name, email address, and message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please provide a valid email address.');
      return;
    }

    setError('');
    setSubmitted({
      name: trimmedName,
      email: trimmedEmail,
      subject: subject.trim() || `Portfolio inquiry from ${trimmedName}`,
      message: trimmedMessage,
    });
  };

  const buildFormattedMessage = (inquiry: SubmittedInquiry) =>
    `Subject: ${inquiry.subject}\nFrom: ${inquiry.name} (${inquiry.email})\n\n${inquiry.message}`;

  const handleCopy = async () => {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(buildFormattedMessage(submitted));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      setEmailCopied(false);
    }
  };

  const handleReset = () => {
    setSubmitted(null);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setError('');
    setCopied(false);
  };

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
      <div className="lg:col-span-5">
        <p className="font-[family-name:var(--font-mono)] text-xs font-medium text-sky-700 dark:text-sky-400">
          06. Contact
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
          Let&apos;s connect professionally.
        </h2>
        <p className="mt-4 max-w-md text-base leading-relaxed text-slate-600 dark:text-slate-300">
          For professional enquiries around banking operations, KYC, AML, compliance, or
          quality assurance, reach out directly by email or LinkedIn.
        </p>

        <dl className="mt-8 space-y-4 border-t border-slate-200 pt-6 text-sm dark:border-slate-800">
          <div className="flex items-baseline justify-between gap-4">
            <dt className="text-slate-500 dark:text-slate-400">Email</dt>
            <dd className="flex items-center gap-2">
              <a
                href={`mailto:${PROFILE.email}`}
                className="font-medium text-sky-700 underline-offset-4 hover:underline dark:text-sky-400"
              >
                {PROFILE.email}
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-slate-200/70 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                {emailCopied ? (
                  <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-4">
            <dt className="text-slate-500 dark:text-slate-400">LinkedIn</dt>
            <dd>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-sky-700 underline-offset-4 hover:underline dark:text-sky-400"
              >
                ajithkumar-s
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-4">
            <dt className="text-slate-500 dark:text-slate-400">Scope</dt>
            <dd className="font-medium text-slate-900 dark:text-slate-100">
              {PROFILE.location}
            </dd>
          </div>
        </dl>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-800 dark:bg-sky-400 dark:text-slate-950 dark:hover:bg-sky-300"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            Email Me
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:border-sky-700 hover:text-sky-800 dark:border-slate-700 dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-300"
          >
            View LinkedIn
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={onDownloadResume}
            className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap px-2 py-2 text-sm font-medium text-slate-600 transition-colors hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Resume PDF
          </button>
        </div>
      </div>

      <div className="lg:col-span-7">
        <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-[#101929]">
          {submitted ? (
            <div className="space-y-6">
              <div>
                <p className="text-sm font-semibold text-sky-700 dark:text-sky-400">
                  Message ready to send
                </p>
                <h3 className="mt-1 text-xl font-semibold text-slate-950 dark:text-white">
                  Thank you, {submitted.name}.
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Open your email client below to send directly to{' '}
                  <span className="font-medium text-slate-900 dark:text-white">
                    {PROFILE.email}
                  </span>
                  , or copy the formatted message.
                </p>
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700 dark:border-slate-800 dark:bg-[#090f1a] dark:text-slate-300">
                <p className="font-medium text-slate-900 dark:text-slate-100">
                  {submitted.subject}
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  From: {submitted.name} ({submitted.email})
                </p>
                <p className="mt-3 whitespace-pre-wrap leading-relaxed">
                  {submitted.message}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                    submitted.subject
                  )}&body=${encodeURIComponent(
                    `${submitted.message}\n\n— ${submitted.name} (${submitted.email})`
                  )}`}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-800 dark:bg-sky-400 dark:text-slate-950 dark:hover:bg-sky-300"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Send via Email App
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      Copy Message
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="cursor-pointer whitespace-nowrap px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
                >
                  Write Another
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-sky-600 focus:outline-none dark:border-slate-700 dark:bg-[#090f1a] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-sky-400"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@organization.com"
                    className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-sky-600 focus:outline-none dark:border-slate-700 dark:bg-[#090f1a] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-sky-400"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                >
                  Subject <span className="font-normal text-slate-400">(optional)</span>
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Quality assurance, KYC/AML compliance, or role inquiry"
                  className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-sky-600 focus:outline-none dark:border-slate-700 dark:bg-[#090f1a] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-sky-400"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share context about your inquiry or team..."
                  className="mt-2 w-full resize-y rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 transition-colors focus:border-sky-600 focus:outline-none dark:border-slate-700 dark:bg-[#090f1a] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-sky-400"
                />
              </div>

              {error && (
                <p role="alert" className="text-sm font-medium text-rose-700 dark:text-rose-400">
                  {error}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-slate-900 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-slate-800 dark:bg-sky-400 dark:text-slate-950 dark:hover:bg-sky-300"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Prepare Message
                </button>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Addresses {PROFILE.email}
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
