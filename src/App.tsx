import { useEffect, useState } from 'react';
import { ArrowDownRight, Download, Lock, Mail, Moon, Sun } from 'lucide-react';
import { ContactSection } from './components/ContactSection';
import { EditorialImage } from './components/EditorialImage';
import { Navbar } from './components/Navbar';
import { ResumeModal } from './components/ResumeModal';
import {
  DEVELOPMENT_NOTES,
  EDUCATION,
  EXPERIENCE,
  FOCUS_PILLARS,
  HERO_IMAGE,
  PROFILE,
  SKILL_CATEGORIES,
  SKILLS,
  SkillCategory,
  WORKSPACE_IMAGE,
} from './data/portfolioData';
import { useScrollReveal } from './hooks/useScrollReveal';
import { downloadResumePdf } from './utils/resumePdf';

type ThemeMode = 'dark' | 'light';

const MARKET_FILTERS = [
  'All',
  'US Wholesale Banking',
  'UK Retail Banking',
  'US Investment & Retirement',
];

function RevealSection({
  id,
  children,
  className = '',
}: {
  id: string;
  children: React.ReactNode;
  className?: string;
}) {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();
  return (
    <section
      id={id}
      ref={ref}
      className={`reveal-section border-t border-slate-200 py-20 lg:py-24 dark:border-slate-800/80 ${
        isVisible ? 'is-visible' : ''
      } ${className}`}
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">{children}</div>
    </section>
  );
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return 'dark';
    return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
  });
  const [resumeOpen, setResumeOpen] = useState(false);
  const [skillFilter, setSkillFilter] = useState<SkillCategory>('all');
  const [marketFilter, setMarketFilter] = useState('All');
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('theme', theme);
    } catch {
      // ignore storage access issues
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleDownloadResume = () => {
    downloadResumePdf();
    setToast('Downloaded Ajith-Kumar-Resume.pdf');
    window.setTimeout(() => setToast(null), 3200);
  };

  const filteredExperience =
    marketFilter === 'All'
      ? EXPERIENCE
      : EXPERIENCE.filter((item) => item.market === marketFilter);

  const filteredSkills =
    skillFilter === 'all'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === skillFilter);

  return (
    <div
      id="top"
      className="min-h-screen bg-[#f6f8fb] text-[#0b1526] transition-colors duration-200 dark:bg-[#090f1a] dark:text-[#e6edf7]"
    >
      <Navbar onOpenResume={() => setResumeOpen(true)} />

      <main>
        {/* Hero Split */}
        <section className="py-12 lg:py-20">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
              <div className="flex flex-col justify-center lg:col-span-7">
                <p className="text-sm font-medium text-sky-700 dark:text-sky-400">
                  {PROFILE.title}
                </p>
                <h1 className="mt-4 max-w-2xl font-[family-name:var(--font-display)] text-[clamp(2.4rem,4.5vw,4.15rem)] font-medium leading-[1.08] tracking-tight text-slate-950 dark:text-white">
                  {PROFILE.headline}
                </h1>
                <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
                  {PROFILE.lead}
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <a
                    href="#experience"
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-slate-900 px-6 py-3 text-sm font-medium text-white transition-colors duration-200 hover:bg-slate-800 dark:bg-sky-400 dark:text-slate-950 dark:hover:bg-sky-300"
                  >
                    Explore Experience
                    <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={handleDownloadResume}
                    className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 px-6 py-3 text-sm font-medium text-slate-800 transition-colors duration-200 hover:border-sky-700 hover:text-sky-800 dark:border-slate-700 dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-300"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Download Resume
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-200 lg:aspect-auto lg:h-full lg:min-h-[380px] dark:border-slate-800 dark:bg-slate-900">
                  <EditorialImage
                    src={HERO_IMAGE}
                    alt="Modern glass and granite financial district facade at twilight"
                    fallbackLabel="Banking Operations & Compliance"
                    className="h-full w-full"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-transparent"
                  />
                  <p className="absolute bottom-4 left-5 right-5 text-xs font-medium tracking-wide text-slate-100">
                    US &amp; UK Banking Operations · Corporate KYC &amp; AML
                  </p>
                </div>
              </div>
            </div>

            {/* Full-width Context Strip + Persistent Theme Switch */}
            <div className="mt-12 grid gap-6 border-t border-slate-200 pt-8 sm:grid-cols-2 lg:grid-cols-5 lg:items-center dark:border-slate-800/80">
              {PROFILE.highlights.map((item) => (
                <div key={item.label}>
                  <p className="font-[family-name:var(--font-mono)] text-sm font-medium tabular-nums text-slate-950 dark:text-white">
                    {item.value}
                  </p>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                    {item.label}
                  </p>
                </div>
              ))}
              <div className="flex sm:col-span-2 lg:col-span-1 lg:justify-end">
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
                  className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-slate-400 hover:text-slate-950 dark:border-slate-700 dark:bg-[#101929] dark:text-slate-200 dark:hover:border-slate-500 dark:hover:text-white"
                >
                  {theme === 'dark' ? (
                    <>
                      <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                      Light Mode
                    </>
                  ) : (
                    <>
                      <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                      Dark Mode
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 01. About */}
        <RevealSection id="about">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className="lg:col-span-6">
              <p className="font-[family-name:var(--font-mono)] text-xs font-medium text-sky-700 dark:text-sky-400">
                01. About
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
                Professional introduction.
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {PROFILE.aboutParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-200 dark:border-slate-800 dark:bg-slate-900">
                <EditorialImage
                  src={WORKSPACE_IMAGE}
                  alt="Minimalist matte slate executive desk with charcoal linen notebook and silver fountain pen"
                  fallbackLabel="Quality & Compliance Focus"
                  className="aspect-[16/9] w-full"
                />
              </div>
              <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                Cross-market operations · Corporate KYC · Fenergo · Quality Control
              </p>
            </div>
          </div>

          <div className="mt-16 grid gap-6 border-t border-slate-200 pt-12 md:grid-cols-3 dark:border-slate-800/80">
            {FOCUS_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#101929]"
              >
                <p className="text-xs font-medium text-sky-700 dark:text-sky-400">
                  {pillar.label}
                </p>
                <h3 className="mt-2 text-base font-semibold text-slate-950 dark:text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </RevealSection>

        {/* 02. Role-Wise Experience */}
        <RevealSection id="experience">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-[family-name:var(--font-mono)] text-xs font-medium text-sky-700 dark:text-sky-400">
                02. Career
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
                Professional experience.
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                A role-wise summary of the banking environments and responsibilities
                covered during my career. Employer names, exact titles, and dates can be
                shared on request or added once confirmed.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter experience by banking environment"
              className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-[#101929]"
            >
              {MARKET_FILTERS.map((market) => {
                const active = marketFilter === market;
                const shortLabel =
                  market === 'US Wholesale Banking'
                    ? 'US Wholesale'
                    : market === 'UK Retail Banking'
                    ? 'UK Retail'
                    : market === 'US Investment & Retirement'
                    ? 'US Investment'
                    : 'All Roles';
                return (
                  <button
                    key={market}
                    type="button"
                    onClick={() => setMarketFilter(market)}
                    className={`cursor-pointer whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 ${
                      active
                        ? 'bg-white text-slate-950 shadow-sm dark:bg-sky-400 dark:text-slate-950'
                        : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    {shortLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800/80 dark:border-slate-800/80">
            {filteredExperience.map((item, idx) => (
              <article
                key={item.id}
                className="grid gap-3 py-8 transition-colors md:grid-cols-12 md:gap-8"
              >
                <div className="md:col-span-4 lg:col-span-3">
                  <p className="font-[family-name:var(--font-mono)] text-xs font-medium text-sky-700 dark:text-sky-400">
                    {item.market}
                  </p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {item.track}
                  </p>
                </div>

                <div className="md:col-span-8 lg:col-span-9">
                  <div className="flex items-baseline gap-3">
                    <span className="font-[family-name:var(--font-mono)] text-xs tabular-nums text-slate-400 dark:text-slate-500">
                      0{idx + 1}
                    </span>
                    <h3 className="text-xl font-semibold text-slate-950 dark:text-white">
                      {item.role}
                    </h3>
                  </div>

                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                    {item.summary}
                  </p>

                  <p className="mt-3 text-xs font-medium text-slate-500 dark:text-slate-400">
                    {item.scope}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </RevealSection>

        {/* 03. Skills */}
        <RevealSection id="skills">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-[family-name:var(--font-mono)] text-xs font-medium text-sky-700 dark:text-sky-400">
                03. Expertise
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
                Skills and knowledge.
              </h2>
            </div>

            <div
              role="group"
              aria-label="Filter skills by domain"
              className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 p-1 dark:bg-[#101929]"
            >
              {SKILL_CATEGORIES.map((cat) => {
                const active = skillFilter === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSkillFilter(cat.id)}
                    className={`cursor-pointer whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 ${
                      active
                        ? 'bg-white text-slate-950 shadow-sm dark:bg-sky-400 dark:text-slate-950'
                        : 'text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredSkills.map((skill) => (
              <div
                key={skill.name}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors duration-200 hover:border-slate-300 dark:border-slate-800 dark:bg-[#101929] dark:hover:border-slate-700"
              >
                <div>
                  <p className="text-xs font-medium text-sky-700 dark:text-sky-400">
                    {skill.categoryLabel}
                  </p>
                  <h3 className="mt-2 text-base font-semibold text-slate-950 dark:text-white">
                    {skill.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {skill.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </RevealSection>

        {/* 04. Education & Development */}
        <RevealSection id="education">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <p className="font-[family-name:var(--font-mono)] text-xs font-medium text-sky-700 dark:text-sky-400">
                04. Education
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
                Education and development.
              </h2>
              <div className="mt-8 space-y-5">
                {EDUCATION.map((edu) => (
                  <div
                    key={edu.degree}
                    className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#101929]"
                  >
                    <p className="text-xs font-medium text-sky-700 dark:text-sky-400">
                      {edu.type}
                    </p>
                    <h3 className="mt-2 text-lg font-semibold text-slate-950 dark:text-white">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-300">
                      {edu.institution}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {edu.focus}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 lg:pt-14">
              <div className="divide-y divide-slate-200 border-y border-slate-200 dark:divide-slate-800/80 dark:border-slate-800/80">
                {DEVELOPMENT_NOTES.map((item, idx) => (
                  <div key={item.title} className="grid gap-3 py-6 sm:grid-cols-12 sm:gap-6">
                    <div className="sm:col-span-1">
                      <span className="font-[family-name:var(--font-mono)] text-xs tabular-nums text-slate-400 dark:text-slate-500">
                        0{idx + 1}
                      </span>
                    </div>
                    <div className="sm:col-span-11">
                      <h3 className="text-base font-semibold text-slate-950 dark:text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </RevealSection>

        {/* 05. Private Area — Shared by Permission */}
        <RevealSection id="private">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-5">
              <p className="font-[family-name:var(--font-mono)] text-xs font-medium text-sky-700 dark:text-sky-400">
                05. Private Area
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
                Selected information, shared by permission.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                This section is reserved for information kept outside the public portfolio.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-xl border border-dashed border-slate-300 bg-white/80 p-6 sm:p-8 dark:border-slate-700 dark:bg-[#101929]/80">
                <div className="flex items-start gap-4">
                  <Lock
                    className="mt-1 h-5 w-5 shrink-0 text-slate-500 dark:text-slate-400"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-base font-semibold text-slate-950 dark:text-white">
                      Private documents and details
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      Detailed employment records, employer names, dates, references, and
                      personal documents are shared only with approved viewers upon request.
                    </p>
                    <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                      Note: Private records are not hosted publicly here until secure
                      sign-in and server-side access controls are enabled.
                    </p>
                    <a
                      href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                        'Request for detailed employment records / references'
                      )}`}
                      className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-sky-700 underline-offset-4 hover:underline dark:text-sky-400"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      Request access by email
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </RevealSection>

        {/* 06. Contact */}
        <RevealSection id="contact">
          <ContactSection onDownloadResume={handleDownloadResume} />
        </RevealSection>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 py-10 dark:border-slate-800/80">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center lg:px-8">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} {PROFILE.name} · Professional portfolio
          </p>
          <div className="flex flex-wrap items-center gap-6 text-sm text-slate-600 dark:text-slate-400">
            <a
              href="#top"
              className="transition-colors hover:text-slate-950 dark:hover:text-white"
            >
              Back to top
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-slate-950 dark:hover:text-white"
            >
              LinkedIn
            </a>
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="cursor-pointer transition-colors hover:text-slate-950 dark:hover:text-white"
            >
              Resume
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex cursor-pointer items-center gap-1.5 transition-colors hover:text-slate-950 dark:hover:text-white"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="h-3.5 w-3.5" aria-hidden="true" />
                  Light
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5" aria-hidden="true" />
                  Dark
                </>
              )}
            </button>
          </div>
        </div>
      </footer>

      <ResumeModal
        open={resumeOpen}
        onClose={() => setResumeOpen(false)}
        onDownload={handleDownloadResume}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 rounded-lg border border-slate-200 bg-slate-900 px-4 py-2.5 text-sm font-medium text-white shadow-lg dark:border-slate-700 dark:bg-sky-400 dark:text-slate-950"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
