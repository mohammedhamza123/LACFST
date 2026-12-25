import type { Lang } from './config';
import membersAr from '../data/members.json';

type Member = (typeof membersAr)[number] & {
  roleEn?: string;
  degreeEn?: string;
  orgEn?: string;
  cityEn?: string;
  bioEn?: string;
  placeholderNote?: boolean;
};

const enById: Record<
  string,
  Partial<Pick<Member, 'roleEn' | 'degreeEn' | 'orgEn' | 'cityEn' | 'bioEn'>>
> = {
  '01': {
    roleEn: 'Chair of the General Assembly',
    degreeEn: 'PhD — Analytical Chemistry',
    orgEn: 'Omar Al-Mukhtar University',
    cityEn: 'Al-Bayda',
    bioEn: 'Chair of the General Assembly of LACFST.',
  },
  '02': {
    roleEn: 'Deputy Chair of the General Assembly',
    degreeEn: 'PhD — Electrical & Electronic Engineering · Associate Professor',
    orgEn: 'University of Sabratha — Faculty of Engineering',
    cityEn: 'Al-Zawiya',
    bioEn: 'Deputy Chair of the General Assembly; specialist in electrical engineering and renewable energy.',
  },
  '03': {
    roleEn: 'Secretary of the General Assembly',
    degreeEn: 'Environmental Sciences',
    orgEn: 'Libyan Iron and Steel Company',
    cityEn: 'Misrata',
    bioEn: 'Secretary of the General Assembly.',
  },
  '04': {
    roleEn: 'Chair of the Board',
    degreeEn: 'PhD — Project Management · Researcher in environmental issues and sustainable development',
    orgEn: 'Sustainable Development Research Center',
    cityEn: 'Zliten',
    bioEn: 'Chair of the Board; researcher in environmental pathways and sustainable development.',
  },
  '05': {
    roleEn: 'Deputy Chair of the Board',
    degreeEn: 'Assistant Professor / MSc Nanochemistry',
    orgEn: 'University of Sirte',
    cityEn: 'Sirte',
    bioEn: 'Deputy Chair of the Board.',
  },
  '06': {
    roleEn: 'Financial member (Treasurer)',
    degreeEn: 'Accounting',
    orgEn: 'Libyan Center for Sustainable Development Research',
    cityEn: 'Zliten',
    bioEn: 'Financial member and treasurer of the association.',
  },
  '07': {
    roleEn: 'Scientific committee member',
    degreeEn: 'Professor of Geochemistry',
    orgEn: 'University of Benghazi',
    cityEn: 'Benghazi',
    bioEn: 'Scientific member; Professor of Geochemistry at the University of Benghazi.',
  },
  '08': {
    roleEn: 'Legal member',
    degreeEn: 'Master’s in Public Law and Philosophy of Law',
    orgEn: 'University of Sebha',
    cityEn: 'Sebha',
    bioEn: 'Legal member of the association.',
  },
  '09': {
    roleEn: 'Administrative member (Secretary)',
    degreeEn: 'Assistant Professor · MSc Environmental & Water Resources — Malaysia',
    orgEn: 'Head of Water Research Unit, Libyan Biotechnology Research Center — Tripoli',
    cityEn: 'Tripoli',
    bioEn: 'Administrative secretary and Head of the Water Research Unit at the Libyan Biotechnology Research Center.',
  },
  '10': {
    roleEn: 'Founding member (Media)',
    degreeEn:
      'PhD researcher in strategic planning and sustainable development · Lecturer in Health Services & Hospital Management',
    orgEn: 'University of Sabratha (Public Health College — Al-Jmail)',
    cityEn: 'Sabratha',
    bioEn: 'Founding and media member; researcher in strategic planning and sustainable development.',
  },
  '11': {
    roleEn: 'Executive Director',
    degreeEn:
      'PhD Environmental Sciences · Sustainable energy-transition expert · Certified sustainability expert · Certified GHG & carbon-footprint auditor',
    orgEn: 'Renewable-energy manager in the oil & gas sector',
    cityEn: 'Libya',
    bioEn: 'Executive Director; sustainable energy-transition expert and certified GHG/carbon auditor.',
  },
  '12': {
    roleEn: 'Board Secretary',
    degreeEn: 'Lecturer · MSc Architecture — passive design strategies in buildings',
    orgEn: 'Libyan Center for Solar Energy Research & Studies — Tajoura',
    cityEn: 'Tripoli',
    bioEn: 'Board Secretary; specialist in passive design strategies in buildings.',
  },
  '13': {
    roleEn: 'Information Technology Expert',
    degreeEn: 'Professor',
    orgEn: '—',
    cityEn: 'Libya',
    bioEn: 'IT expert on the Board of LACFST.',
  },
  '14': {
    roleEn: 'Media Production & Digital Design',
    degreeEn: 'Visual content designer and video editor',
    orgEn: 'Libyan Authority for Scientific Research',
    cityEn: 'Libya',
    bioEn:
      'Leads media production and digital design for the association; visual content designer and video editor.',
  },
  '15': {
    roleEn: 'Association Quality Management System Officer',
    degreeEn: 'Professor',
    orgEn: 'Faculty of Arts, Omar Al-Mukhtar University',
    cityEn: 'Al-Bayda',
    bioEn: 'Association Quality Management System Officer at the Faculty of Arts, Omar Al-Mukhtar University.',
  },
};

export type LocalizedMember = {
  id: string;
  order: number;
  group: string;
  name: string;
  role: string;
  degree: string;
  org: string;
  city: string;
  image: string;
  bio: string;
  placeholderNote?: boolean;
};

export function getMembers(lang: Lang): LocalizedMember[] {
  return (membersAr as Member[]).map((m) => {
    const en = enById[m.id] || {};
    if (lang !== 'en') {
      return {
        id: m.id,
        order: m.order,
        group: m.group,
        name: m.name,
        role: m.role,
        degree: m.degree,
        org: m.org,
        city: m.city,
        image: m.image,
        bio: m.bio,
        placeholderNote: m.placeholderNote,
      };
    }
    return {
      id: m.id,
      order: m.order,
      group: m.group,
      name: m.name,
      role: en.roleEn || m.role,
      degree: en.degreeEn || m.degree,
      org: en.orgEn || m.org,
      city: en.cityEn || m.city,
      image: m.image,
      bio: en.bioEn || m.bio,
      placeholderNote: m.placeholderNote,
    };
  });
}
