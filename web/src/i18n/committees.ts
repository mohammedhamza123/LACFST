import type { Lang } from './config';
import committeesAr from '../data/committees.json';

const enById: Record<string, { title: string; summary: string; tasks: string[] }> = {
  scientific: {
    title: 'Scientific & Research Committee',
    summary: 'Scientific oversight of research, journals, and conferences; promoting applied research.',
    tasks: [
      'Prepare research plans.',
      'Peer-review research.',
      'Provide scientific oversight for journals, conferences, and seminars.',
      'Promote applied research on carbon footprint and sustainability.',
      'Propose scientific awards.',
    ],
  },
  carbon: {
    title: 'Carbon Footprint Measurement & Emissions Management Committee',
    summary: 'Measurement methodologies, databases, and emission-reduction indicators.',
    tasks: [
      'Develop emission-measurement methodologies for key sectors.',
      'Build and improve databases.',
      'Support GHG inventories and environmental reporting.',
      'Set indicators to track emission reductions.',
    ],
  },
  transition: {
    title: 'Sustainable Transition, Energy & Green Technologies Committee',
    summary: 'Renewable energy, circular economy, and low-carbon transport.',
    tasks: [
      'Prepare studies and initiatives on renewable energy and energy efficiency.',
      'Support national policy on energy, circular economy, and low-carbon transport.',
      'Develop solutions for sustainable resource use.',
    ],
  },
  training: {
    title: 'Training, Qualification & Capacity Building Committee',
    summary: 'Training programs and workforce development in institutions and municipalities.',
    tasks: [
      'Prepare specialized training packages and programs.',
      'Qualify staff in institutions and municipalities.',
      'Organize e-learning.',
      'Develop a plan to qualify academics for the association.',
    ],
  },
  media: {
    title: 'Media, Awareness & Environmental Culture Committee',
    summary: 'Media campaigns, educational materials, and school/university programs.',
    tasks: [
      'Spread carbon-footprint culture.',
      'Run media campaigns.',
      'Prepare educational materials.',
      'Implement low-carbon school and university programs.',
      'Manage the association’s media messaging.',
    ],
  },
  relations: {
    title: 'Relations, Partnerships & International Cooperation Committee',
    summary: 'Building local and international partnerships and cooperation agreements.',
    tasks: [
      'Build relations with universities, research centers, municipalities, national institutions, and international organizations.',
      'Prepare draft cooperation agreements.',
      'Attract global partnership opportunities.',
    ],
  },
  policy: {
    title: 'Policy, Legislation & Environmental Governance Committee',
    summary: 'Policy papers, governance frameworks, and technical recommendations.',
    tasks: [
      'Study environmental policies and legislation.',
      'Prepare policy papers.',
      'Propose transparency and governance frameworks.',
      'Provide technical recommendations supporting national climate and sustainable-development strategies.',
    ],
  },
  innovation: {
    title: 'Innovation, Projects & Green Finance Committee',
    summary: 'Green business incubators, innovation contests, and financing.',
    tasks: [
      'Support innovative environmental ideas and projects.',
      'Organize innovation contests.',
      'Organize green business incubators.',
      'Prepare project proposals and seek lawful financing opportunities.',
    ],
  },
  blue: {
    title: 'Blue Economy & Blue Carbon Committee',
    summary: 'Marine systems, green ports, and blue carbon.',
    tasks: [
      'Prepare studies on marine ecosystems and blue carbon protection.',
      'Green ports and low-emission maritime transport.',
      'Sustainable desalination.',
      'Support environmentally friendly marine projects.',
    ],
  },
};

export function getCommittees(lang: Lang) {
  return committeesAr.map((c) => {
    if (lang !== 'en') return c;
    const en = enById[c.id];
    if (!en) return c;
    return { ...c, title: en.title, summary: en.summary, tasks: en.tasks };
  });
}
