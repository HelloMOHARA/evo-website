// The EVO board and team, in the order Steve asked for in December 2026.
//
// `photo` is the picture the page shows; null shows the person's initials instead.
// `file` and `source` are used by tools/fetch-team-photos.sh and tools/link-team-photos.mjs.
// Files ending -grey are the same photographs with the background replaced by plain light grey
// (--grey-100, as behind the initials) and cropped to a similar head size. The originals are kept
// beside them (Jane, 31 December 2026).
// `bio` is the biography on the back of a board member's card. Staff do not have one. `tbc` shows a yellow tag until it is confirmed.

export const board = [
  {
    name: 'Mark Iandoli',
    role: 'COO and Founder',
    photo: '/images/team/mark-iandoli-grey.webp', file: 'mark-iandoli-grey.webp',
    source: 'https://evo-pm.com/media/e42igqme/evo_mark_i.jpg',
    bio: "Mark has spent more than twenty-five years in UK property maintenance and repairs, and has been a portfolio landlord for much of it. He founded EVO to give residents, landlords and good contractors a better way to manage repairs, and he runs its service operations, from contract rollout to delivery and performance. He has been involved in more than 12,500 jobs since 2013.",
  },
  {
    name: 'Steve Norris',
    role: 'Chairman',
    photo: '/images/team/steve-norris.jpg', file: 'steve-norris.jpg',
    source: 'https://evo-pm.com/media/3wlb5pnf/evo_steve_n.jpg',
    bio: "Steve Norris has spent his career where government, infrastructure and property meet. He was a government transport minister from 1992 to 1996, has served on the board of Transport for London, and has chaired businesses across property, transport and infrastructure, including Soho Estates and Driver Group plc. He is a Fellow of the Royal Institution of Chartered Surveyors. He chairs EVO's board.",
  },
  {
    name: 'Steven Rae',
    role: 'CEO',
    photo: '/images/team/steven-rae-grey.webp', file: 'steven-rae-grey.webp',
    source: 'https://evo-pm.com/media/ud3b0bcx/sgr-bio-pic.png',
    bio: "Steven built STC Energy, an energy software business, over twenty-two years and sold it to Inspired Energy PLC, an AIM-quoted company. He joined EVO in October 2021 and leads its strategy, architecture and growth roadmap, including the software behind the EVO service.",
  },
  {
    name: 'Sam Roden',
    role: 'Non-Executive Director',
    photo: '/images/team/sam-roden-grey.webp', file: 'sam-roden-grey.webp',
    source: null,
    bio: "Sam Roden is CEO of Storm Property Group, a developer and principal contractor delivering supported living and affordable housing. He founded Storm Housing Group, a Registered Provider he built from scratch and sold to the St Philips Group in 2025, and remains its chief executive. His background is in property, development finance and funding structures, and he has spent years on the landlord's side of a repairs contract.",
  },
  {
    name: 'Tim Marchant',
    role: 'Non-Executive Director',
    photo: '/images/team/tim-marchant-grey.webp', file: 'tim-marchant-grey.webp',
    source: 'https://evo-pm.com/media/y22j5cbq/tim-marchant.png',
    bio: "Tim is a General Partner at Moscar Capital and has spent more than fifteen years in venture and growth finance, on boards through successive funding rounds. He represents EVO's investors on the board and covers its governance, funding and financial reporting.",
  },
];

// Names, job titles and departments follow the EVO organisation chart of 25 November 2026,
// with later changes from Jane (31 December 2026).
export const departments = [
  {
    name: 'Central services',
    people: [
      {
        name: 'Fiona Atkins',
        role: 'Business Development Director',
        photo: null,
        tbc: 'photo',
      },
      {
        name: 'Stene Jacobs',
        role: 'Operations Manager',
        photo: null,
        tbc: 'photo',
      },
      {
        name: 'Ricky Akin',
        role: 'Contracts Manager',
        photo: null,
        tbc: 'photo',
      },
      {
        name: 'Jane Gordon',
        role: 'Marketing Manager',
        photo: null,
        tbc: 'photo',
      },
      {
        name: 'Emily King',
        role: 'Accounts Lead',
        photo: '/images/team/emily-king.jpg', file: 'emily-king.jpg',
        source: 'https://evo-pm.com/media/ryzlm0sj/emily-king.jpg',
      },
      {
        name: 'Anna Caneo',
        role: 'Office Manager',
        photo: null,
        tbc: 'photo',
      },
    ],
  },
  {
    name: 'Reactive repairs',
    people: [
      {
        name: 'Kerrie Donohue',
        role: 'Reactive Repairs Manager',
        photo: '/images/team/kerrie-donohue-grey.webp', file: 'kerrie-donohue-grey.webp',
        source: 'https://evo-pm.com/media/kgadmfpp/kerrie-donohue.jpg',
      },
      {
        name: 'Danielle Goldsbrough',
        role: 'Helpdesk Team',
        photo: '/images/team/danielle-goldsbrough-grey.webp', file: 'danielle-goldsbrough-grey.webp',
        source: 'https://evo-pm.com/media/kwffcnyn/danielle-goldsbrough.jpg',
      },
      {
        name: 'Rebecca Hawkes',
        role: 'Helpdesk Team',
        photo: '/images/team/rebecca-hawkes-grey.webp', file: 'rebecca-hawkes-grey.webp',
        source: 'https://evo-pm.com/media/d44n4rno/rebecca-hawkes.jpg',
      },
      {
        name: 'Marianna Gomez',
        role: 'Helpdesk Team',
        photo: '/images/team/marianna-gomez-grey.webp', file: 'marianna-gomez-grey.webp',
        source: 'https://evo-pm.com/media/4jecc54c/marianna-gomez.jpg',
      },
      {
        name: 'Sam Green',
        role: 'Helpdesk Team',
        photo: '/images/team/sam-green-grey.webp', file: 'sam-green-grey.webp',
        source: 'https://evo-pm.com/media/g2khdox5/sam-green.jpg',
      },
      {
        name: 'Nicola Edwards',
        role: 'Helpdesk Team',
        photo: null,
        tbc: 'photo',
      },
      {
        name: 'Halle Brooks',
        role: 'Helpdesk Admin',
        photo: null,
        tbc: 'photo',
      },
    ],
  },
  {
    name: 'Compliance',
    people: [
      {
        name: 'Georgina Read',
        role: 'Compliance Manager',
        photo: '/images/team/georgina-read-grey.webp', file: 'georgina-read-grey.webp',
        source: 'https://evo-pm.com/media/34klfed4/georgina-read-pic.jpg',
      },
      {
        name: 'Ella Smart',
        role: 'Compliance Officer',
        photo: null,
        tbc: 'photo',
      },
      {
        name: 'Sian Moxom',
        role: 'Compliance Officer',
        photo: '/images/team/sian-moxom-grey.webp', file: 'sian-moxom-grey.webp',
        source: 'https://evo-pm.com/media/rw4fjfps/sian-moxom-small.jpg',
      },
      {
        name: 'Talia Holmes',
        role: 'Compliance Officer',
        photo: '/images/team/talia-holmes-grey.webp', file: 'talia-holmes-grey.webp',
        source: 'https://evo-pm.com/media/43jmnvl0/talia-holmes-small.jpg',
      },
      {
        name: 'James Cunningham',
        role: 'Cleaning and Grounds Maintenance',
        photo: null,
        tbc: 'photo',
      },
    ],
  },
  {
    name: 'Programmed works and voids',
    people: [
      {
        name: 'Debbie Mountney',
        role: 'Programmed Works Manager',
        photo: '/images/team/debbie-mountney-grey.webp', file: 'debbie-mountney-grey.webp',
        source: 'https://evo-pm.com/media/t1vb5wf4/screenshot-2026-04-23-at-165804.png',
      },
      {
        name: 'James Whitten',
        role: 'Voids Manager',
        photo: null,
        tbc: 'photo',
      },
      {
        name: 'Maisie Bradley',
        role: 'Helpdesk Team',
        photo: '/images/team/maisie-bradley-grey.webp', file: 'maisie-bradley-grey.webp',
        source: 'https://evo-pm.com/media/2bcpqmch/54e8d307-e7aa-4342-984b-eacf9ec80c23.jpg',
      },
      {
        name: 'Samantha Lunn',
        role: 'Helpdesk Team',
        photo: '/images/team/samantha-lunn-grey.webp', file: 'samantha-lunn-grey.webp',
        source: 'https://evo-pm.com/media/0anik4vc/img_1426-1.jpeg',
      },
      {
        name: 'Talulla Rayner',
        role: 'Helpdesk Team',
        photo: null,
        tbc: 'photo',
      },
    ],
  },
  {
    name: 'Quality assurance',
    people: [
      {
        name: 'Jose Matos',
        role: 'QA Officer',
        photo: null,
        tbc: 'photo',
      },
      {
        name: 'Joaquim Viveiros',
        role: 'QA Officer',
        photo: null,
        tbc: 'photo',
      },
      {
        name: 'Daniel Cortes',
        role: 'QA Officer',
        photo: null,
        tbc: 'photo',
      },
      {
        name: 'Edvin Sula',
        role: 'QA Officer',
        photo: null,
        tbc: 'photo',
      },
      {
        name: 'Fabio Vieira',
        role: 'QA Officer',
        photo: null,
        tbc: 'photo',
      },
      {
        name: 'Andrew Wood',
        role: 'QA Officer',
        photo: null,
        tbc: 'photo',
      },
    ],
  },
  {
    name: 'Technology',
    people: [
      {
        name: 'Paul Colonnese',
        role: 'Product Manager',
        photo: null,
        tbc: 'photo',
      },
      {
        name: 'Emily Mountney',
        role: 'Systems Manager',
        photo: '/images/team/emily-mountney-grey.webp', file: 'emily-mountney-grey.webp',
        source: 'https://evo-pm.com/media/qzglaxfo/evo_emilymountney.jpg',
      },
      {
        name: 'Yvonne Mason',
        role: 'Product Lead',
        photo: '/images/team/yvonne-mason-grey.webp', file: 'yvonne-mason-grey.webp',
        source: 'https://evo-pm.com/media/yxjgd4gc/yvonne-mason.jpeg',
      },
      {
        name: 'Ben Blomerley',
        role: 'Product Overview',
        photo: '/images/team/ben-blomerley-grey.webp', file: 'ben-blomerley-grey.webp',
        source: 'https://evo-pm.com/media/0fxajkas/evo_ben.jpg',
      },
      {
        name: 'Craig Jamieson',
        role: 'UX/UI Lead',
        photo: null,
        tbc: 'photo',
      },
      {
        name: 'Louis Botes',
        role: 'Backend Developer',
        photo: '/images/team/louis-botes-grey.webp', file: 'louis-botes-grey.webp',
        source: 'https://evo-pm.com/media/42dhtvwl/evo_louis-botes-managing-engineer.jpg',
      },
      {
        name: 'Rossathorn Itthisitthikul',
        role: 'Frontend Developer',
        photo: '/images/team/rossathorn-itthisitthikul-grey.webp', file: 'rossathorn-itthisitthikul-grey.webp',
        source: 'https://evo-pm.com/media/ofgfkc5v/rossathornitthisitthikul.jpg',
      },
      {
        name: 'Neil Webb',
        role: 'Design Lead',
        photo: '/images/team/neil-webb-grey.webp', file: 'neil-webb-grey.webp',
        source: 'https://evo-pm.com/media/rkzhd3jh/neil-webb.jfif',
        tbc: 'not on the organisation chart, keep or remove',
      },
      {
        name: 'Tananes Niyamosoth',
        role: 'Full Stack Developer',
        photo: '/images/team/tananes-niyamosoth-grey.webp', file: 'tananes-niyamosoth-grey.webp',
        source: 'https://evo-pm.com/media/5seixcwe/evo_tananes-niyamosoth-senior-engineer.jpg',
        tbc: 'not on the organisation chart, keep or remove',
      },
      {
        name: 'Jessete Ubaldo',
        role: 'QA Engineer',
        photo: '/images/team/jessete-ubaldo-grey.webp', file: 'jessete-ubaldo-grey.webp',
        source: 'https://evo-pm.com/media/qq5d2i5q/jesse.png',
        tbc: 'not on the organisation chart, keep or remove',
      },
    ],
  },
];

export function initials(name) {
  return name
    .replace(/ CBE$/, '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('');
}
