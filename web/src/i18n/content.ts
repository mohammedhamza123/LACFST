import type { Lang } from './config';
import { field } from './localize';
import siteAr from '../data/site.json';
import activitiesAr from '../data/activities.json';
import conferenceAr from '../data/conference.json';
import chairmanAr from '../data/chairmanMessage.json';
import partners from '../data/partners.json';
import {
  NATURE_CHAPTERS as chaptersAr,
  NATURE_SCENES as scenesAr,
  type NatureChapter,
  type NatureScene,
} from '../data/natureDive';

const siteEn = {
  ...siteAr,
  tagline: 'Towards a low-carbon Libya and a sustainable future',
  slogan:
    'A cleaner environment — an aware society — a sustainable economy — a better Libya for future generations',
  city: 'Zliten',
  country: 'Libya',
  address: 'Headquarters — Zliten, Libya',
  vision:
    'To be a leading national reference in measuring and managing the carbon footprint, and a key supporter of Libya’s sustainable transition toward a low-carbon economy and balanced environmental, economic, and social development.',
  mission:
    'To spread a culture of sustainability and carbon-footprint measurement, and to build national capacity through scientific research, training, consultancy, and institutional partnerships that support national policy and the Sustainable Development Goals in Libya.',
  goals: [
    'Measure and manage the carbon footprint and reduce emissions.',
    'Build a national database of carbon emissions.',
    'Advance scientific research, innovation, and green technologies.',
    'Build national capacity and raise environmental awareness.',
    'Support renewable energy and resource efficiency.',
    'Develop local and international partnerships and provide environmental consultancy.',
  ],
  strategicGoals: [
    { id: 'db', title: 'National database', icon: 'database' },
    { id: 'lowcarbon', title: 'Low-carbon economy', icon: 'leaf' },
    { id: 'capacity', title: 'National capacity building', icon: 'users' },
    { id: 'policy', title: 'Public policy support', icon: 'policy' },
    { id: 'research', title: 'Scientific research', icon: 'research' },
    { id: 'partners', title: 'International partnerships', icon: 'globe' },
    { id: 'awareness', title: 'Community awareness', icon: 'megaphone' },
    { id: 'private', title: 'Private-sector support', icon: 'building' },
    { id: 'innovation', title: 'Innovation', icon: 'spark' },
  ],
  stats: [
    { label: 'Founding & leadership members', value: 13, suffix: '+' },
    { label: 'Specialized committees', value: 9, suffix: '' },
    { label: 'Strategic pillars', value: 9, suffix: '' },
    { label: 'Libyan cities represented', value: 10, suffix: '+' },
  ],
};

const activitiesEn = [
  {
    id: 'conference',
    title: 'Arab Conference on Environmental Sciences & Green Technology',
    summary:
      'Organized with the Libyan Center for Sustainable Development Research and multiple success partners.',
    href: '/conference',
    icon: 'globe',
    featured: true,
  },
  {
    id: 'workshop-ajdabiya',
    title: 'Workshops',
    summary:
      'A workshop for master’s and doctoral students at the Academy of Graduate Studies, Ajdabiya branch — professionalism in preparing and writing theses (8–9 November 2026).',
    href: '/activities#workshops',
    icon: 'users',
    featured: true,
  },
  {
    id: 'field-visits',
    title: 'Scientific field visits',
    summary:
      'Field visits that strengthen the link between research and Libya’s environmental and development realities.',
    href: '/activities#visits',
    icon: 'leaf',
    featured: true,
  },
  {
    id: 'magazine',
    title: 'Cultural Sustainability Magazine',
    summary:
      'The association’s magazine for the Arab Conference on Environmental Sciences & Green Technology. Issue 1 is ready for publication after approval.',
    href: '/magazine',
    icon: 'research',
    featured: true,
  },
];

const conferenceEn = {
  ...conferenceAr,
  title: 'International Scientific Conference on Energy Transition & Green Industry',
  subtitle: 'From supply to localizing the renewable-energy industry',
  relatedTitle: 'Arab Conference on Environmental Sciences & Green Technology',
  city: 'Misrata',
  country: 'Libya',
  status: 'Coming soon',
  statusNote:
    '[Placeholder data] The next conference is announced for 2027 in Misrata.',
  description:
    'An international scientific platform bringing together researchers, policymakers, and the private sector to discuss energy-transition and green-industry pathways — supporting emission reduction and the localization of renewable technologies in Libya and the Arab region.',
  axes: [
    'Energy transition and localizing renewable-energy industries',
    'Green industry and resource efficiency',
    'Carbon-footprint measurement and emissions management',
    'Circular economy and green finance',
    'Innovation and clean technologies',
    'Policy, legislation, and environmental governance',
  ],
  schedule: [
    {
      day: 'Day one',
      date: '2027 — [placeholder date]',
      items: [
        'Opening session and official addresses',
        'Keynote on energy transition',
        'Parallel scientific sessions',
        'Poster session and innovation showcase',
      ],
    },
    {
      day: 'Day two',
      date: '2027 — [placeholder date]',
      items: [
        'Applied workshops',
        'Policy roundtable',
        'Partnerships and green-finance projects',
        'Recommendations and closing',
      ],
    },
  ],
  speakers: [
    {
      name: 'Prof. Mustafa Ahmed Bin Hukuma',
      role: 'Chair of the Board — LACFST',
      topic: 'Sustainable development pathways in Libya',
      placeholder: false,
    },
    {
      name: 'International speaker [placeholder]',
      role: 'Renewable-energy expert',
      topic: 'Localizing renewable-energy industries',
      placeholder: true,
    },
    {
      name: 'Academic speaker [placeholder]',
      role: 'Carbon-footprint researcher',
      topic: 'Measuring and managing emissions',
      placeholder: true,
    },
  ],
  partners: [
    'Libyan Center for Sustainable Development Research',
    'Academic and institutional partners [placeholder]',
  ],
  registration: {
    open: false,
    note: 'Registration will open soon. Interested participants may contact us by email or phone.',
    email: 'libya218218@gmail.com',
  },
  listing: [
    {
      id: 'air-quality-odors-2026',
      title:
        'Statement on repeated reports of sulfurous and chemical odors in several Libyan cities',
      subtitle: 'Urgent call for scientific investigation, air-quality monitoring, and public-health protection',
      date: '22–26 November 2026',
      city: 'Zliten',
      status: 'Official statement',
      type: 'statement',
      href: '/news/air-quality-odors-statement',
      cover: '/news/air-quality-statement-2026.jpg',
      summary:
        'LACFST statement on repeated odor reports in Tripoli, calling for a national technical team, air-quality measurements, and public-health protection.',
    },
    {
      id: 'energy-transition-2027',
      title: 'International Scientific Conference on Energy Transition & Green Industry',
      subtitle: 'From supply to localizing the renewable-energy industry',
      date: '2027',
      city: 'Misrata',
      status: 'Coming soon',
      type: 'conference',
      href: '/conference#details',
      cover: '',
      summary:
        'An international scientific platform on energy transition and green industry pathways.',
    },
  ],
  videos: [
    {
      id: 'conference-2027',
      src: '/media/videos/conference-2027.mp4',
      title: 'Misrata Conference 2027',
      summary:
        'A visual feature on the International Scientific Conference on Energy Transition & Green Industry hosted in Misrata in 2027.',
      duration: '1:30',
    },
  ],
  archive: [
    {
      title: 'Previous editions archive',
      note: '[Placeholder] Materials and PDFs from previous editions will be added here.',
    },
  ],
};

const chairmanEn = {
  eyebrow: 'Website launch',
  title: 'Message from the Chair of the Board',
  occasion: 'On the inauguration of the association’s website',
  basmala: 'In the name of God, the Most Gracious, the Most Merciful',
  greeting: 'Dear visitors, partners in development, and leaders of environmental thought,',
  paragraphs: [
    'I warmly welcome you to the official digital gateway of the Libyan Association for Carbon Footprint and Sustainable Transition. We inaugurate it today as a knowledge and professional bridge linking the association with local communities and national and international institutions.',
    'Launching this website is a strategic step to strengthen our digital presence and a practical expression of our motto: “Towards a low-carbon Libya and a sustainable future.” Amid accelerating climate challenges, the shift to sustainability is no longer optional — it is a national necessity that requires scientific, institutional, and community collaboration.',
    'This platform is designed as an interactive window onto our vision: to become a leading national reference in measuring and managing the carbon footprint, and a core supporter of a sustainable transition toward a low-carbon economy and balanced environmental, economic, and social development.',
    'Through the site’s content and services, we seek to embody our mission of spreading a culture of sustainability and building national capacity via research, training, consultancy, and effective institutional partnerships. We also offer researchers, decision-makers, and those engaged in environmental affairs an integrated space to follow our projects and programs aimed at our core goals, foremost among them:',
  ],
  goals: [
    'Measuring and managing the carbon footprint and reducing emissions.',
    'Building a national database of carbon emissions.',
    'Advancing scientific research, innovation, and green technologies.',
    'Supporting renewable-energy projects and resource efficiency.',
    'Developing local and international partnerships to support national policy and the SDGs in Libya.',
  ],
  closing: [
    'We believe that a cleaner environment, an aware society, a sustainable economy, and a better Libya for future generations are a shared responsibility — beginning with knowledge and fulfilled through dedicated work. We invite you to explore the site, benefit from its scientific resources, and share your ideas and initiatives so we can make the difference together.',
    'We ask God for guidance and success for the good and prosperity of our country.',
  ],
  signatory: {
    name: 'Prof. Mustafa Ahmed Bin Hukuma',
    role: 'Chair of the Board, Libyan Association for Carbon Footprint and Sustainable Transition',
    image: '04.jpg',
    memberId: '04',
  },
};

const scenesEn: NatureScene[] = [
  {
    id: 1,
    src: scenesAr[0].src,
    title: 'Green Libya',
    line: 'A nation moving toward a low-carbon economy',
    greenIndex: 72,
  },
  {
    id: 2,
    src: scenesAr[1].src,
    title: 'Green canopy',
    line: 'Measuring the carbon footprint and protecting the climate',
    greenIndex: 88,
  },
  {
    id: 3,
    src: scenesAr[2].src,
    title: 'Closer to the details',
    line: 'A clearer database… clearer decisions',
    greenIndex: 90,
  },
  {
    id: 4,
    src: scenesAr[3].src,
    title: 'Path of transition',
    line: 'Building national capacity step by step',
    greenIndex: 86,
  },
  {
    id: 5,
    src: scenesAr[4].src,
    title: 'Toward the future',
    line: 'Renewable energy and resource efficiency',
    greenIndex: 84,
  },
  {
    id: 6,
    src: scenesAr[5].src,
    title: 'Growing awareness',
    line: 'A culture of sustainability in society',
    greenIndex: 92,
  },
  {
    id: 7,
    src: scenesAr[6].src,
    title: 'Seed of impact',
    line: 'Innovation and partnerships for future generations',
    greenIndex: 80,
  },
];

const chaptersEn: NatureChapter[] = [
  { label: '01 · Nation', line1: 'Green', line2: 'Libya', start: 0, end: 0 },
  { label: '02 · Transition', line1: 'Measure', line2: '& protect', start: 1, end: 3 },
  { label: '03 · Impact', line1: 'Grow the', line2: 'future', start: 4, end: 6 },
];

export function getSite(lang: Lang) {
  return lang === 'en' ? siteEn : siteAr;
}

export function getActivities(lang: Lang) {
  return lang === 'en' ? activitiesEn : activitiesAr;
}

export function getConference(lang: Lang) {
  return lang === 'en' ? conferenceEn : conferenceAr;
}

export function getChairmanMessage(lang: Lang) {
  return lang === 'en' ? chairmanEn : chairmanAr;
}

export type LocalizedPartner = {
  id: string;
  name: string;
  logo?: string;
  featured?: boolean;
  placeholder?: boolean;
};

export function getPartners(lang: Lang = 'ar'): LocalizedPartner[] {
  return partners.map((p) => ({
    id: p.id,
    name: field(lang, p as Record<string, unknown>, 'name'),
    logo: 'logo' in p && typeof p.logo === 'string' ? p.logo : undefined,
    featured: Boolean('featured' in p && p.featured),
    placeholder: Boolean(p.placeholder),
  }));
}

export function getNatureScenes(lang: Lang): NatureScene[] {
  return lang === 'en' ? scenesEn : scenesAr;
}

export function getNatureChapters(lang: Lang): NatureChapter[] {
  return lang === 'en' ? chaptersEn : chaptersAr;
}

export function displayName(lang: Lang) {
  const site = getSite(lang);
  return lang === 'en' ? site.nameEn : site.nameAr;
}
