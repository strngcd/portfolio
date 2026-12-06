// Single source for identity, contact details, and business terms. Every
// component and the prerender step read from here, so a detail is changed once.
//
// A value left as '' or null is hidden wherever it would appear.

export const site = {
  name: 'Bilal Ferej',
  shortName: 'bf.',
  role: 'Freelance software developer',
  country: 'Ethiopia',
  city: 'Addis Ababa',
  timezone: 'UTC+3',
  // TODO(bilal): confirm the primary domain. If Vercel redirects bilalferej.com to
  // www.bilalferej.com, change this to 'https://www.bilalferej.com' so canonical URLs match.
  url: 'https://bilalferej.com',
  ogImage: '/og-image.png',
  // While true, missing content shows as a visible "[TODO: …]" marker so it is easy
  // to spot. Set to false to hide every unfilled placeholder before going live.
  showPlaceholders: true,
};

export const contact = {
  // TODO(bilal): you may switch this to hello@bilalferej.com once that mailbox exists.
  email: 'ferejbilal@gmail.com',
  phone: '+251 983 301 090',
  // TODO(bilal): add your WhatsApp link, e.g. 'https://wa.me/251983301090'. Hidden while empty.
  whatsapp: '',
  // TODO(bilal): add your Telegram link, e.g. 'https://t.me/your_username'. Hidden while empty.
  telegram: '',
  github: 'https://github.com/strngcd',
  linkedin: 'https://www.linkedin.com/in/bilal-ferej-140305258',
  // Path of a PDF in /public (for example '/bilal-ferej-resume.pdf') once it exists.
  resume: null,
};

// Shown in "How I work". Empty values render as a placeholder (see showPlaceholders).
export const engagement = {
  models: 'Fixed-price projects or hourly',
  // TODO(bilal): typical project size or length, e.g. '4–8 weeks' or 'from $1,500'.
  typicalProject: '',
  // Used as "I reply within 24 hours" on the contact form and in "How I work".
  responseTime: 'within 24 hours',
  // TODO(bilal): number of days of free fixes after launch, e.g. 30.
  supportDays: '',
};

export const availability = {
  status: 'Taking new projects',
  base: 'Addis Ababa (UTC+3)',
  specialty: 'Backend & business systems',
};

export const navItems = [
  { id: 'services', label: 'Services' },
  { id: 'work', label: 'Work' },
  { id: 'process', label: 'Process' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export const homeMeta = {
  title: 'Bilal Ferej · Freelance developer for custom business systems',
  description:
    'Freelance software developer in Addis Ababa. I build inventory, sales, and multi-branch management systems and internal tools for growing businesses, with secure backends and tested code.',
};
