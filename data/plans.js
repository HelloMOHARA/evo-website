// Plan explorer data (brief Appendix A). This is the single place prices live.
// Update a price here and it changes everywhere on the site.
// All prices are per home per month, plus VAT. null = Price on application.
//
// There is one published price list. orgTypes keeps a single entry so a second list can be
// added later if it is ever needed.

export const vatNote = 'All prices are per home per month, plus VAT.';

// Shown at the top of the pricing page. Keep it neutral: say what can move a price, without
// saying which way.
export const priceCaveat =
  'These are our standard prices, based on London. Your own price is set after a stock review: the age and condition of the homes, the size of the portfolio and where they are can all move it, up or down.';

// The homepage version. Sam, 30 September: "i also think this section takes up too much space
// on the homepage, can we make it much more concise (maybe even full width). take the key bit
// and point to the relevant places, rather than lots of writing."
//
// Same two facts as priceCaveat above - the prices shown are London standard, and yours is set
// after a stock review - in 18 words rather than 42. The detail of what moves it (age,
// condition, size, location) is on /pricing, which is one click away and is where somebody
// actually working out their own number will be. It lives here rather than in the component so
// the two versions cannot drift apart unnoticed.
export const priceCaveatShort =
  'Standard London prices. Yours is set after a stock review of your homes.';

export const orgTypes = [
  {
    id: 'standard',
    label: 'Standard',
    description: 'All landlords',
    managedTechnology: 23.0,
    plans: { home500: 25.0, home1000: 32.0, homeTrust: null },
    addons: { electrical: 19.0, gasBoiler: 18.0, communal: 6.0 },
  },
];

// Charged once per client rather than per home, so it has to be shown separately or the
// per-home figure reads as the whole bill. It is in Schedule 4 of the managed services
// agreement and a client finds out about it at contract stage otherwise.
export const clientStandingCharge = {
  amount: 400,
  label: 'Client standing charge',
  per: 'per client, per month',
  covers: 'A named account manager, a monthly KPI pack, quarterly service reviews and an annual data audit.',
};

// Communal block charge, from Schedule 4. The other half of communal reporting (the £6
// per home software fee) is a normal per-home add-on and lives in orgTypes.addons.
//
// WHY THIS IS SEPARATE. A per-home price and a per-block price cannot be added together.
// Putting "plus £100" under a per-home figure invites the reader to think every home costs
// £100 more, which is the same trap the £400 standing charge was falling into.
export const communalBlockCharge = {
  amount: 100,
  label: 'Communal reporting, per block',
  per: 'per block, per month',
  covers: 'Communal issues logged, tracked and reported against the block rather than a home.',
};

// Charged on attendance rather than monthly, so they can never sit in a running total.
// Normal in this sector, and printing them signals that EVO expects access to be arranged. Normal in this sector, and printing them
// signals that EVO expects access to be arranged.
export const visitCharges = [
  {
    label: 'Minimum visit charge',
    amount: 129,
    covers: 'Any attendance for work that is not covered by your plan.',
  },
  {
    label: 'Missed appointment or abortive visit',
    amount: 100,
    covers: 'Where access fails for a reason within your or the resident’s control.',
  },
  {
    label: 'Initial damp and mould visit',
    amount: 129,
    covers: 'Survey, moisture readings, Stage 1 treatment and a written report.',
  },
];

// Answers the obvious objection to a fixed price: fixed for how long? The cap is good
// news, so it is stated rather than buried.
export const priceReview =
  'Your price is fixed for the first 12 months. Any annual review after that is capped at CPI plus 1%, and takes effect on 1 April.';

// What housing associations in England spend on routine maintenance, per home, per year. Planned
// maintenance and major works are left out, because the plans only cover reactive repairs (Steve,
// 30 December 2026). £3.8bn across 2.944 million homes owned or managed, year to March 2025, from the
// Regulator of Social Housing's 2025 Global Accounts. Update it when the next accounts come out.
export const industryAverageSpend = 1291;
// Repairs over a plan's limit, which the savings check adds to the plan's price so the plans compare
// fairly (Steve, 30 December 2026). Home 500 leaves out both kinds, Home 1000 only the large ones,
// and Home Trust neither.
//   repairsPerYear  per home, at the industry average spend: Steve's figure. A home with a higher or
//                   lower spend is taken to have more or fewer repairs, in proportion.
//   percent, averageCost  from EVO's completed jobs in MARS: about 9,500 repairs in homes, January 2024
//                   to September 2026, each with its follow-up works, without VAT. Damp and mould, boiler
//                   replacements, roofing and voids are left out, as the plans exclude them. MARS does not
//                   link follow-up works to a repair, so these are the middle of a range: mid-size 5.1 to
//                   6.8% at £671 to £681, large 1.7 to 2.9% at £1,417 to £1,443.
export const repairsPerYear = 3;
export const midSizeRepairs = { percent: 6, averageCost: 675 };
export const largeRepairs = { percent: 2.3, averageCost: 1430 };
export const overLimitCost = (planId, spend) => {
  const repairs = (spend / industryAverageSpend) * repairsPerYear;
  const cost = ({ percent, averageCost }) => Math.round((repairs * percent * averageCost) / 100);
  const large = cost(largeRepairs);
  return { home500: cost(midSizeRepairs) + large, home1000: large }[planId] ?? 0;
};
export const industryAverageSource =
  'Industry average: housing associations in England, 2024/25, based on the Regulator of Social Housing’s 2025 Global Accounts. This is the routine maintenance figure. Planned maintenance and major works are not included.';

export const defaultOrgType = 'standard';

export const plans = [
  {
    id: 'home500',
    name: 'Home 500',
    threshold: 500,
    thresholdLabel: 'Up to £500 + VAT per repair',
    coverage: 'Covers 85% to 90% of reactive repairs',
    tag: 'Entry level',
    summary: 'Our entry-level plan, for day-to-day repairs up to £500 plus VAT each.',
    short: 'Our entry-level plan. Lower-value, high-volume day-to-day repairs.',
    description:
      'Our entry-level reactive repairs and maintenance plan, covering a wide range of day-to-day repairs up to £500 plus VAT per repair. Covers heating, plumbing, drainage, electrical, locksmith, carpentry, tiling, windows, flooring and decorating repairs, and general household fixture maintenance.',
  },
  {
    id: 'home1000',
    name: 'Home 1000',
    threshold: 1000,
    thresholdLabel: 'Up to £1,000 + VAT per repair',
    coverage: 'Covers 90% to 95% of reactive repairs',
    tag: 'Most popular',
    summary:
      'Our most popular plan, for a wider range of repairs up to £1,000 plus VAT each, including selected replacements where a repair is not viable.',
    short:
      'Our most popular plan. A broader mix of reactive works, including selected replacements where repair is not viable.',
    description:
      'Our most popular plan. An enhanced reactive repairs and maintenance service covering a wider range of repairs up to £1,000 plus VAT per repair. Covers the same categories, plus selected replacements where repair is not viable.',
  },
  {
    id: 'homeTrust',
    name: 'Home Trust',
    threshold: 2500,
    thresholdLabel: 'Up to £2,500 + VAT per repair',
    coverage: 'Covers 95% to 99% of reactive repairs',
    tag: 'New build and BTR',
    summary: 'Designed for new-build and Build to Rent homes, for repairs up to £2,500 plus VAT each.',
    short: 'Designed for new-build and Build to Rent. The fewest exceptions.',
    description:
      'Designed for new-build developments and Build to Rent portfolios. Because these homes have newer systems, fixtures and infrastructure, Home Trust covers everything within scope up to £2,500 plus VAT per repair (total labour and materials), without the layered thresholds or exclusions that older stock needs.',
    priceLabel: 'POA',
  },
];

export const managedTechnologyFeatures = [
  {
    group: 'Platform features',
    items: [
      'EVO MARS platform, in the cloud',
      'Secure document storage, 2GB per home',
      'Repair and compliance service history',
      'Smart key exchange',
      'Automated SMS notifications',
      'Dynamic appointment scheduling',
      'Remote video triage',
    ],
  },
  {
    group: 'Resident support',
    items: [
      { text: 'Dedicated helpdesk, Monday to Friday 8am to 5pm' },
      'EVO Living App (iOS and Android)',
      '24/7 home emergency response',
    ],
  },
  {
    group: 'Platform and support',
    items: ['Access to accredited tradespeople', 'Warranty on jobs', 'Access to a highly qualified team'],
  },
];

export const commonToAllPlans =
  'Repairs are resident-reported, reactive and like-for-like. Excluded: major renewals and component replacements, structural repairs, full installations, boiler replacements, rewires, roofing works, damp and mould remediation, and planned investment programmes.';

// From the EVO pricing PDF, December 2026. Home 1000 and Home Trust cover everything on the
// list. Home 500 leaves out the repairs in notInHome500 below.
export const planScope = [
  {
    category: 'Heating repairs',
    items: [
      'Radiator valves and adjustments',
      'Radiator bleeding and system balancing',
      'Circulating pump repairs',
      'Electric cylinder and water heater elements',
      'Panel heater and storage heater repairs',
      'Minor heating pipework repairs',
      'Heating system pressure issues',
      'Motorised valve repairs or replacements',
      'Thermostat and programmer replacements',
      'Expansion vessel replacement (accessible units)',
      'Heating pipework repairs up to 10 metres',
      'Replacement of standard room thermostats and heating timers',
      'Replacement of heating control valves',
      'Repair or replacement of heating valve motors',
      'Advanced heating system fault diagnosis',
      'Repairs to accessible heating pipework',
    ],
  },
  {
    category: 'Plumbing and drainage',
    items: [
      'Locating and repairing minor leaks',
      'Tap repairs and replacements',
      'Shower valve and shower component repairs',
      'Silicone seal replacement around sanitary fittings',
      'Bath panel repairs or replacement',
      'Waste pipe and trap repairs',
      'Toilet mechanism repairs',
      'Isolation valve installation or replacement',
      'Internal drain blockage clearance',
      'Replacement of internal pipework where accessible',
      'Full toilet replacement where repair is not viable',
      'Internal waste pipe repairs',
      'Shower screen replacement',
      'Larger reinstatement works following leaks',
      'Replacement of standard bathroom basin and pedestal',
      'Replacement of float valves in internal water storage tanks',
    ],
  },
  {
    category: 'Electrical repairs',
    items: [
      'Light fittings, switches and socket faceplates',
      'Fused spurs, dimmers and pull cords',
      'Bathroom extractor fans',
      'Faulty circuit breakers (MCBs)',
      'Electrical fault diagnosis',
      'Electric shower repairs',
      'Smoke and heat alarm replacement',
      'Minor electrical component replacements',
      'Replacement of RCD safety switches within existing consumer units',
      'Electrical fault finding and diagnostics',
      'Minor remedial wiring repairs',
      'Replacement of damaged spur wiring to fixed appliances',
      'Replacement of electric showers',
      'Replacement of standard kitchen extractor fans',
    ],
  },
  {
    category: 'Locksmith and door hardware',
    items: [
      'Yale cylinders and mortice locks',
      'Door alignment and locking adjustments',
      'Replacement of faulty door handles or locking components',
      'Forced entry where locks fail due to wear and tear',
    ],
  },
  {
    category: 'Carpentry',
    items: [
      'Kitchen unit repairs and adjustments',
      'Worktop resealing',
      'Internal door hardware repairs',
      'Securing skirting boards and bannisters',
      'Loft hatch repairs',
      'Replacement of standard hollow-core internal doors',
      'Replacement of standard kitchen cabinet doors',
      'Partial replacement of standard laminate worktops',
    ],
  },
  {
    category: 'Tiling',
    items: [
      'Replacing loose or damaged tiles',
      'Re-grouting and resealing tiled areas',
      'Silicone seal replacement',
      'Replacement of tiles with Aqua boards or UPVC in wet areas only, including ledges',
    ],
  },
  {
    category: 'Windows',
    items: [
      'Window hinge and handle replacement',
      'Trickle vent repairs',
      'Locking mechanism adjustments',
      'Minor glazing seal replacement',
      'Replacement of standard window restrictors',
      'Broader adjustment and realignment work',
    ],
  },
  {
    category: 'Flooring',
    items: [
      'Vinyl or laminate flooring repairs',
      'Replacement of threshold strips and trims',
      'Minor floorboard repairs',
      'Broader reinstatement allowance following leak damage',
      'Localised accessible subfloor repairs',
    ],
  },
  {
    category: 'Decorating',
    items: [
      'Localised decoration following repairs or leaks',
      'Stain blocking and patch painting',
      'Making good after maintenance works',
      'Broader reinstatement following internal leak damage',
    ],
  },
];

// Marked with a cross for Home 500 in the EVO pricing PDF, and a tick for the other two plans.
export const notInHome500 = [
  'Heating pipework repairs up to 10 metres',
  'Replacement of standard room thermostats and heating timers',
  'Replacement of heating control valves',
  'Repair or replacement of heating valve motors',
  'Advanced heating system fault diagnosis',
  'Repairs to accessible heating pipework',
  'Full toilet replacement where repair is not viable',
  'Internal waste pipe repairs',
  'Shower screen replacement',
  'Larger reinstatement works following leaks',
  'Replacement of standard bathroom basin and pedestal',
  'Replacement of float valves in internal water storage tanks',
  'Minor electrical component replacements',
  'Replacement of RCD safety switches within existing consumer units',
  'Electrical fault finding and diagnostics',
  'Minor remedial wiring repairs',
  'Replacement of damaged spur wiring to fixed appliances',
  'Replacement of electric showers',
  'Replacement of standard kitchen extractor fans',
  'Replacement of standard hollow-core internal doors',
  'Replacement of standard kitchen cabinet doors',
  'Partial replacement of standard laminate worktops',
  'Replacement of tiles with Aqua boards or UPVC in wet areas only, including ledges',
  'Replacement of standard window restrictors',
  'Broader adjustment and realignment work',
  'Broader reinstatement allowance following leak damage',
  'Localised accessible subfloor repairs',
  'Broader reinstatement following internal leak damage',
];

// The repairs a plan covers and leaves out, by category.
export const scopeFor = (planId) =>
  planScope.map(({ category, items }) => {
    const out = planId === 'home500' ? items.filter((i) => notInHome500.includes(i)) : [];
    return { category, covered: items.filter((i) => !out.includes(i)), notCovered: out };
  });

// EVERYTHING EVO DOES BEYOND A REACTIVE REPAIR, IN ONE PLACE.
//
// Sam, 30 September: "we also need somewhere on a homepage to point to all the additional work
// we do. at the moment it is buried on the how it works page, but a mention of it from the
// homepage, and pricing page, to show the full suite of additional works we can help with
// would be useful."
//
// These two lists used to be typed into app/how-it-works/page.jsx and nowhere else, which is
// why they were buried: there was no way to mention them anywhere else without copying them,
// and a copied list is one that goes out of date on every page but the one somebody remembers
// to edit. They live here now and three pages read them.
//
// THE SPLIT MATTERS MORE THAN THE ITEMS. One group has a published monthly price and goes on
// the same invoice as the plan; the other is quoted before anything starts. Presenting them as
// one undifferentiated list of "other services" is what makes a reader suspect the fixed price
// is not really fixed - the honest answer is that there are two different things here and the
// difference is exactly how you pay for them.

export const priceAddOns = [
  {
    id: 'electrical',
    what: 'Electrical Compliance Cover',
    sub: 'EICRs and statutory inspection of the fixed installation, to BS 7671. Minimum three-year term.',
  },
  {
    id: 'gasBoiler',
    what: 'Gas Boiler Cover',
    sub: 'Annual service, safety certification and breakdown cover on the boiler itself.',
  },
  {
    id: 'communal',
    what: 'Communal reporting for blocks',
    sub: 'Residents report communal issues in the same app, tracked against the block rather than a home.',
  },
];

export const variableWorks = [
  {
    what: 'Any repair above your plan threshold',
    sub: 'Scoped and quoted before anything starts, and only done with your approval.',
  },
  {
    what: 'Communal areas and plant',
    sub: 'Reactive and planned. Lifts, plant rooms, amenity space, car parks and roofs.',
  },
  { what: 'Voids', sub: 'Turnaround works between tenancies, on the same trades network and the same record.' },
  {
    what: 'Capital and retrofit works',
    sub: 'Defined projects, scoped and scheduled, evidenced the same way a repair is.',
  },
  {
    what: 'Insurance works',
    sub: 'Escape of water, fire and impact damage, managed alongside the reactive service.',
  },
  { what: 'Damp and mould', sub: 'Charged separately from the repair plans.' },
];

export const addons = [
  {
    id: 'electrical',
    icon: 'bolt',
    name: 'Electrical Compliance Cover',
    summary: 'Inspection, testing and certification, managed for you.',
    note: 'Minimum three-year term.',
    intro:
      'A fully managed electrical compliance service to help housing providers keep homes safe, meet regulatory requirements and see the position across their whole portfolio. Inspection, testing, certification and reporting come together in one digitally managed service, with complete audit trails and real-time compliance visibility.',
    includes: [
      'Electrical Installation Condition Reports (EICRs)',
      'Portable Appliance Testing (PAT)',
      'Smoke and heat alarm testing',
      'Visual electrical safety inspections',
      'Remedial works and follow-on actions (quoted separately)',
      'Compliance reporting and certification',
    ],
    detail: [
      {
        title: 'Service parameters',
        body: 'Statutory inspection, testing and certification for residential rental properties, covering the fixed electrical installation and associated safety devices. Carried out to BS 7671 (IET Wiring Regulations) and relevant statutory requirements, including the Electrical Safety Standards in the Private Rented Sector (England) Regulations 2020 where applicable. Minimum three-year term unless otherwise agreed in writing. Remedial works identified during inspection are not included unless separately authorised.',
      },
      {
        title: 'EICR',
        items: [
          'Full inspection and testing of the fixed installation',
          'Verification of earthing and bonding',
          'Inspection of consumer units, protective devices and circuit integrity',
          'Defects classified under BS 7671 (C1, C2, C3, FI)',
          'Formal EICR issued',
          'Digital certification for landlord and regulatory records',
        ],
      },
      {
        title: 'PAT',
        items: [
          'Visual inspection of landlord-supplied portable appliances',
          'Earth continuity, insulation resistance and polarity testing where applicable',
          'Pass/fail labelling',
          'Asset register and certification report',
        ],
      },
      {
        title: 'Smoke and heat alarm testing',
        items: [
          'Functional testing of installed smoke alarms and heat detectors',
          'Verification of correct positioning',
          'Battery check and replacement where applicable (standard batteries only)',
          'Confirmation of interlinking where installed',
        ],
      },
      {
        title: 'Visual electrical safety inspection',
        items: [
          'Sockets, switches and accessible wiring',
          'Signs of overheating, damage or deterioration',
          'Exposed cabling and containment where accessible',
          'Reporting of safety concerns needing further investigation',
        ],
      },
      {
        title: 'Reporting and certification',
        items: [
          'Certification to current regulatory requirements',
          'Digital copies for landlord records',
          'Advisory notes for non-compliance or recommended improvements',
          'Remedial quotation on request where C1 or C2 defects are found',
        ],
      },
      {
        title: 'Standard exclusions',
        items: [
          'Remedial repair works unless separately authorised',
          'Consumer unit upgrades or replacements',
          'Full or partial rewires',
          'Replacement of fixed wiring accessories unless agreed separately',
          'Attendance for Distribution Network Operator (DNO) issues',
          'Testing of tenant-owned appliances',
          'Works needing specialist access equipment beyond standard safe access',
        ],
      },
    ],
  },
  {
    id: 'communal',
    icon: 'building',
    name: 'Communal reporting',
    summary: 'Residents report issues in shared areas through the same app.',
    note: 'Charged in two parts: per home for the software, and per block.',
    intro:
      'Residents report communal issues (lighting, doors, lifts, bin stores, grounds) in the same app they use for their own home, and those reports are tracked and evidenced against the block rather than against a tenancy. Block managers and housing officers see the position for the whole building in one place.',
    includes: [
      'Residents report communal issues themselves, in the EVO Living App',
      'Reports tracked against the block, not against a home',
      'Photographs, timestamps and job history on every communal report',
      'Block-level reporting alongside your home-level reporting',
      'Repairs to communal areas quoted as variable works before they start',
    ],
    detail: [
      {
        title: 'How the charge works',
        body: 'The software fee is charged per home per month, alongside your plan. The block standing charge is charged per block per month and is not a per-home cost. Communal repairs themselves are quoted and approved before any work starts.',
      },
    ],
  },
  {
    id: 'gasBoiler',
    icon: 'flame',
    name: 'Gas Boiler Cover',
    summary: 'Annual service, safety certificate and breakdown repairs.',
    note: null,
    intro:
      'A fully managed service to keep heating systems safe, compliant and working throughout the year, with complete visibility across servicing, repairs and compliance, supported by real-time reporting and full audit trails.',
    includes: [
      'Annual gas safety inspection',
      'Annual boiler service',
      'Boiler breakdown repairs (parts and labour included)',
      'Basic boiler controls',
      'Standard flue and associated components',
      'Compliance reporting and certification',
      'Resident appointment management',
    ],
    detail: [
      {
        title: 'Service parameters',
        body: 'Protection against unexpected boiler breakdown, and statutory compliance through annual servicing and safety certification. Covers the specified domestic gas boiler at the registered address and its directly associated components. Repairs are subject to economic viability and manufacturer guidance.',
      },
      {
        title: 'Annual gas safety inspection',
        items: [
          'Annual Landlord Gas Safety Record (CP12), in line with the Gas Safety Regulations',
          'Inspection of boiler, gas supply and flue integrity',
          'Safety device and tightness testing where required',
          'Visual inspection of accessible gas pipework',
        ],
      },
      {
        title: 'Annual boiler service',
        items: [
          'Inspection and cleaning of accessible burner components',
          'Heat exchanger inspection (where accessible)',
          'Flue gas analysis and combustion testing',
          'Condensate trap inspection and cleaning',
          'Expansion vessel pressure test (where accessible)',
          'System pressure and control checks',
        ],
      },
      {
        title: 'Boiler breakdown repairs (parts and labour included)',
        items: [
          'Printed circuit board (PCB)',
          'Gas valve',
          'Fan assembly',
          'Diverter valve',
          'Pressure relief valve',
          'Thermistors and sensors',
          'Ignition leads and electrodes',
          'Flow switches and internal pump (where integral)',
          'Air pressure switches',
          'Heat exchanger (subject to economic viability)',
        ],
      },
      {
        title: 'Basic boiler controls',
        items: [
          'Replacement of standard (non-smart) room thermostat',
          'Replacement of mechanical or digital programmer',
          'Replacement of boiler-mounted time clocks',
          'Resetting and recommissioning after breakdown',
        ],
      },
      {
        title: 'Standard flue and associated components',
        items: [
          'Repair or replacement of standard horizontal flue sections',
          'Flue brackets and supports',
          'Accessible flue seals',
          'Minor repositioning for safe operation (within safe access limits)',
        ],
      },
      {
        title: 'Standard exclusions',
        items: [
          'Full boiler replacement',
          'Heating system redesign or conversion',
          'Radiators and radiator valves',
          'Pipework beyond the immediate boiler connections',
          'Underfloor heating',
          'Power flushing and sludge-related damage',
          'External gas supply pipework',
          'Smart heating upgrades',
          'Faults that existed before cover started',
        ],
      },
    ],
  },
];

export const pricingFaqs = [
  {
    q: 'What counts as a repair "within the plan"?',
    a: 'A resident-reported reactive repair whose total labour and materials cost is under your plan threshold.',
  },
  {
    q: 'What happens if a repair costs more than the threshold?',
    a: 'We scope and quote it before any work starts, and it only goes ahead with your approval.',
  },
  {
    q: 'Is there a limit on the number of repairs?',
    a: 'No. The monthly fee is the same however many repairs are reported within your plan.',
  },
  { q: 'Can we change plan later?', a: 'Yes. You can upgrade your plan at any time.' },
  {
    q: 'Is damp and mould included?',
    a: 'No. It is charged separately. The initial visit is £129 plus VAT, and any further work is quoted for your approval.',
    link: { href: '/compliance/regulatory#damp-and-mould', label: 'Damp and mould' },
  },
];

// The page address for each plan and optional cover, under /pricing.
export const coverSlugs = {
  home500: 'home-500',
  home1000: 'home-1000',
  homeTrust: 'home-trust',
  electrical: 'electrical-compliance',
  gasBoiler: 'gas-boiler',
  communal: 'communal-reporting',
};
export const coverPath = (id) => `/pricing/${coverSlugs[id]}`;

// Helpers
export function getOrgType(id) {
  return orgTypes.find((t) => t.id === id) || orgTypes.find((t) => t.id === defaultOrgType);
}

export function formatPrice(n) {
  return `£${n.toFixed(2)}`;
}

// Combined price per home per month (Managed Technology + plan). null for POA.
export function combinedPrice(typeId, planId) {
  const t = getOrgType(typeId);
  const p = t.plans[planId];
  return p == null ? null : t.managedTechnology + p;
}
