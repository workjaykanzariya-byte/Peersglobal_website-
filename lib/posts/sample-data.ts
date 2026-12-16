import type { PostCategory, PostItem, PostTag } from './types'

export const SAMPLE_CATEGORIES: PostCategory[] = [
  { id: 'cat-1', name: 'Collaboration', slug: 'collaboration', description: 'How Peers build joint ventures, referrals, and lasting alliances.' },
  { id: 'cat-2', name: 'Leadership', slug: 'leadership', description: 'Lessons from Circle Founders, Circle Directors, and Executive Directors.' },
  { id: 'cat-3', name: 'LSR Playbook', slug: 'lsr-playbook', description: 'Practical frameworks across Learning, Sales, and Resources.' },
  { id: 'cat-4', name: 'Founder Stories', slug: 'founder-stories', description: 'Authentic breakthroughs from entrepreneurs inside Peers Global Circles.' },
  { id: 'cat-5', name: 'Global Growth', slug: 'global-growth', description: 'Cross-border expansion, trade delegations, and market entry.' },
]

export const SAMPLE_TAGS: PostTag[] = [
  { id: 'tag-1', name: 'Circle Culture', slug: 'circle-culture' },
  { id: 'tag-2', name: 'LSR Model', slug: 'lsr-model' },
  { id: 'tag-3', name: 'Trust Economy', slug: 'trust-economy' },
  { id: 'tag-4', name: 'MSME Scale', slug: 'msme-scale' },
  { id: 'tag-5', name: 'Export', slug: 'export' },
]

export const SAMPLE_POSTS: PostItem[] = [
  {
    id: 'post-1',
    title: 'Why Category Exclusivity Changes Everything Inside a Peer Circle',
    subtitle: 'When competitors are absent from the room, candour replaces posturing—and real collaboration begins.',
    slug: 'why-category-exclusivity-changes-everything',
    excerpt: 'Most business networks fail because founders guard their best insights. Inside a governed Circle with one seat per industry, trust compounds from day one.',
    status: 'published',
    format: 'article',
    featured_image: '/images/hero/hero-slide-1.jpg',
    featured_image_alt: 'Entrepreneurs collaborating in a Peers Global Circle meeting',
    category: SAMPLE_CATEGORIES[0],
    tags: [SAMPLE_TAGS[0], SAMPLE_TAGS[2]],
    author: {
      id: 'auth-1',
      name: 'Dr. Pravin Parmar',
      slug: 'dr-pravin-parmar',
      role: 'Founder, Peers Global',
      bio: 'Founder of Peers Global and publisher of VyapaarJagat, championing governed peer collaboration across cities and industries.',
      avatar_url: null,
    },
    published_at: '2026-12-12T09:00:00Z',
    reading_time_minutes: 5,
    members_only: false,
    blocks: [
      {
        type: 'paragraph',
        text: 'Every entrepreneur knows the loneliness of sitting at the top of a growing company. You can speak to your team about execution, to your accountant about compliance, and to your family about effort—but very few rooms let you speak honestly about the decisions that keep you awake at night.',
      },
      { type: 'heading', level: 2, text: 'The hidden flaw in open networking', id: 'hidden-flaw' },
      {
        type: 'paragraph',
        text: 'Open networking events reward volume over depth. When three people in the same room compete for the exact same customer, nobody shares real numbers, real vendor mistakes, or real expansion plans.',
      },
      {
        type: 'quote',
        text: 'Two entrepreneurs. One relationship. Something changed—not because of a pitch deck, but because both sides knew the room was built on trust.',
        citation: 'Peers Global Charter',
      },
      { type: 'heading', level: 2, text: 'Three shifts when each seat is exclusive', id: 'three-shifts' },
      {
        type: 'list',
        style: 'ordered',
        items: [
          'Candour replaces salesmanship in every monthly LSR session.',
          'Warm referrals carry personal accountability rather than cold lead lists.',
          'Cross-industry perspectives uncover blind spots faster than sector peers.',
        ],
      },
      {
        type: 'pullquote',
        text: 'Trust is not a soft sentiment—it is the fastest operating system for business growth.',
      },
      {
        type: 'buttons',
        items: [
          { label: 'Explore Circles', url: '/circles', variant: 'primary' },
          { label: 'Apply for Membership', url: '/apply', variant: 'secondary' },
        ],
      },
    ],
  },
  {
    id: 'post-2',
    title: 'Inside the Monthly LSR Agenda: Learning, Sales, and Resources',
    subtitle: 'How 90 disciplined minutes every month turn goodwill into measurable business momentum.',
    slug: 'inside-the-monthly-lsr-agenda',
    excerpt: 'A repeatable meeting structure ensures every member leaves with one sharper decision, one warm introduction, and one resource unlocked.',
    status: 'published',
    format: 'video',
    featured_image: '/images/hero/hero-slide-2.jpg',
    featured_image_alt: 'LSR monthly meeting boardroom discussion',
    category: SAMPLE_CATEGORIES[2],
    tags: [SAMPLE_TAGS[1], SAMPLE_TAGS[3]],
    author: {
      id: 'auth-2',
      name: 'Avinash Vaghela',
      slug: 'avinash-vaghela',
      role: 'Director & CEO, Aequitas IT',
      bio: 'Technology leader and active Peers Global member focused on scalable systems and cross-border partnerships.',
      avatar_url: null,
    },
    published_at: '2026-12-10T09:00:00Z',
    reading_time_minutes: 4,
    blocks: [
      {
        type: 'paragraph',
        text: 'Good intentions without structure fade after two meetings. That is why every Peers Global Circle runs on the LSR framework: Learning, Sales, and Resources.',
      },
      {
        type: 'columns',
        columns: [
          { title: 'L — Learning', text: 'Boardroom hot seats and real operational case studies from peers.' },
          { title: 'S — Sales & Resources', text: 'Warm introductions, joint ventures, and trusted vendor pools.' },
        ],
      },
      {
        type: 'table',
        headers: ['Segment', 'Duration', 'Outcome'],
        rows: [
          ['Learning Hot Seat', '30 mins', 'Actionable founder feedback'],
          ['Sales & Referrals', '30 mins', 'Verified warm introductions'],
          ['Resource Exchange', '30 mins', 'Shared talent, tech & capital'],
        ],
      },
    ],
  },
  {
    id: 'post-3',
    title: 'From Local Manufacturer to Three-Country Exporter Through Peer Trust',
    slug: 'local-manufacturer-to-three-country-exporter',
    excerpt: 'How a mid-sized engineering promoter used two Circle introductions to navigate compliance, logistics, and first-order trust abroad.',
    status: 'published',
    format: 'article',
    featured_image: '/images/hero/hero-slide-3.jpg',
    featured_image_alt: 'Global trade and manufacturing collaboration',
    category: SAMPLE_CATEGORIES[4],
    tags: [SAMPLE_TAGS[4], SAMPLE_TAGS[3]],
    author: {
      id: 'auth-1',
      name: 'Dr. Pravin Parmar',
      slug: 'dr-pravin-parmar',
      role: 'Founder, Peers Global',
    },
    published_at: '2026-12-08T09:00:00Z',
    reading_time_minutes: 6,
    blocks: [
      {
        type: 'paragraph',
        text: 'Entering a new country rarely fails on product quality—it fails on missing local context. Through two verified Circle introductions, a regional manufacturer cut 14 months off their market-entry timeline.',
      },
    ],
  },
  {
    id: 'post-4',
    title: 'What Makes a Great Circle Director: Governance Without Ego',
    slug: 'what-makes-a-great-circle-director',
    excerpt: 'Circle Directors do not dominate the room—they protect its standards, prepare the agenda, and ensure quiet founders are heard.',
    status: 'published',
    format: 'audio',
    featured_image: null,
    category: SAMPLE_CATEGORIES[1],
    tags: [SAMPLE_TAGS[0]],
    author: {
      id: 'auth-3',
      name: 'Hardik Parmar',
      slug: 'hardik-parmar',
      role: 'Leadership Ecosystem Team',
    },
    published_at: '2026-12-05T09:00:00Z',
    reading_time_minutes: 4,
    blocks: [
      {
        type: 'paragraph',
        text: 'Leadership inside Peers Global is measured by how many members grow under your stewardship, not how loudly you speak.',
      },
    ],
  },
  {
    id: 'post-5',
    title: 'Give First: Why Non-Transactional Rooms Outperform Commission Clubs',
    slug: 'give-first-non-transactional-rooms',
    excerpt: 'When you remove brokerage and commission pressure from referrals, founders introduce their best relationships without hesitation.',
    status: 'published',
    format: 'article',
    featured_image: null,
    category: SAMPLE_CATEGORIES[0],
    tags: [SAMPLE_TAGS[2]],
    author: {
      id: 'auth-1',
      name: 'Dr. Pravin Parmar',
      slug: 'dr-pravin-parmar',
      role: 'Founder, Peers Global',
    },
    published_at: '2026-12-02T09:00:00Z',
    reading_time_minutes: 5,
    blocks: [
      {
        type: 'paragraph',
        text: 'Give First is not charity—it is long-horizon compounding. Founders who solve a peer’s bottleneck today build the deepest reputational equity in the network.',
      },
    ],
  },
  {
    id: 'post-6',
    title: 'How Two Healthcare Founders Co-Built a Diagnostic Supply Alliance',
    slug: 'two-healthcare-founders-supply-alliance',
    excerpt: 'Instead of duplicating cold-chain logistics across two states, two Peers combined routes and cut delivery costs by 28%.',
    status: 'published',
    format: 'article',
    featured_image: null,
    category: SAMPLE_CATEGORIES[3],
    tags: [SAMPLE_TAGS[3], SAMPLE_TAGS[2]],
    author: {
      id: 'auth-2',
      name: 'Avinash Vaghela',
      slug: 'avinash-vaghela',
      role: 'Director & CEO, Aequitas IT',
    },
    published_at: '2026-11-28T09:00:00Z',
    reading_time_minutes: 5,
    members_only: true,
    blocks: [
      {
        type: 'paragraph',
        text: 'Full case study breakdown including unit economics, SLA charter, and shared fleet governance.',
      },
    ],
  },
]
