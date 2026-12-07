/**
 * THE APPROVED BUSINESS SCOPE — the five divisions and their twenty services.
 *
 * Service names are fixed by the client brief and must not be altered.
 * Surrounding copy describes *what the service is and how it is delivered*.
 * It deliberately contains no history, no years, no client names, no
 * certifications, no project counts, no statistics and no equipment claims.
 */

export interface Service {
  slug: string;
  /** Approved service name. Do not edit. */
  name: string;
  /** One sentence defining the service. */
  definition: string;
  /** What the work typically covers. Descriptive, never a track record. */
  covers: string[];
}

export interface Division {
  slug: string;
  index: string;
  /** Approved division name. Do not edit. */
  name: string;
  /** Short name for navigation and tight layouts. */
  short: string;
  /** Three-or-four word positioning line. */
  tag: string;
  /** The hour this division owns on the plant's 24-hour clock. */
  hour: string;
  /** Verb that opens the division's story. */
  verb: string;
  /** Display lede — the single idea the division sells. */
  lede: string;
  /** Two paragraphs of division overview. */
  body: string[];
  /** How a client typically starts with this division. */
  engage: string;
  /** Identifier for the division's signature SVG schematic. */
  motif: 'rotor' | 'weld' | 'inventory' | 'crew' | 'route';
  services: Service[];
}

export const divisions: Division[] = [
  {
    slug: 'operation-maintenance',
    index: '01',
    name: 'Operation & Maintenance',
    short: 'O&M',
    tag: 'Keeping the plant running',
    hour: '03:00',
    verb: 'Sustain',
    lede: 'A plant is judged on the hours it runs, not the hours it is worked on.',
    body: [
      'Operation and maintenance is the discipline of keeping industrial assets available. It is planned work carried out on a schedule, and unplanned work carried out at speed — and the quality of a maintenance partner shows in how little difference there is between the two.',
      'Arkan Saudi works across the mechanical and electrical scope of an operating facility: rotating and static equipment, electrical distribution and control systems within the approved scope. Work is planned around the production calendar, executed against written procedures, and handed back with the asset documented.',
    ],
    engage:
      'Tell us the asset or area, and the scope it needs. The scope is written down before any work is agreed.',
    motif: 'rotor',
    services: [
      {
        slug: 'industrial-plant-maintenance',
        name: 'Industrial plant maintenance',
        definition:
          'Day-to-day upkeep of an operating facility, so that production is interrupted by plan rather than by failure.',
        covers: [
          'Routine inspection rounds and condition reporting',
          'Lubrication, alignment, cleaning and adjustment regimes',
          'Minor repairs executed without taking the line down',
          'Maintenance records kept against each asset',
        ],
      },
      {
        slug: 'mechanical-and-electrical-maintenance',
        name: 'Mechanical and electrical maintenance',
        definition:
          'Trade-level maintenance across both disciplines, under one scope of work and one point of accountability.',
        covers: [
          'Pumps, compressors, fans, gearboxes and drive trains',
          'Piping, valves, supports and static equipment',
          'Motors, panels, cabling, lighting and distribution',
          'Instrumentation support and control-loop assistance',
        ],
      },
      {
        slug: 'preventive-and-corrective-maintenance',
        name: 'Preventive and corrective maintenance',
        definition:
          'Interventions on a fixed interval to stop failures happening, and a rapid response when one does.',
        covers: [
          'Interval-based and running-hour-based task plans',
          'Inspection findings converted into scheduled work',
          'Fault diagnosis, repair and return to service',
          'Post-repair reporting with the cause recorded',
        ],
      },
      {
        slug: 'shutdown-and-turnaround-support',
        name: 'Shutdown and turnaround support',
        definition:
          'Concentrated execution during the short window when a unit is down and every hour is costed.',
        covers: [
          'Pre-shutdown planning, scope freeze and work packs',
          'Mobilised crews working to a sequenced schedule',
          'Dismantling, overhaul, replacement and reinstatement',
          'Punch-listing, reinstatement checks and start-up support',
        ],
      },
    ],
  },
  {
    slug: 'industrial-services-fabrication',
    index: '02',
    name: 'Industrial Services & Fabrication',
    short: 'Fabrication',
    tag: 'Made, repaired, installed',
    hour: '09:00',
    verb: 'Fabricate',
    lede: 'When the part does not exist, or no longer fits, it is made.',
    body: [
      'Fabrication closes the gap between what a plant was built with and what it needs now. Equipment is modified, structures are extended, worn assemblies are rebuilt rather than replaced, and bespoke items are produced to drawing.',
      'The work spans cutting, forming, welding, assembly and finishing in steel and other metals, followed by installation on site. Marking and engraving work completes the chain: components leave identified, traceable and ready for the asset register.',
    ],
    engage:
      'Send a drawing, a sample, a photograph or a measurement set — the scope is confirmed before any metal is cut.',
    motif: 'weld',
    services: [
      {
        slug: 'steel-and-metal-fabrication',
        name: 'Steel and metal fabrication',
        definition:
          'Making structures and components in steel and other metals, to drawing or to sample.',
        covers: [
          'Cutting, forming, rolling and machining',
          'Welded structures, frames, platforms and supports',
          'Plate work, sections, brackets and guards',
          'Surface preparation, coating and finishing',
        ],
      },
      {
        slug: 'equipment-repair-and-modification',
        name: 'Equipment repair and modification',
        definition:
          'Restoring equipment to service, or changing it so it does a job it was not originally built for.',
        covers: [
          'Strip-down, inspection and condition assessment',
          'Component rebuild, replacement and reassembly',
          'Design changes to suit a revised duty or layout',
          'Functional checks before handover',
        ],
      },
      {
        slug: 'industrial-installation',
        name: 'Industrial installation',
        definition:
          'Placing, aligning, connecting and commissioning equipment and structures on site.',
        covers: [
          'Setting out, foundations interface and positioning',
          'Mechanical alignment and fixing',
          'Pipework, ducting and service connections',
          'Pre-commissioning checks and handover documentation',
        ],
      },
      {
        slug: 'valve-marking-and-engraving',
        name: 'Valve marking and engraving',
        definition:
          'Permanent identification of valves and components so they can be found, isolated and audited.',
        covers: [
          'Tag numbers, service duty and line references',
          'Engraved plates, stamped marks and fixed labels',
          'Marking schemes aligned to the asset register',
          'Durable finishes suited to plant conditions',
        ],
      },
    ],
  },
  {
    slug: 'trading-procurement',
    index: '03',
    name: 'Industrial Trading & Procurement',
    short: 'Procurement',
    tag: 'Sourced and delivered',
    hour: '11:00',
    verb: 'Source',
    lede: 'The part is rarely the problem. Finding it in time usually is.',
    body: [
      'Procurement for an operating plant is a search problem under a deadline. The item has to be identified from a tag, a drawing, a worn component or a part number that has been superseded twice — and then found at a price and a lead time that the shutdown window can absorb.',
      'Arkan Saudi sources spare parts, equipment, tooling and consumables through original manufacturers and the international supply market, and presents the options with the trade-offs visible: original versus equivalent, stocked versus made to order, air versus surface.',
    ],
    engage:
      'A tag number, a photograph or a nameplate is enough to begin. Pricing and lead time are confirmed in writing.',
    motif: 'inventory',
    services: [
      {
        slug: 'industrial-spare-parts',
        name: 'Industrial spare parts',
        definition:
          'Identifying and supplying the replacement components an operating plant consumes.',
        covers: [
          'Rotating and static equipment spares',
          'Seals, bearings, gaskets, fasteners and wear parts',
          'Identification from tag, drawing or worn sample',
          'Equivalents proposed where an original is obsolete',
        ],
      },
      {
        slug: 'electrical-and-mechanical-equipment',
        name: 'Electrical and mechanical equipment',
        definition:
          'Supply of complete items of plant, from unit equipment to distribution hardware.',
        covers: [
          'Motors, drives, pumps, valves and actuators',
          'Panels, switchgear, cable and protection devices',
          'Specification review against the installed duty',
          'Documentation and certificates passed through with the goods',
        ],
      },
      {
        slug: 'tools-and-consumables',
        name: 'Tools and consumables',
        definition:
          'The repeat-order items that keep a maintenance team working.',
        covers: [
          'Hand tools, power tools and specialist tooling',
          'Welding consumables, abrasives and chemicals',
          'Safety consumables and workshop supplies',
          'Call-off arrangements for predictable demand',
        ],
      },
      {
        slug: 'oem-and-international-sourcing',
        name: 'OEM and international sourcing',
        definition:
          'Reaching original manufacturers and overseas suppliers when the item is not available locally.',
        covers: [
          'Original-manufacturer enquiries and quotations',
          'International supplier search for obsolete items',
          'Import coordination, documentation and routing',
          'Lead-time options presented against cost',
        ],
      },
    ],
  },
  {
    slug: 'manpower-technical-support',
    index: '04',
    name: 'Manpower & Technical Support',
    short: 'Manpower',
    tag: 'Crews on site',
    hour: '06:00',
    verb: 'Mobilise',
    lede: 'Scope is only ever as real as the people standing in front of it.',
    body: [
      'Industrial workload is not flat. A turnaround needs five times the crew for three weeks; a project needs a specific trade for four months; a maintenance department needs cover that does not become permanent headcount.',
      'Arkan Saudi supplies skilled and unskilled personnel, technicians and supervisors, either embedded into a client team or working as a supervised unit under a defined scope. Requirements are matched by trade, by level and by the conditions of the site.',
    ],
    engage:
      'Describe the trades, the numbers, the duration and the site conditions. Mobilisation planning follows from that.',
    motif: 'crew',
    services: [
      {
        slug: 'skilled-and-unskilled-manpower',
        name: 'Skilled and unskilled manpower',
        definition:
          'Personnel supplied by trade and by level, for the period the work requires.',
        covers: [
          'Trade-matched skilled personnel',
          'General and support labour',
          'Requirements defined by scope, duration and site',
          'Scalable numbers across the life of a job',
        ],
      },
      {
        slug: 'technicians-and-supervisors',
        name: 'Technicians and supervisors',
        definition:
          'Technical and supervisory personnel who can hold a scope, not only fill a slot.',
        covers: [
          'Mechanical, electrical and multi-discipline technicians',
          'Site supervisors and work-front leads',
          'Interface with the client planning and permit system',
          'Daily progress and quality reporting',
        ],
      },
      {
        slug: 'shutdown-manpower',
        name: 'Shutdown manpower',
        definition:
          'Surge crews mobilised for the compressed duration of a shutdown or turnaround.',
        covers: [
          'Crews built to the shutdown schedule',
          'Shift patterns covering the full window',
          'Rapid mobilisation and demobilisation',
          'Supervision carried into every shift',
        ],
      },
      {
        slug: 'project-based-workforce-solutions',
        name: 'Project-based workforce solutions',
        definition:
          'A workforce assembled, supervised and managed around a single project scope.',
        covers: [
          'Team structure designed around the deliverable',
          'Single point of accountability for the crew',
          'Workforce scaled across project phases',
          'Demobilisation planned from the start',
        ],
      },
    ],
  },
  {
    slug: 'logistics-supply-chain',
    index: '05',
    name: 'Logistics & Supply Chain',
    short: 'Logistics',
    tag: 'Moved to the work front',
    hour: '17:00',
    verb: 'Move',
    lede: 'A part in a warehouse is not a part. It becomes one at the work front.',
    body: [
      'Industrial logistics is the last and least forgiving link. The goods are heavy, the sites are restricted, the access is permitted, and the delivery window is usually the one set by a crane that is already booked.',
      'Arkan Saudi moves industrial goods to and between sites, coordinates handling at both ends, and carries the paperwork that gate security will ask for. Delivery is planned to the point of use, not to the gate.',
    ],
    engage:
      'Give the origin, the destination, the dimensions and the date required. Routing and handling are planned around the constraint.',
    motif: 'route',
    services: [
      {
        slug: 'industrial-transportation',
        name: 'Industrial transportation',
        definition:
          'Road movement of industrial goods, equipment and materials.',
        covers: [
          'Vehicle type matched to load and access',
          'Routing planned around site restrictions',
          'Securing, protection and load integrity',
          'Scheduled against the receiving window',
        ],
      },
      {
        slug: 'door-to-door-delivery',
        name: 'Door-to-door delivery',
        definition:
          'A single movement from origin to final point of use, with the handovers managed in between.',
        covers: [
          'Collection arranged at the supplier',
          'Transfer points coordinated as one chain',
          'Delivery to the work front rather than the gate',
          'Proof of delivery returned with the job',
        ],
      },
      {
        slug: 'equipment-and-material-handling-coordination',
        name: 'Equipment and material handling coordination',
        definition:
          'Planning and sequencing the lift, the load and the set-down at both ends of a movement.',
        covers: [
          'Handling method agreed before arrival',
          'Lifting and access requirements identified early',
          'Sequencing with site permits and work fronts',
          'Set-down, storage and staging on site',
        ],
      },
      {
        slug: 'b2b-logistics-solutions',
        name: 'B2B logistics solutions',
        definition:
          'Recurring logistics arrangements built around a client’s own operating rhythm.',
        covers: [
          'Regular routes and standing collection schedules',
          'Consolidated movements across suppliers',
          'Documentation handled as part of the service',
          'Single contact across all movements',
        ],
      },
    ],
  },
];

export const allServices = divisions.flatMap((d) =>
  d.services.map((s) => ({ ...s, division: d })),
);

export const serviceCount = allServices.length;

export function getDivision(slug: string) {
  return divisions.find((d) => d.slug === slug);
}
