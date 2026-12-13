import type { Lang } from './config';
import magazineAr from '../data/magazine.json';

const magazineEn = {
  title: 'Cultural Sustainability Magazine',
  subtitle: 'Magazine of the Libyan Association for Carbon Footprint and Sustainable Transition',
  description:
    'A scientific–cultural magazine on sustainability, heritage, and the green transition, issued especially within the Arab Conference on Environmental Sciences & Green Technology.',
  banner: 'A leading international magazine for heritage conservation and green transition',
  slogan: 'More culture… more communities… more sustainability',
  keywords: ['Knowledge', 'Culture', 'Community', 'Future'],
  issues: [
    {
      id: '01',
      number: 'Issue 1',
      date: '3 January 2026',
      status: 'Published — available to download',
      statusNote: 'Issue 1 of Cultural Sustainability Magazine is now available as a PDF.',
      cover: magazineAr.issues[0].cover,
      pdf: magazineAr.issues[0].pdf,
      highlights: [
        'When the sea’s lung is blasted: Posidonia and the blue economy',
        'Culture’s role in reducing emissions',
        'Toward a green future that protects our heritage and planet',
      ],
      featuredArticle: {
        title:
          'When the sea’s lung is blasted: Posidonia between destruction risk and blue-economy opportunity',
        author: 'Prof. Mustafa Ahmed Bin Hukuma',
        authorTitle: 'Academic and researcher in environmental issues and sustainable development',
        intro:
          'Posidonia oceanica seagrass is among the Mediterranean’s most important marine ecosystems: it produces oxygen, stores blue carbon, protects shores, and supports fisheries. Yet it faces growing threats, notably underwater blasting and explosive materials such as gelignite.',
        sections: [
          {
            title: 'Gelignite… a threat to the sea',
            points: [
              'Underwater blasts cause direct damage to Posidonia meadows.',
              'Habitat destruction weakens ecosystem recovery.',
              'Unsustainable practices worsen loss of the marine lung.',
            ],
          },
          {
            title: 'A wealth beneath the water',
            points: [
              'Posidonia meadows cover tens of thousands of square kilometers across the Mediterranean.',
              'They store blue carbon and protect coastlines.',
              'They support biodiversity and sustainable fisheries.',
            ],
          },
          {
            title: 'From environment to blue economy',
            points: [
              'Responsible eco-tourism around marine habitats.',
              'Coastal protection and reduced erosion.',
              'Sustainable fisheries and better water quality.',
              'Scientific research and marine genetic resources.',
            ],
          },
          {
            title: 'Libya… a knowledge gap',
            points: [
              'Shortage of precise spatial information on meadow distribution.',
              'Need for GIS and AI-based surveys.',
              'Opportunity to build a national database supporting environmental decisions.',
            ],
          },
        ],
        study: {
          title: 'What did the Tripoli coast study conclude?',
          stats: [
            { label: 'Correlation coefficient', value: '0.612' },
            { label: 'Environmental importance', value: '3.78 / 5' },
            { label: 'Service perception', value: '3.66 / 5' },
            { label: 'Respondents', value: '388' },
          ],
        },
        protectionSteps: [
          'Immediately stop destructive and harmful practices',
          'Protect existing meadows',
          'Monitor environmental condition regularly',
          'Address root causes of degradation',
          'Then consider restoration programs',
        ],
        blueEconomyAssets: [
          'Eco-tourism',
          'Blue carbon',
          'Coastal protection',
          'Seagrass meadows',
          'Sustainable fisheries',
          'Scientific research',
          'Water quality',
          'Genetic resources',
        ],
        closing:
          'Protection before restoration: if the sea loses its marine lung, it loses a core part of its wealth and future.',
      },
    },
  ],
  submission: {
    email: magazineAr.submission.email,
    guidelines: [
      'Research must be original and unpublished.',
      'Follow clear scientific methodology and sound Arabic (or academic English).',
      'Attach Arabic and English abstracts and keywords.',
      'Cite references in the latest APA style.',
      'Send Word or PDF to the magazine email with author details.',
      '[Placeholder] Detailed submission rules will be updated after scientific-board approval.',
    ],
  },
};

export function getMagazine(lang: Lang) {
  return lang === 'en' ? magazineEn : magazineAr;
}
