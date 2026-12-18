export type SkillCategory = 'all' | 'compliance' | 'operations' | 'quality';

export interface ExperienceItem {
  id: string;
  role: string;
  market: string;
  track: string;
  summary: string;
  scope: string;
}

export interface SkillItem {
  name: string;
  category: Exclude<SkillCategory, 'all'>;
  categoryLabel: string;
  detail: string;
}

export interface FocusPillar {
  label: string;
  title: string;
  description: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_financial_architecture_1797631882129.jpg';
export const WORKSPACE_IMAGE = '/src/assets/images/compliance_workspace_editorial_1797631884443.jpg';

export const PROFILE = {
  name: 'Ajith Kumar',
  title: 'Banking Operations · KYC · AML · Compliance',
  location: 'India · US & UK Banking Operations',
  email: 'urmail2ajithkumar@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ajithkumar-s-7383451ba/',
  headline: 'Banking operations, KYC, AML, and compliance.',
  lead: 'Banking operations and financial services professional with experience across investment, retirement, retail and wholesale banking, with a focus on KYC, AML and compliance operations.',
  aboutParagraphs: [
    'I have worked with multinational organisations in offshore banking and customer-support operations, supporting customers and business processes across US and UK banking environments.',
    'My experience includes account servicing, transaction support, corporate KYC processes using Fenergo, and quality-focused operations, with a strong interest in developing further within Quality Assurance and compliance.',
  ],
  highlights: [
    { value: "7+ Years'", label: 'Banking & Operations Experience' },
    { value: 'US & UK', label: 'Cross-Market Banking Environments' },
    { value: 'KYC & AML', label: 'Corporate Due Diligence & Fenergo' },
    { value: 'QC & QA', label: 'Quality Control & Assurance Focus' },
  ],
};

export const FOCUS_PILLARS: FocusPillar[] = [
  {
    label: 'Banking Operations',
    title: 'Cross-market experience',
    description:
      'Exposure to US investment and retirement accounts, UK retail banking, and US wholesale banking support.',
  },
  {
    label: 'KYC / AML',
    title: 'Compliance operations',
    description:
      'Experience supporting end-to-end KYC activities for corporate entity customers and using Fenergo in KYC workflows.',
  },
  {
    label: 'Quality',
    title: 'Quality mindset',
    description:
      'Quality Control experience and interest in developing further within Quality Assurance and compliance.',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'kyc-aml-ops',
    role: 'KYC and AML Operations',
    market: 'US Wholesale Banking',
    track: 'Corporate KYC',
    summary:
      'Supported KYC and compliance activities for US-based corporate entity customers, including end-to-end KYC processes and Fenergo workflow usage.',
    scope: 'Corporate Entity KYC · AML Compliance · Fenergo Workflows',
  },
  {
    id: 'business-banking-support',
    role: 'Business Banking Support',
    market: 'UK Retail Banking',
    track: 'Retail & Business Support',
    summary:
      'Supported business banking customers, business debit-card-related requests, card issuance activities and transaction investigations.',
    scope: 'Business Debit Cards · Card Issuance · Transaction Investigations',
  },
  {
    id: 'investment-account-ops',
    role: 'Investment Account Operations',
    market: 'US Investment & Retirement',
    track: 'Account Servicing',
    summary:
      'Supported S1 and IRA retirement accounts, account opening, transfers and journal transactions, money-link setup, account maintenance and closures.',
    scope: 'S1 & IRA Accounts · Transfers & Journals · Maintenance & Closures',
  },
];

export const SKILL_CATEGORIES: { id: SkillCategory; label: string }[] = [
  { id: 'all', label: 'All Skills' },
  { id: 'compliance', label: 'KYC & AML' },
  { id: 'operations', label: 'Banking Operations' },
  { id: 'quality', label: 'Quality & Control' },
];

export const SKILLS: SkillItem[] = [
  {
    name: 'KYC',
    category: 'compliance',
    categoryLabel: 'KYC & AML',
    detail: 'End-to-end Know Your Customer verification and workflow support.',
  },
  {
    name: 'AML operations',
    category: 'compliance',
    categoryLabel: 'KYC & AML',
    detail: 'Supporting anti-money laundering operational checks and compliance reviews.',
  },
  {
    name: 'Corporate customer due diligence',
    category: 'compliance',
    categoryLabel: 'KYC & AML',
    detail: 'Due diligence support for US-based corporate entity customers.',
  },
  {
    name: 'Fenergo',
    category: 'compliance',
    categoryLabel: 'KYC & AML',
    detail: 'Hands-on workflow usage across corporate KYC and compliance processes.',
  },
  {
    name: 'Quality Control',
    category: 'quality',
    categoryLabel: 'Quality & Control',
    detail: 'Accuracy-focused reviews and discrepancy checks across banking processes.',
  },
  {
    name: 'Quality Assurance',
    category: 'quality',
    categoryLabel: 'Quality & Control',
    detail: 'Growing focus on governance, process quality, and compliance standards.',
  },
  {
    name: 'Account opening',
    category: 'operations',
    categoryLabel: 'Banking Operations',
    detail: 'Onboarding and setup for US investment and retirement accounts.',
  },
  {
    name: 'Account maintenance',
    category: 'operations',
    categoryLabel: 'Banking Operations',
    detail: 'Money-link setup, transfers, journal transactions, and account closures.',
  },
  {
    name: 'Transaction investigations',
    category: 'quality',
    categoryLabel: 'Quality & Control',
    detail: 'Resolving transaction queries and business debit-card servicing requests.',
  },
  {
    name: 'Retirement accounts',
    category: 'operations',
    categoryLabel: 'Banking Operations',
    detail: 'Operational servicing across S1 and IRA retirement account types.',
  },
  {
    name: 'Banking operations',
    category: 'operations',
    categoryLabel: 'Banking Operations',
    detail: 'Offshore support across investment, retirement, retail, and wholesale banking.',
  },
  {
    name: 'Customer support',
    category: 'operations',
    categoryLabel: 'Banking Operations',
    detail: 'Clear, structured communication supporting US and UK banking customers.',
  },
];

export const EDUCATION = [
  {
    type: 'Undergraduate Degree',
    degree: 'Bachelor of Arts – English Literature',
    institution: 'Bharathidasan University',
    focus: 'Structured communication, analytical reading, and clear documentation supporting compliance and banking operations.',
  },
  {
    type: 'Diploma',
    degree: 'Diploma in Elementary Education',
    institution: 'Education and foundational teaching qualification',
    focus: 'Foundational pedagogy, organized communication, and methodical knowledge sharing.',
  },
];

export const DEVELOPMENT_NOTES = [
  {
    title: 'Cross-Market Banking Exposure',
    description:
      'Hands-on operational experience spanning US wholesale banking, UK retail business banking, and US investment and retirement services.',
  },
  {
    title: 'Quality Assurance & Compliance Growth',
    description:
      'Building on practical Quality Control and KYC/AML experience to contribute more deeply within Quality Assurance and compliance operations.',
  },
  {
    title: 'Certifications & Further Details',
    description:
      'Professional certifications, additional training, and confirmed employer details can be shared directly on request.',
  },
];
