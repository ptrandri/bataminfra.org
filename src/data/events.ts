export interface Event {
  id: string;
  title: string;
  description?: string;
  date?: string;
  category: string;
  href: string;
}

export const events: Event[] = [
  {
    id: '1',
    title: 'OID Indonesia 2025 - CFP',
    description: 'Call for Papers untuk OpenInfra Days Indonesia 2025. Kirimkan proposal presentasi Anda!',
    date: '2025-03-15',
    category: 'Annual event',
    href: '/events/oid-2025-cfp',
  },
  {
    id: '2',
    title: 'OID Indonesia 2025 - CFR',
    description: 'Call for Reviewers untuk OpenInfra Days Indonesia 2025. Bergabunglah sebagai reviewer!',
    date: '2025-03-20',
    category: 'Annual event',
    href: '/events/oid-2025-cfr',
  },
  {
    id: '3',
    title: 'OID Indonesia 2025 - CFS',
    description: 'Call for Sponsors untuk OpenInfra Days Indonesia 2025. Dukung acara terbesar kami!',
    date: '2025-04-01',
    category: 'Annual event',
    href: '/events/oid-2025-cfs',
  },
  {
    id: '4',
    title: 'OpenStack Contribution Camp 2025',
    description: 'Workshop intensif untuk berkontribusi pada proyek OpenStack. Cocok untuk developer pemula hingga expert.',
    date: '2025-02-28',
    category: 'Open infra days',
    href: '/events/contribution-camp-2025',
  },
  {
    id: '5',
    title: 'OpenStack Meetup #17',
    description: 'Meetup bulanan dengan topik terbaru seputar OpenStack dan teknologi cloud computing.',
    date: '2025-01-25',
    category: 'Regular meetup',
    href: '/events/meetup-17',
  },
  {
    id: '6',
    title: 'OpenStack Meetup #16',
    description: 'Diskusi mendalam tentang implementasi OpenStack di enterprise environment.',
    date: '2024-12-20',
    category: 'Regular meetup',
    href: '/events/meetup-16',
  },
  {
    id: '7',
    title: 'OpenStack Meetup #15',
    description: 'Sharing session tentang best practices dalam deployment dan maintenance OpenStack.',
    date: '2024-11-22',
    category: 'Regular meetup',
    href: '/events/meetup-15',
  },
  {
    id: '8',
    title: 'OpenStack Meetup Collaboration Indonesia x South Korea',
    description: 'Kolaborasi internasional antara komunitas Indonesia dan Korea Selatan.',
    date: '2024-10-15',
    category: 'Regular meetup',
    href: '/events/meetup-indonesia-korea',
  },
  {
    id: '9',
    title: 'OpenStack Meetup #14',
    description: 'Meetup dengan fokus pada networking dan storage solutions di OpenStack.',
    date: '2024-09-18',
    category: 'Regular meetup',
    href: '/events/meetup-14',
  },
  {
    id: '10',
    title: 'OpenStack Meetup #13',
    description: 'Pembahasan tentang security best practices dalam lingkungan OpenStack.',
    date: '2024-08-20',
    category: 'Regular meetup',
    href: '/events/meetup-13',
  },
  {
    id: '11',
    title: 'OpenStack Meetup #12',
    description: 'Workshop hands-on untuk deployment OpenStack menggunakan automation tools.',
    date: '2024-07-25',
    category: 'Regular meetup',
    href: '/events/meetup-12',
  },
  {
    id: '12',
    title: 'KCD x OID Indonesia 2022',
    description: 'Kubernetes Community Days berkolaborasi dengan OpenInfra Days Indonesia.',
    date: '2022-11-12',
    category: 'Annual event',
    href: '/events/kcd-oid-2022',
  },
  {
    id: '13',
    title: 'KCD x OID Indonesia 2022 Give Away',
    description: 'Acara pembagian hadiah untuk peserta KCD x OID Indonesia 2022.',
    date: '2022-11-15',
    category: 'Annual event',
    href: '/events/kcd-oid-2022-giveaway',
  },
  {
    id: '14',
    title: 'OpenStack Meetup #3',
    description: 'Meetup awal komunitas dengan fokus pada pengenalan OpenStack untuk pemula.',
    date: '2022-03-10',
    category: 'Regular meetup',
    href: '/events/meetup-3',
  },
  {
    id: '15',
    title: 'OpenStack Meetup #8',
    description: 'Diskusi tentang monitoring dan observability dalam infrastruktur OpenStack.',
    date: '2022-08-15',
    category: 'Regular meetup',
    href: '/events/meetup-8',
  },
];

