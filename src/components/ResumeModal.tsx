import { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import { DEVELOPMENT_NOTES, EDUCATION, EXPERIENCE, PROFILE, SKILLS } from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
  onDownload: () => void;
}

export function ResumeModal({ open, onClose, onDownload }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm print:static print:bg-white print:p-0"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white text-slate-900 shadow-2xl print:max-h-none print:rounded-none print:border-0 print:shadow-none dark:border-slate-800 dark:bg-[#0d1526] dark:text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-6 py-4 print:hidden dark:border-slate-800">
          <div>
            <h2 id="resume-modal-title" className="text-base font-semibold">
              Curriculum Vitae
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Ajith-Kumar-Resume.pdf
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="hidden cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 sm:inline-flex dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              Print
            </button>
            <button
              type="button"
              onClick={onDownload}
              className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-slate-800 dark:bg-sky-400 dark:text-slate-950 dark:hover:bg-sky-300"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto px-6 py-8 sm:px-10">
          <div className="border-b border-slate-200 pb-6 dark:border-slate-800">
            <h3 className="font-[family-name:var(--font-display)] text-3xl font-medium tracking-tight text-slate-950 dark:text-white">
              {PROFILE.name}
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              {PROFILE.title}
            </p>
            <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
              <a
                href={`mailto:${PROFILE.email}`}
                className="text-sky-700 hover:underline dark:text-sky-400"
              >
                {PROFILE.email}
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sky-700 hover:underline dark:text-sky-400"
              >
                linkedin.com/in/ajithkumar-s-7383451ba
              </a>
            </p>
          </div>

          <div className="mt-6 space-y-8">
            <section>
              <h4 className="text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
                Profile Summary
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {PROFILE.aboutParagraphs[0]} {PROFILE.aboutParagraphs[1]}
              </p>
            </section>

            <section>
              <h4 className="text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
                Professional Experience
              </h4>
              <div className="mt-4 space-y-5">
                {EXPERIENCE.map((item) => (
                  <div
                    key={item.id}
                    className="border-b border-slate-100 pb-4 last:border-b-0 last:pb-0 dark:border-slate-800/70"
                  >
                    <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                      <h5 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {item.role}
                      </h5>
                      <span className="font-[family-name:var(--font-mono)] text-xs text-sky-700 dark:text-sky-400">
                        {item.market}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      {item.track} · {item.scope}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      {item.summary}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h4 className="text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
                Skills &amp; Knowledge
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                {SKILLS.map((s) => s.name).join(' · ')}
              </p>
            </section>

            <section className="grid gap-6 sm:grid-cols-2">
              <div>
                <h4 className="text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
                  Education
                </h4>
                <div className="mt-2 space-y-3">
                  {EDUCATION.map((edu) => (
                    <div key={edu.degree}>
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {edu.degree}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        {edu.institution}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
                  Note
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {DEVELOPMENT_NOTES[2].description}
                </p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
