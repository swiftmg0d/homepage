import { Email, GitHub, LinkedIn, Strava } from './components/icons';
import { period, type Job } from './lib/experience';

const GITHUB_URL = 'https://github.com/swiftmg0d';

export const profile = {
  name: 'Zhivche Gligorov',
  role: 'Fullstack Engineer',
  company: {
    name: 'Valtech',
    href: 'https://www.valtech.com/',
  },
  birthDate: '2002-09-23T18:30:00Z',
  city: 'Skopje',
  timeZone: 'Europe/Skopje',
};

export const about = {
  label: 'About this page',
  title: 'Why am I running?',
  paragraphs: [
    'Because running is a big part of my life away from the keyboard, and it’s how I like to work too: steady pace, a bit better each time, and finish what you start.',
    'So this portfolio is a small race. The dots on the runner are checkpoints: who I am, where I’ve worked, what I’ve built and studied. At the end, tear off the bib to take my CV with you.',
  ],
};

export const cv = {
  href: '/zhivche_gligorov-cv.pdf',
  fileName: 'Zhivche_Gligorov-CV.pdf',
  number: '842',
  event: 'Dev Run',
};

export const socialLinks = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/zhivche-gligorov/',
    Icon: LinkedIn,
  },
  { label: 'GitHub', href: GITHUB_URL, Icon: GitHub },
  {
    label: 'Strava',
    href: 'https://www.strava.com/athletes/115251860',
    Icon: Strava,
  },
  { label: 'Email', href: 'mailto:zhivche.gligorov@gmail.com', Icon: Email },
];

export const jobs: Job[] = [
  {
    title: 'Associate Fullstack Engineer',
    company: profile.company.name,
    start: '2025-12',
  },
  {
    title: 'Trainee Fullstack Engineer',
    company: profile.company.name,
    start: '2025-06',
    end: '2025-11',
  },
];

interface HotspotItem {
  title: string;
  meta?: string;
  href?: string;
  label?: string;
}

export type Hotspot = {
  id: string;
  x: number;
  y: number;
  label: string;
  title: string;
} & (
  { points: string[]; items?: never } | { items: HotspotItem[]; points?: never }
);

export const hotspots: Hotspot[] = [
  {
    id: 'about',
    x: 32,
    y: 5,
    label: 'About',
    title: 'the short version',
    points: [
      'Fullstack, powered by JavaScript',
      'Keen on DevOps and AI trends',
      'Quick learner, adaptable, collaborative',
      'Off the keyboard: Formula 1, running and, of course, the gym',
    ],
  },
  {
    id: 'experience',
    x: 38,
    y: 29,
    label: 'Experience',
    title: 'shipping real things',
    items: jobs.map((job) => ({
      title: job.title,
      meta: `${job.company} · ${period(job)}`,
    })),
  },
  {
    id: 'projects',
    x: 10,
    y: 33,
    label: 'Projects',
    title: 'side quests',
    items: [
      {
        title: 'tempo-sync',
        href: `${GITHUB_URL}/tempo-sync`,
      },
      {
        title: 'TravelGuard',
        href: `${GITHUB_URL}/TravelGuard`,
      },
      {
        title: 'WineWithMe',
        href: `${GITHUB_URL}/Portfolio`,
      },
      {
        title: 'Can you pass Visual programming',
        href: `${GITHUB_URL}/Can-you-pass-Visual-programming`,
      },
      {
        title: 'FaceSwapApplication',
        href: `${GITHUB_URL}/FaceSwapApplication`,
      },
      {
        title: 'More on GitHub',
        href: `${GITHUB_URL}?tab=repositories`,
      },
    ],
  },
  {
    id: 'education-certifications',
    x: 48,
    y: 39.5,
    label: 'Education & Certifications',
    title: 'learning journey',
    items: [
      {
        label: 'Education',
        title: 'Bachelor of Computer Science',
        meta: 'Faculty of Computer Science and Engineering, in Skopje · 2021 – 2025',
      },
      {
        label: 'Education',
        title: 'High School Diploma',
        meta: 'SOU Kosta Susinov, in Radovish · 2017 – 2021',
      },
      {
        label: 'Certifications',
        title: 'Claude Certified Developer - Foundations',
        href: 'https://www.credly.com/badges/0854b83d-917e-40b1-927d-e6502ed08eac',
      },
    ],
  },
];
