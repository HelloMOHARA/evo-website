// The EVO board and team, in the order Steve asked for in December 2026.
//
// `photo` is the picture the page shows; null shows the person's initials instead.
// `file` and `source` are used by tools/fetch-team-photos.sh and tools/link-team-photos.mjs.
// `about` is one line on what the person does. `tbc` shows a yellow tag until it is confirmed.

export const board = [
  {
    name: 'Mark Iandoli',
    role: 'COO and Founder',
    photo: '/images/team/mark-iandoli.jpg', file: 'mark-iandoli.jpg',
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
    role: 'CEO and CTO',
    photo: '/images/team/steven-rae.png', file: 'steven-rae.png',
    source: 'https://evo-pm.com/media/ud3b0bcx/sgr-bio-pic.png',
    bio: "Steven built STC Energy, an energy software business, over twenty-two years and sold it to Inspired Energy PLC, an AIM-quoted company. He joined EVO in October 2021 and leads its strategy, architecture and growth roadmap, including the software behind the EVO service.",
  },
  {
    name: 'Sam Roden',
    role: 'Non-Executive Director',
    photo: '/images/team/sam-roden.webp', file: 'sam-roden.webp',
    source: null,
    bio: "Sam Roden is CEO of Storm Property Group, a developer and principal contractor delivering supported living and affordable housing. He founded Storm Housing Group, a Registered Provider he built from scratch and sold to the St Philips Group in 2025, and remains its chief executive. His background is in property, development finance and funding structures, and he has spent years on the landlord's side of a repairs contract.",
  },
  {
    name: 'Tim Marchant',
    role: 'Investor Director',
    photo: '/images/team/tim-marchant.png', file: 'tim-marchant.png',
    source: 'https://evo-pm.com/media/y22j5cbq/tim-marchant.png',
    bio: "Tim is a General Partner at Moscar Capital and has spent more than fifteen years in venture and growth finance, on boards through successive funding rounds. He represents EVO's investors on the board and covers its governance, funding and financial reporting.",
  },
];

export const departments = [
  {
    name: 'Central services',
    people: [
      {
        name: 'Steen Jacobs',
        role: 'Operations Manager',
        photo: null,
        tbc: 'photo',
      },
      {
        name: 'Emily King',
        role: 'Accounts Lead',
        about: 'Looks after accounts, invoices, payments and direct debits.',
        photo: '/images/team/emily-king.jpg', file: 'emily-king.jpg',
        source: 'https://evo-pm.com/media/ryzlm0sj/emily-king.jpg',
      },
      {
        name: 'Ricky Akin',
        role: 'Contracts Manager',
        photo: null,
        tbc: 'photo, and Ricky or Rikki',
      },
      {
        name: 'Jane Gordon',
        role: 'Marketing and Sales',
        photo: null,
        tbc: 'photo and job title',
      },
      {
        name: 'Anna',
        role: 'Central services',
        photo: null,
        tbc: 'surname, job title and photo',
      },
    ],
  },
  {
    name: 'Reactive repairs',
    people: [
      {
        name: 'Kerrie Donohue',
        role: 'Reactive Repairs Manager',
        photo: '/images/team/kerrie-donohue.jpg', file: 'kerrie-donohue.jpg',
        source: 'https://evo-pm.com/media/kgadmfpp/kerrie-donohue.jpg',
      },
      {
        name: 'Rebecca Hawkes',
        role: 'Helpdesk',
        photo: '/images/team/rebecca-hawkes.jpg', file: 'rebecca-hawkes.jpg',
        source: 'https://evo-pm.com/media/d44n4rno/rebecca-hawkes.jpg',
      },
      {
        name: 'Sam Green',
        role: 'Helpdesk',
        photo: '/images/team/sam-green.jpg', file: 'sam-green.jpg',
        source: 'https://evo-pm.com/media/g2khdox5/sam-green.jpg',
      },
      {
        name: 'Marianna Gomez',
        role: 'Helpdesk',
        photo: '/images/team/marianna-gomez.jpg', file: 'marianna-gomez.jpg',
        source: 'https://evo-pm.com/media/4jecc54c/marianna-gomez.jpg',
      },
      {
        name: 'Danielle Goldsbrough',
        role: 'Helpdesk',
        photo: '/images/team/danielle-goldsbrough.jpg', file: 'danielle-goldsbrough.jpg',
        source: 'https://evo-pm.com/media/kwffcnyn/danielle-goldsbrough.jpg',
      },
    ],
  },
  {
    name: 'Compliance',
    people: [
      {
        name: 'Georgina Read',
        role: 'Compliance Manager',
        photo: '/images/team/georgina-read.jpg', file: 'georgina-read.jpg',
        source: 'https://evo-pm.com/media/34klfed4/georgina-read-pic.jpg',
      },
      {
        name: 'Talia Holmes',
        role: 'Compliance Agent',
        photo: '/images/team/talia-holmes.jpg', file: 'talia-holmes.jpg',
        source: 'https://evo-pm.com/media/43jmnvl0/talia-holmes-small.jpg',
      },
      {
        name: 'Sian Moxom',
        role: 'Compliance Agent',
        photo: '/images/team/sian-moxom.jpg', file: 'sian-moxom.jpg',
        source: 'https://evo-pm.com/media/rw4fjfps/sian-moxom-small.jpg',
      },
      {
        name: 'Ella Smart',
        role: 'Compliance team',
        photo: null,
        tbc: 'job title and photo',
      },
    ],
  },
  {
    name: 'Programmed works',
    people: [
      {
        name: 'Debbie Mountney',
        role: 'Programmed Works Manager',
        photo: '/images/team/debbie-mountney.png', file: 'debbie-mountney.png',
        source: 'https://evo-pm.com/media/t1vb5wf4/screenshot-2026-04-23-at-165804.png',
      },
      {
        name: 'Samantha Lunn',
        role: 'Programmed works team',
        photo: '/images/team/samantha-lunn.jpg', file: 'samantha-lunn.jpg',
        source: 'https://evo-pm.com/media/0anik4vc/img_1426-1.jpeg',
      },
      {
        name: 'Maisie Bradley',
        role: 'Programmed works team',
        photo: '/images/team/maisie-bradley.jpg', file: 'maisie-bradley.jpg',
        source: 'https://evo-pm.com/media/2bcpqmch/54e8d307-e7aa-4342-984b-eacf9ec80c23.jpg',
      },
      {
        name: 'Tallulah',
        role: 'Programmed works team',
        photo: null,
        tbc: 'surname, job title and photo',
      },
    ],
  },
  {
    name: 'Technology',
    people: [
      {
        name: 'Paul Colennese',
        role: 'Product Manager',
        photo: null,
        tbc: 'surname spelling and photo',
      },
      {
        name: 'Emily Mountney',
        role: 'Systems Manager',
        photo: '/images/team/emily-mountney.jpg', file: 'emily-mountney.jpg',
        source: 'https://evo-pm.com/media/qzglaxfo/evo_emilymountney.jpg',
      },
      {
        name: 'Ben Blomerley',
        role: 'Technology Advisor',
        photo: '/images/team/ben-blomerley.jpg', file: 'ben-blomerley.jpg',
        source: 'https://evo-pm.com/media/0fxajkas/evo_ben.jpg',
      },
      {
        name: 'Louis Botes',
        role: 'Senior Architect',
        photo: '/images/team/louis-botes.jpg', file: 'louis-botes.jpg',
        source: 'https://evo-pm.com/media/42dhtvwl/evo_louis-botes-managing-engineer.jpg',
      },
      {
        name: 'Neil Webb',
        role: 'Design Lead',
        photo: '/images/team/neil-webb.jpg', file: 'neil-webb.jpg',
        source: 'https://evo-pm.com/media/rkzhd3jh/neil-webb.jfif',
      },
      {
        name: 'Rossathorn Itthisitthikul',
        role: 'Engagement Lead',
        photo: '/images/team/rossathorn-itthisitthikul.jpg', file: 'rossathorn-itthisitthikul.jpg',
        source: 'https://evo-pm.com/media/ofgfkc5v/rossathornitthisitthikul.jpg',
      },
      {
        name: 'Yvonne Mason',
        role: 'Engagement Lead',
        photo: '/images/team/yvonne-mason.jpg', file: 'yvonne-mason.jpg',
        source: 'https://evo-pm.com/media/yxjgd4gc/yvonne-mason.jpeg',
      },
      {
        name: 'Tananes Niyamosoth',
        role: 'Full Stack Developer',
        photo: '/images/team/tananes-niyamosoth.jpg', file: 'tananes-niyamosoth.jpg',
        source: 'https://evo-pm.com/media/5seixcwe/evo_tananes-niyamosoth-senior-engineer.jpg',
      },
      {
        name: 'Jessete Ubaldo',
        role: 'QA Engineer',
        photo: '/images/team/jessete-ubaldo.png', file: 'jessete-ubaldo.png',
        source: 'https://evo-pm.com/media/qq5d2i5q/jesse.png',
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
