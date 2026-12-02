export const INSTITUTE = {
  name: 'Campus to CEO',
  tagline: 'From Campus to Career. From Career to CEO.',
  phone: '+91 98910 66751',
  phoneHref: 'tel:+919891066751',
  email: 'admissions@campustoceo.in',
  area: 'Bhajanpura, North East Delhi, India',
  mapsLink: 'https://maps.app.goo.gl/sMBCuBkASPbidSTT8',
  mapsEmbed:
    'https://www.google.com/maps?q=Bhajanpura,+Delhi,+India&output=embed',
  instagram: 'https://www.instagram.com/campustoceoinstitute',
  website: 'https://campustoceo.in',
};

export const STATS = [
  { value: 923, suffix: '+', label: 'Students Enrolled' },
  { value: 159, suffix: '+', label: 'Hiring Partners' },
  { value: 357, suffix: '+', label: 'Batches Completed' },
  { value: 92, suffix: '%', label: 'Students Placed' },
];

export type Course = {
  title: string;
  duration: string;
  blurb: string;
  skills: string[];
  accent: string;
  icon: 'megaphone' | 'palette' | 'code';
};

export const COURSES: Course[] = [
  {
    title: 'Digital Marketing',
    duration: '3 mo certificate · 6 mo diploma · 1 yr pro',
    blurb:
      'SEO, performance marketing and AI-powered campaigns — trained on Google & Meta certified programs with 50+ real brand case studies.',
    skills: [
      'SEO & Content',
      'Google & Meta Ads',
      'Performance Marketing',
      'AI Tools',
      'Affiliate Marketing',
      'Lead Generation',
    ],
    accent: 'from-brand-500/25 via-brand-400/10 to-transparent',
    icon: 'megaphone',
  },
  {
    title: 'Graphic Design',
    duration: '3 mo certificate · 6 mo diploma',
    blurb:
      'From brand identities to scroll-stopping social creatives — build a portfolio that agencies actually hire from.',
    skills: [
      'Brand Identity',
      'Social Creatives',
      'Typography',
      'Adobe Suite',
      'Layout & Composition',
      'Portfolio Build',
    ],
    accent: 'from-emerald-500/25 via-emerald-400/10 to-transparent',
    icon: 'palette',
  },
  {
    title: 'Web Development',
    duration: '6 mo diploma · 1 yr pro',
    blurb:
      'Ship real, live websites. WordPress business sites to modern responsive builds — project-first, not theory-first.',
    skills: [
      'WordPress Sites',
      'HTML & CSS',
      'Responsive Design',
      'Landing Pages',
      'Site Management',
      'Live Client Work',
    ],
    accent: 'from-sky-500/25 via-sky-400/10 to-transparent',
    icon: 'code',
  },
];

export const PERKS = [
  { title: 'Online & Offline Classes', body: 'Flexible classroom or live online batches that fit around college or a job.' },
  { title: 'Real Industry Projects', body: 'Work on live client campaigns — not mock assignments — from week one.' },
  { title: 'Paid Internships', body: 'Get placed into paid industry internships with partner brands and agencies.' },
  { title: 'Google & Meta Certified', body: 'Train on certified programs and walk out with credentials recruiters recognize.' },
  { title: '₹70,000+ Free Tools', body: 'Premium tools, templates and resources bundle included with every course.' },
  { title: 'EMI & Budget Fees', body: 'Budget-friendly fees with easy monthly EMI options. Skills should not wait for money.' },
  { title: '100% Placement Support', body: 'Dedicated career support, mock interviews and resume building until you are hired.' },
  { title: 'Expert Workshops', body: 'Premium masterclasses by working industry experts and agency founders.' },
];

export const JOURNEY = [
  {
    step: '01',
    title: 'Pick Your Track',
    body: 'Choose Digital Marketing, Graphic Design or Web Development — certificate, diploma or the 1-year pro course.',
  },
  {
    step: '02',
    title: 'Learn By Doing',
    body: 'Small batches, live classroom or online. Every module ends with a real project on a real brand.',
  },
  {
    step: '03',
    title: 'Intern & Earn',
    body: 'Get matched with a paid internship across our 159+ hiring partners while you finish your course.',
  },
  {
    step: '04',
    title: 'Get Placed. Rise.',
    body: 'Placement assistance, interviews and career support — from campus, to your first job, to the corner office.',
  },
];

export const SKILLS_MARQUEE = [
  'SEO',
  'Google Ads',
  'Meta Ads',
  'AI Marketing',
  'WordPress',
  'Social Media',
  'Content Strategy',
  'Analytics',
  'Branding',
  'Copywriting',
  'Email Marketing',
  'Performance Marketing',
];

export const FAQS = [
  {
    q: 'Do I need a degree or prior experience?',
    a: 'No. Courses start from absolute basics — most students join straight from college (that is the "campus" part). If you can use a smartphone, you can start.',
  },
  {
    q: 'Are classes online or offline?',
    a: 'Both. You can attend classroom training at our Bhajanpura centre or join the same batches live online, and switch between the two when needed.',
  },
  {
    q: 'What are the course fees? Can I pay in parts?',
    a: 'Fees are budget-friendly and vary by course length (3-month certificate, 6-month diploma or 1-year pro). Easy monthly EMI options are available — call +91 98910 66751 for the exact fee sheet.',
  },
  {
    q: 'Is placement really guaranteed?',
    a: 'You get 100% placement assistance: paid internship opportunities, interview training, resume building and access to 159+ hiring partners. 92% of our students are placed.',
  },
  {
    q: 'Will I get certificates?',
    a: 'Yes — a course certificate from Campus to CEO, plus training aligned to Google & Meta certification programs, plus an internship experience letter.',
  },
];
