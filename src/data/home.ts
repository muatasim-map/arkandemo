/**
 * Homepage content: hero beats (mapped to frames of the hero sequence),
 * division panels and the enquiry checklist. Copy describes the approved
 * scope only; nothing here asserts history, numbers or outcomes.
 */

/** The hero sequence: 240 frames, 12 per second, 20 s of footage. */
export const HERO_FRAMES = 240;
/** Frame where the plant has fully drawn in; the hero rests here. */
export const HERO_REST = 29;

/** Words that roll in "We keep Saudi industry ___." One per division. */
export const kinetic = ['running', 'equipped', 'supplied', 'staffed', 'moving'] as const;

export interface Beat {
  code: string;
  label: string;
  /** First frame of the beat. */
  from: number;
  title: string;
  division?: string;
  line?: string;
}

export const beats: Beat[] = [
  { code: '00', label: 'Plant', from: 0, title: 'A plant at full output.' },
  {
    code: '01', label: 'Fault', from: 30,
    title: 'A line goes down.',
    division: 'Operation & Maintenance',
    line: 'The fault is found and the job is scoped.',
  },
  {
    code: '02', label: 'Supply', from: 48,
    title: 'The part is on the road.',
    division: 'Trading & Procurement · Logistics',
    line: 'Spares sourced, loaded and delivered to the work front.',
  },
  {
    code: '03', label: 'Crew', from: 60,
    title: 'The crew is on site.',
    division: 'Manpower & Technical Support',
    line: 'Technicians and supervisors mobilised to the job.',
  },
  {
    code: '04', label: 'Repair', from: 72,
    title: 'The fix is made and fitted.',
    division: 'Industrial Services & Fabrication',
    line: 'Fabrication, repair and installation on site.',
  },
  {
    code: '05', label: 'Restart', from: 102,
    title: 'The line runs again.',
    division: 'Operation & Maintenance',
    line: 'Handed back to production.',
  },
  {
    code: '06', label: 'Sectors', from: 120,
    title: 'Across Saudi industry.',
  },
];

export interface Panel {
  slug: string;
  verb: string;
  /** Stop name in the divisions film (src/data/film.json). */
  film: string;
  /** Ground colour token for the panel. */
  ground: 'navy' | 'paper' | 'steel' | 'concrete' | 'ink';
  /** The stop's final (real) frame: AI-generated illustration, never a real Arkan site. */
  image: string;
  imageAlt: string;
  /** Focal point for object-position / SVG slice. */
  focus: string;
}

export const panels: Panel[] = [
  {
    slug: 'operation-maintenance', verb: 'Maintain', film: 'maintain', ground: 'navy',
    image: '/divisions/film/still/maintain.webp', imageAlt: 'Illustration: a pump skid on a pipe rack at night', focus: '60% 55%',
  },
  {
    slug: 'industrial-services-fabrication', verb: 'Fabricate', film: 'fabricate', ground: 'paper',
    image: '/divisions/film/still/fabricate.webp', imageAlt: 'Illustration: a welder at a pipe spool in a workshop', focus: '65% 60%',
  },
  {
    slug: 'trading-procurement', verb: 'Supply', film: 'supply', ground: 'steel',
    image: '/divisions/film/still/supply.webp', imageAlt: 'Illustration: a forklift in a parts warehouse', focus: '60% 60%',
  },
  {
    slug: 'manpower-technical-support', verb: 'Staff', film: 'staff', ground: 'concrete',
    image: '/divisions/film/still/staff.webp', imageAlt: 'Illustration: a crew walking to a process unit', focus: '75% 60%',
  },
  {
    slug: 'logistics-supply-chain', verb: 'Move', film: 'move', ground: 'ink',
    image: '/divisions/film/still/move.webp', imageAlt: 'Illustration: a flatbed truck leaving the plant gate', focus: '60% 60%',
  },
];

export const checklist = [
  { k: 'Scope', v: 'What needs doing, and what is out of scope.' },
  { k: 'Equipment', v: 'Tag number, nameplate photo, drawing or part number.' },
  { k: 'Location', v: 'Site, plant area and access conditions.' },
  { k: 'Dates', v: 'Required-by date or the shutdown window.' },
  { k: 'Quantities', v: 'Crew size, trades, or item quantities.' },
] as const;
