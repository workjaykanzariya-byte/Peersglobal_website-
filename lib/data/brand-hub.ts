export interface BrandNavItem {
  title: string
  href: string
  badge?: string
  description?: string
  icon?: string
}

export interface BrandNavSection {
  title: string
  slug: string
  items: BrandNavItem[]
}

export interface BrandColor {
  name: string
  role: string
  hex: string
  rgb: string
  cmyk: string
  pantone?: string
  textLight: boolean // true if text on top should be white
  usage: string
  description: string
  isPrimary?: boolean
}

export interface BrandAsset {
  id: string
  title: string
  category: 'logo' | 'guideline' | 'font' | 'swatch' | 'founder'
  format: 'PNG' | 'JPG' | 'WEBP' | 'SVG' | 'PDF' | 'ZIP' | 'JSON'
  dimensions?: string
  fileSize: string
  downloadUrl: string
  previewUrl?: string
  description: string
  bgPreview?: 'white' | 'dark' | 'grid'
  founderName?: string
}

export interface DoDontItem {
  id: string
  title: string
  category: string
  doRule: string
  dontRule: string
  explanation: string
  visualType: 'stretch' | 'color' | 'shadow' | 'rotate' | 'contrast' | 'crop' | 'size' | 'font'
}

export interface TypographySpec {
  role: string
  element: string
  fontFamily: 'Poppins' | 'Montserrat'
  weight: string
  sizePt: string
  sizePx: string
  lineHeight: string
  tracking: string
  exampleText: string
  usageNotes: string
}

/* ========================================================================= */
/* 1. BRAND NAVIGATION TREE (GitHub Brand Toolkit Architecture)             */
/* ========================================================================= */
export const BRAND_NAV: BrandNavSection[] = [
  {
    title: 'Overview',
    slug: 'overview',
    items: [
      {
        title: 'Brand Hub Home',
        href: '/brand',
        description: 'The official source for Peers Global brand standards and resources',
      },
      {
        title: 'Getting Started',
        href: '/brand#getting-started',
        description: 'How to use these guidelines and choose the right assets',
      },
    ],
  },
  {
    title: 'Visual Identity',
    slug: 'visual',
    items: [
      {
        title: 'Logo Guidelines',
        href: '/brand/logos',
        description: 'Lockups, clear space, minimum size, and logo anatomy',
      },
      {
        title: 'Color System',
        href: '/brand/colors',
        description: 'Brand Blue, Brand Red, neutral palettes, and digital gradients',
      },
      {
        title: 'Typography',
        href: '/brand/typography',
        description: 'Poppins & Montserrat font scale, hierarchy, and live tester',
      },
    ],
  },
  {
    title: 'Brand Governance',
    slug: 'governance',
    items: [
      {
        title: "Do's & Don'ts",
        href: '/brand/do-dont',
        badge: '8 Rules',
        description: 'Strict negative rules and incorrect logo usage examples',
      },
    ],
  },
  {
    title: 'Resources',
    slug: 'resources',
    items: [
      {
        title: 'Asset Library',
        href: '/brand/assets',
        badge: 'Downloads',
        description: 'Direct downloads for high-res logos, vectors, and Brand Kit PDF',
      },
      {
        title: 'Founder Images',
        href: '/brand/founders',
        description: 'Official press & media portraits of Peers Global Founders',
      },
    ],
  },
]

/* ========================================================================= */
/* 2. OFFICIAL COLOR PALETTE SPECIFICATIONS                                  */
/* ========================================================================= */
export const BRAND_COLORS: BrandColor[] = [
  {
    name: 'Brand Blue',
    role: 'Primary Identity',
    hex: '#1E4ED8',
    rgb: '30, 78, 216',
    cmyk: '86%, 64%, 0%, 15%',
    pantone: 'PMS 2174 C',
    textLight: true,
    isPrimary: true,
    usage: 'Primary logo typography, core headers, trust anchors, primary buttons',
    description: 'Represents institutional credibility, intellectual rigor, stability, and enduring business partnership.',
  },
  {
    name: 'Brand Red',
    role: 'Primary Energy',
    hex: '#E53935',
    rgb: '229, 57, 53',
    cmyk: '0%, 75%, 77%, 10%',
    pantone: 'PMS 179 C',
    textLight: true,
    isPrimary: true,
    usage: 'Emblem accent facets, energetic callouts, highlight badges, high-impact moments',
    description: 'Signifies entrepreneurial passion, forward momentum, relentless drive, and community warmth.',
  },
  {
    name: 'Pure White',
    role: 'Surface & Canvas',
    hex: '#FFFFFF',
    rgb: '255, 255, 255',
    cmyk: '0%, 0%, 0%, 0%',
    textLight: false,
    isPrimary: true,
    usage: 'Clean canvas, reverse logos on dark backgrounds, high-clarity reading surfaces',
    description: 'Provides breathability, focus, and transparency across all corporate touchpoints.',
  },
  {
    name: 'Dark Grey (Slate 700)',
    role: 'Body Text',
    hex: '#4B5563',
    rgb: '75, 85, 99',
    cmyk: '64%, 53%, 44%, 18%',
    textLight: true,
    usage: 'Body paragraphs, subheadings, secondary labels, metadata',
    description: 'Optimal reading contrast against light surfaces without harshness of pure black.',
  },
  {
    name: 'Light Grey (Surface)',
    role: 'Neutral Surface',
    hex: '#F5F7FA',
    rgb: '245, 247, 250',
    cmyk: '2%, 1%, 0%, 2%',
    textLight: false,
    usage: 'Card backgrounds, alternating table rows, divider panels',
    description: 'Soft, welcoming neutral foundation that lets brand blue and red pop cleanly.',
  },
  {
    name: 'Accent Blue',
    role: 'Digital Accent',
    hex: '#3B82F6',
    rgb: '59, 130, 246',
    cmyk: '76%, 47%, 0%, 3%',
    textLight: true,
    usage: 'Hyperlinks, active toggle pills, interactive highlights, focus rings',
    description: 'Vibrant digital counterpart to Brand Blue for responsive user interactions.',
  },
  {
    name: 'Milestone Gold',
    role: 'Milestone & Honor',
    hex: '#D4AF37',
    rgb: '212, 175, 55',
    cmyk: '0%, 17%, 74%, 17%',
    textLight: false,
    usage: 'Life Impact milestones, advisory council accolades, high-tier recognitions',
    description: 'Celebrates long-term contribution, high standing, and exceptional leadership.',
  },
]

export const DIGITAL_GRADIENT = {
  name: 'Peers Digital Horizon',
  css: 'linear-gradient(135deg, #1D4ED8 0%, #6366F1 50%, #E11D48 100%)',
  start: '#1D4ED8',
  middle: '#6366F1',
  end: '#E11D48',
  description: 'Used for interactive buttons, luminous hero glows, and dynamic digital banners.',
}

/* ========================================================================= */
/* 3. TYPOGRAPHY SPECIFICATIONS                                              */
/* ========================================================================= */
export const TYPOGRAPHY_SPECS: TypographySpec[] = [
  {
    role: 'Hero Display',
    element: 'h1',
    fontFamily: 'Poppins',
    weight: 'Bold (700)',
    sizePt: '60pt',
    sizePx: '48px - 64px',
    lineHeight: '1.1',
    tracking: '-0.02em',
    exampleText: 'Peers are Partners in Business & Friends in Life.',
    usageNotes: 'Hero titles, magazine cover headlines, major brand statements.',
  },
  {
    role: 'Primary Section Heading',
    element: 'h2',
    fontFamily: 'Poppins',
    weight: 'SemiBold (600)',
    sizePt: '32pt',
    sizePx: '32px - 38px',
    lineHeight: '1.25',
    tracking: '-0.015em',
    exampleText: 'A Business Growth Platform Powered by Community',
    usageNotes: 'Major section titles, pillar card headings, presentation slide headers.',
  },
  {
    role: 'Subtitle / Eyebrow',
    element: 'p / span',
    fontFamily: 'Montserrat',
    weight: 'SemiBold (600)',
    sizePt: '24pt',
    sizePx: '18px - 24px',
    lineHeight: '1.35',
    tracking: '0.04em',
    exampleText: 'COMMUNITY OF COLLABORATION',
    usageNotes: 'Eyebrow categories, subtitles beneath primary headlines, uppercase badges.',
  },
  {
    role: 'Section Header & Subheading',
    element: 'h3',
    fontFamily: 'Poppins',
    weight: 'Medium (500)',
    sizePt: '16pt',
    sizePx: '20px - 24px',
    lineHeight: '1.4',
    tracking: '-0.01em',
    exampleText: 'The 6 Constitutional Commitments of a Peer',
    usageNotes: 'Feature titles, modal headlines, table category headers.',
  },
  {
    role: 'Body Copy & Descriptions',
    element: 'p',
    fontFamily: 'Poppins',
    weight: 'Regular (400)',
    sizePt: '12pt',
    sizePx: '15px - 16px',
    lineHeight: '1.6',
    tracking: '0',
    exampleText:
      'Connecting the right people to create meaningful opportunities and long-term business growth across global industry circles.',
    usageNotes: 'Standard reading paragraphs, blog articles, documentation descriptions.',
  },
]

/* ========================================================================= */
/* 4. DO'S AND DON'TS (8 STRICT NEGATIVE RULES FROM OFFICIAL BRAND PDF)      */
/* ========================================================================= */
export const DO_DONT_RULES: DoDontItem[] = [
  {
    id: 'rule-stretch',
    title: 'Aspect Ratio Preservation',
    category: 'Proportions',
    doRule: 'Scale the logo proportionally by holding Shift to lock the 1:1 aspect ratio.',
    dontRule: 'Do NOT stretch, compress, squeeze, or distort the logo in any axis.',
    explanation:
      'Distorting the logo compromises visual integrity and damages brand recognition across print and digital media.',
    visualType: 'stretch',
  },
  {
    id: 'rule-colors',
    title: 'Color Fidelity',
    category: 'Color System',
    doRule: 'Use official Brand Blue (#1E4ED8) and Brand Red (#E53935) or approved monochrome versions.',
    dontRule: 'Do NOT recolor the logo with unapproved colors, custom gradients, or rainbow tints.',
    explanation:
      'The Peers Global color pairing carries strict symbolic meaning. Custom colors dilute our registered trademark identity.',
    visualType: 'color',
  },
  {
    id: 'rule-effects',
    title: 'Clean Surfaces & Flat Rendering',
    category: 'Styling',
    doRule: 'Render the logo clean and flat on solid or subtle neutral backdrops.',
    dontRule: 'Do NOT apply drop shadows, outer glows, bevels, embosses, or 3D extrusions.',
    explanation:
      'Our brand aesthetics prioritize clarity and modern precision. Heavy skeuomorphic effects look dated and unprofessional.',
    visualType: 'shadow',
  },
  {
    id: 'rule-rotation',
    title: 'Horizontal Alignment',
    category: 'Orientation',
    doRule: 'Always position the logo horizontally along a strict 0° baseline.',
    dontRule: 'Do NOT rotate, tilt, slant, skew, or flip the logo upside down.',
    explanation:
      'The emblem and wordmark are balanced for horizontal reading. Angling disrupts visual gravity and legibility.',
    visualType: 'rotate',
  },
  {
    id: 'rule-contrast',
    title: 'Background Contrast & Legibility',
    category: 'Legibility',
    doRule: 'Place the logo on high-contrast white, solid dark slate, or uniform neutral surfaces.',
    dontRule: 'Do NOT place the logo over busy photography, intricate patterns, or low-contrast colors.',
    explanation:
      'If placing over imagery is required, apply a solid backing container or use the approved high-contrast reverse white mark.',
    visualType: 'contrast',
  },
  {
    id: 'rule-crop',
    title: 'Lockup Integrity',
    category: 'Composition',
    doRule: 'Use complete approved lockups (horizontal, vertical, or emblem-only mark).',
    dontRule: 'Do NOT crop, rearrange, re-space, or sever parts of the emblem or tagline.',
    explanation:
      'The spacing between the emblem, the wordmark, and the subtitle has been mathematically engineered for harmony.',
    visualType: 'crop',
  },
  {
    id: 'rule-size',
    title: 'Minimum Sizing Requirements',
    category: 'Dimensions',
    doRule: 'Maintain minimum width of 90px in digital displays and 25mm (1 inch) in print.',
    dontRule: 'Do NOT render the logo smaller than minimum thresholds where details become illegible.',
    explanation:
      'Below 90px, the intricate geometric facets of the emblem and subtitle letters blur and lose legibility.',
    visualType: 'size',
  },
  {
    id: 'rule-fonts',
    title: 'Typography Integrity',
    category: 'Wordmark',
    doRule: 'Always use the vector artwork for the wordmark and official Poppins typography.',
    dontRule: 'Do NOT re-type the wordmark using Arial, Times New Roman, Comic Sans, or unapproved fonts.',
    explanation:
      'The wordmark uses custom-kerning tailored specifically for Peers Global. Retyping it destroys the brand asset value.',
    visualType: 'font',
  },
]

/* ========================================================================= */
/* 5. DOWNLOADABLE ASSETS CATALOG                                            */
/* ========================================================================= */
export const BRAND_ASSETS: BrandAsset[] = [
  {
    id: 'brand-pack-zip',
    title: 'Complete Brand Asset Package (ZIP)',
    category: 'guideline',
    format: 'ZIP',
    fileSize: '8.4 MB',
    downloadUrl: '/brand/peers-global-brand-pack-v1.1.zip',
    description: 'All high-res logos (PNG, transparent, white, stacked), guidelines PDF, and assets in one archive.',
  },
  {
    id: 'brand-guide-pdf',
    title: 'Official Brand Guidelines PDF (v1.1)',
    category: 'guideline',
    format: 'PDF',
    fileSize: '7.0 MB',
    downloadUrl: '/brand/Peers_Global_Brand_Guidelines_v1.1.pdf',
    description: 'Complete 13-page official master brand specifications, color codes, and usage rules.',
  },
  {
    id: 'logo-primary-full-color',
    title: 'Peers Global Primary Logo (Color)',
    category: 'logo',
    format: 'PNG',
    dimensions: '1080 × 1080 px',
    fileSize: '82 KB',
    downloadUrl: '/brand/logos/peers-global-primary-logo.png',
    previewUrl: '/brand/logos/peers-global-primary-logo.png',
    description: 'Official full-color Peers Global emblem and wordmark lockup on solid white.',
    bgPreview: 'white',
  },
  {
    id: 'logo-horizontal-color',
    title: 'Primary Horizontal Logo (Color)',
    category: 'logo',
    format: 'PNG',
    dimensions: '2160 × 2160 px',
    fileSize: '170 KB',
    downloadUrl: '/brand/logos/peers-global-horizontal.png',
    previewUrl: '/brand/logos/peers-global-horizontal.png',
    description: 'Standard horizontal lockup with emblem and full wordmark on solid white.',
    bgPreview: 'white',
  },
  {
    id: 'logo-horizontal-transparent',
    title: 'Primary Horizontal Logo (Transparent)',
    category: 'logo',
    format: 'PNG',
    dimensions: '2160 × 2160 px',
    fileSize: '150 KB',
    downloadUrl: '/brand/logos/peers-global-horizontal-transparent.png',
    previewUrl: '/brand/logos/peers-global-horizontal-transparent.png',
    description: 'High-res transparent background lockup for light surfaces and marketing collateral.',
    bgPreview: 'grid',
  },
  {
    id: 'logo-horizontal-white',
    title: 'Primary Horizontal Logo (White Reverse)',
    category: 'logo',
    format: 'PNG',
    dimensions: '1080 × 1080 px',
    fileSize: '112 KB',
    downloadUrl: '/brand/logos/peers-global-horizontal-white.png',
    previewUrl: '/brand/logos/peers-global-horizontal-white.png',
    description: 'Monochrome reverse white lockup for dark navy, black, and colored backgrounds.',
    bgPreview: 'dark',
  },
  {
    id: 'logo-vertical-color',
    title: 'Vertical / Stacked Logo (Color)',
    category: 'logo',
    format: 'PNG',
    dimensions: '2160 × 2160 px',
    fileSize: '268 KB',
    downloadUrl: '/brand/logos/peers-global-vertical.png',
    previewUrl: '/brand/logos/peers-global-vertical.png',
    description: 'Centered stacked lockup ideal for avatars, profile badges, posters, and square containers.',
    bgPreview: 'white',
  },
  {
    id: 'logo-vertical-transparent',
    title: 'Vertical / Stacked Logo (Transparent)',
    category: 'logo',
    format: 'PNG',
    dimensions: '2160 × 2160 px',
    fileSize: '283 KB',
    downloadUrl: '/brand/logos/peers-global-vertical-transparent.png',
    previewUrl: '/brand/logos/peers-global-vertical-transparent.png',
    description: 'Transparent stacked lockup for multi-tone backgrounds and creative media.',
    bgPreview: 'grid',
  },
  {
    id: 'logo-emblem-color',
    title: 'Peers Global Emblem Mark (Color)',
    category: 'logo',
    format: 'PNG',
    dimensions: '2160 × 2160 px',
    fileSize: '289 KB',
    downloadUrl: '/brand/logos/peers-global-emblem.png',
    previewUrl: '/brand/logos/peers-global-emblem.png',
    description: 'Standalone geometric hexagonal emblem mark for app icons, favicons, and social avatars.',
    bgPreview: 'white',
  },
  {
    id: 'logo-emblem-transparent',
    title: 'Peers Global Emblem Mark (Transparent)',
    category: 'logo',
    format: 'PNG',
    dimensions: '2160 × 2160 px',
    fileSize: '305 KB',
    downloadUrl: '/brand/logos/peers-global-emblem-transparent.png',
    previewUrl: '/brand/logos/peers-global-emblem-transparent.png',
    description: 'Transparent emblem icon for UI badges, watermark patterns, and navigational indicators.',
    bgPreview: 'grid',
  },
  {
    id: 'logo-collaboration-lockup',
    title: 'Community of Collaboration Lockup',
    category: 'logo',
    format: 'PNG',
    dimensions: '1080 × 1080 px',
    fileSize: '133 KB',
    downloadUrl: '/brand/logos/peers-global-collaboration-lockup.png',
    previewUrl: '/brand/logos/peers-global-collaboration-lockup.png',
    description: 'Specialized lockup featuring prominent Community of Collaboration messaging.',
    bgPreview: 'white',
  },
]

/* ========================================================================= */
/* 5B. DOWNLOADABLE FOUNDER PORTRAITS                                        */
/* ========================================================================= */
export const FOUNDER_ASSETS: BrandAsset[] = [
  {
    id: 'pravin-parmar-executive',
    founderName: 'Dr. Pravin Parmar',
    title: 'Dr. Pravin Parmar — Executive Portrait',
    category: 'founder',
    format: 'JPG',
    dimensions: '1024 × 1018 px',
    fileSize: '217 KB',
    downloadUrl: '/brand/founders/dr-pravin-parmar-executive.jpg',
    previewUrl: '/brand/founders/dr-pravin-parmar-executive.jpg',
    description: 'Formal desk portrait in grey three-piece suit and red tie for press profiles and editorial features.',
    bgPreview: 'white',
  },
  {
    id: 'pravin-parmar-event',
    founderName: 'Dr. Pravin Parmar',
    title: 'Dr. Pravin Parmar — Summit & Keynote Portrait',
    category: 'founder',
    format: 'JPG',
    dimensions: '681 × 1024 px',
    fileSize: '128 KB',
    downloadUrl: '/brand/founders/dr-pravin-parmar-event.jpg',
    previewUrl: '/brand/founders/dr-pravin-parmar-event.jpg',
    description: 'Vertical event portrait in checked suit for speaker announcements, summit creatives, and flyers.',
    bgPreview: 'white',
  },
  {
    id: 'pravin-parmar-casual',
    founderName: 'Dr. Pravin Parmar',
    title: 'Dr. Pravin Parmar — Leadership Candid Portrait',
    category: 'founder',
    format: 'JPG',
    dimensions: '683 × 1024 px',
    fileSize: '133 KB',
    downloadUrl: '/brand/founders/dr-pravin-parmar-casual.jpg',
    previewUrl: '/brand/founders/dr-pravin-parmar-casual.jpg',
    description: 'Smart-casual portrait in navy waistcoat for community features, podcasts, and social spotlights.',
    bgPreview: 'white',
  },
  {
    id: 'vishal-parmar-executive',
    founderName: 'Mr. Vishal Parmar',
    title: 'Mr. Vishal Parmar — Executive Portrait',
    category: 'founder',
    format: 'JPG',
    dimensions: '940 × 936 px',
    fileSize: '73 KB',
    downloadUrl: '/brand/founders/mr-vishal-parmar-executive.jpg',
    previewUrl: '/brand/founders/mr-vishal-parmar-executive.jpg',
    description: 'Official studio portrait in navy blazer for leadership profiles, press releases, and digital features.',
    bgPreview: 'white',
  },
  {
    id: 'vishal-parmar-event',
    founderName: 'Mr. Vishal Parmar',
    title: 'Mr. Vishal Parmar — Summit & Event Portrait',
    category: 'founder',
    format: 'JPG',
    dimensions: '853 × 841 px',
    fileSize: '74 KB',
    downloadUrl: '/brand/founders/mr-vishal-parmar-event.jpg',
    previewUrl: '/brand/founders/mr-vishal-parmar-event.jpg',
    description: 'Formal event portrait in checked suit for summit creatives, speaker cards, and media coverage.',
    bgPreview: 'white',
  },
]

/* ========================================================================= */
/* 6. SEARCH INDEX FOR INSTANT SEARCH MODAL (Ctrl+K)                         */
/* ========================================================================= */
export interface SearchIndexEntry {
  title: string
  category: string
  href: string
  snippet: string
  keywords: string[]
}

export const BRAND_SEARCH_INDEX: SearchIndexEntry[] = [
  {
    title: 'Brand Hub Overview',
    category: 'General',
    href: '/brand',
    snippet: 'The official source for Peers Global brand standards, assets, and guidelines.',
    keywords: ['overview', 'hub', 'home', 'toolkit', 'start', 'introduction'],
  },
  {
    title: 'Brand Creed & Getting Started',
    category: 'Overview',
    href: '/brand#creed',
    snippet: 'Peers are Partners in Business & Friends in Life. Foundational guidelines.',
    keywords: ['creed', 'story', 'philosophy', 'friends in life', 'partners in business'],
  },
  {
    title: 'Logo Guidelines & Anatomy',
    category: 'Visual Identity',
    href: '/brand/logos',
    snippet: 'Primary horizontal lockup, stacked vertical, emblem mark, and safe zones.',
    keywords: ['logo', 'emblem', 'mark', 'lockup', 'horizontal', 'vertical', 'stacked'],
  },
  {
    title: 'Logo Clear Space & Minimum Sizing',
    category: 'Visual Identity',
    href: '/brand/logos#clear-space',
    snippet: 'Minimum size: 90px digital, 25mm print. Clear space X equals height of P.',
    keywords: ['clear space', 'padding', 'margin', 'minimum size', '90px', '25mm', 'safe zone'],
  },
  {
    title: 'Color Palette & Exact Codes',
    category: 'Visual Identity',
    href: '/brand/colors',
    snippet: 'Brand Blue #1E4ED8, Brand Red #E53935, White #FFFFFF, HEX, RGB, CMYK.',
    keywords: ['color', 'palette', 'hex', 'rgb', 'cmyk', 'pantone', 'blue', 'red', 'gold', '#1E4ED8', '#E53935'],
  },
  {
    title: 'Digital Gradient',
    category: 'Visual Identity',
    href: '/brand/colors#digital-gradient',
    snippet: 'Interactive gradient linear-gradient(135deg, #1D4ED8 0%, #6366F1 50%, #E11D48 100%).',
    keywords: ['gradient', 'digital', 'interactive', 'css', 'hero', 'glow'],
  },
  {
    title: 'Typography & Type Scale',
    category: 'Visual Identity',
    href: '/brand/typography',
    snippet: 'Primary typeface Poppins (60pt, 32pt, 16pt, 12pt) and Montserrat subtitles (24pt).',
    keywords: ['typography', 'font', 'poppins', 'montserrat', 'type scale', 'heading', 'body'],
  },
  {
    title: "Do's and Don'ts / Negative Rules",
    category: 'Brand Governance',
    href: '/brand/do-dont',
    snippet: '8 strict negative rules: No stretching, unapproved colors, rotation, drop shadows.',
    keywords: ['rules', 'do dont', 'incorrect usage', 'negative rules', 'mistakes', 'restrictions'],
  },
  {
    title: 'Asset Download Library',
    category: 'Resources',
    href: '/brand/assets',
    snippet: 'Download official logos (PNG, transparent, white), Brand Guidelines PDF, vectors.',
    keywords: ['download', 'assets', 'library', 'png', 'svg', 'pdf', 'brand kit', 'files', 'zip'],
  },
]
