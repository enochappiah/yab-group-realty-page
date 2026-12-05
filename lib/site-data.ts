export interface PropertyItem {
  id: string
  title: string
  category: 'residential' | 'commercial'
  categoryLabel: string
  typeLabel: string
  scaleLabel: string
  status: 'STABILIZED' | 'VALUE-ADD'
  location: string
  image: string
  imageAlt: string
  summary: string
}

export interface ServiceCapability {
  number: string
  title: string
  description: string
}

export const SITE_EMAIL = 'info@yabgrouprealestate.com'

export const NAV_LINKS = [
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Contact', href: '/contact' },
] as const

export const HOME_STATS = [
  {
    value: 3,
    suffix: '',
    displayOverride: 'DC · MD · VA',
    label: 'DMV Jurisdictions Served',
  },
  {
    value: 18,
    suffix: '+',
    label: 'Core Management & Advisory Capabilities',
  },
  {
    value: 100,
    suffix: '%',
    label: 'Dedicated Asset Protection Focus',
  },
] as const

export const FEATURED_PROPERTIES = [
  {
    id: 'dc-townhomes',
    category: 'RESIDENTIAL',
    location: 'Washington, D.C.',
    image: '/images/IMG_4538.JPG',
    imageAlt:
      'Contemporary gabled townhomes at dusk in the DMV area with slate siding and brick accents',
    description:
      'Contemporary urban townhomes overseen with full-service leasing, proactive maintenance, and transparent owner reporting.',
  },
  {
    id: 'nova-rowhouses',
    category: 'TOWNHOME PORTFOLIO',
    location: 'Northern Virginia',
    image: '/images/168AAB29-C9E0-4E49-9F05-1DAC04DD348D.JPG',
    imageAlt:
      'Modern three-story gray-brick rowhouses with recessed balconies and black-framed windows',
    description:
      'Architecturally distinctive attached residences positioned for durable occupancy and long-term neighborhood appreciation.',
  },
  {
    id: 'md-twilight',
    category: 'INVESTMENT',
    location: 'Maryland',
    image: '/images/IMG_4539.JPG',
    imageAlt:
      'Row of classic Mid-Atlantic colonial townhomes illuminated warmly at twilight',
    description:
      'High-performing Mid-Atlantic residential holdings structured for reliable cash flow and disciplined capital stewardship.',
  },
] as const

export const WHY_PILLARS = [
  {
    number: '01',
    title: 'DMV Market Expertise',
    description:
      'Deep hyper-local insight across Washington, D.C., Maryland, and Northern Virginia informs every pricing, leasing, and acquisition decision.',
  },
  {
    number: '02',
    title: 'Hands-On Management',
    description:
      'We treat every property as if it were our own — overseeing tenant placement, preventative maintenance, and day-to-day operations with rigor.',
  },
  {
    number: '03',
    title: 'Strategic Acquisitions & Sales',
    description:
      'From sourcing off-market investment properties to executing comparative market analyses and negotiations, we maximize long-term asset value.',
  },
  {
    number: '04',
    title: 'Transparent Owner Partnership',
    description:
      'Clear financial reporting and responsive communication empower local, out-of-state, and international investors to hold with confidence.',
  },
] as const

export const CORE_SERVICES: ServiceCapability[] = [
  {
    number: '01',
    title: 'Investor Property Management',
    description:
      'End-to-end operational stewardship engineered to protect physical assets, stabilize occupancy, and maximize net operating income.',
  },
  {
    number: '02',
    title: 'Residential & Commercial Property Sales',
    description:
      'Full-representation brokerage for single-family, multi-unit, and commercial transactions across the greater DMV Area.',
  },
  {
    number: '03',
    title: 'Property Marketing & Listing Services',
    description:
      'Targeted positioning and presentation that attract qualified tenants, buyers, and institutional-minded investors.',
  },
  {
    number: '04',
    title: 'Investment Analysis & Consulting',
    description:
      'Disciplined underwriting, cash-flow modeling, and scenario planning to evaluate acquisitions and portfolio strategy.',
  },
  {
    number: '05',
    title: 'Property Management Solutions',
    description:
      'Customized management frameworks tailored for single-asset owners as well as expanding multi-property portfolios.',
  },
  {
    number: '06',
    title: 'Tenant Placement Services',
    description:
      'Rigorous screening, lease structuring, and onboarding designed to reduce vacancy and cultivate reliable long-term tenancy.',
  },
  {
    number: '07',
    title: 'Market Valuation & Pricing Strategies',
    description:
      'Data-backed rent and sale pricing anchored in real-time DMV submarket comparables and absorption trends.',
  },
  {
    number: '08',
    title: 'Real Estate Portfolio Growth Planning',
    description:
      'Long-horizon advisory that aligns refinancing, acquisitions, and dispositions with your wealth-building objectives.',
  },
]

export const ACQUISITION_SERVICES: ServiceCapability[] = [
  {
    number: '01',
    title: 'High-Return Opportunity Identification',
    description:
      'Pinpoint residential and commercial properties across the DMV with compelling yield and appreciation fundamentals.',
  },
  {
    number: '02',
    title: 'Cash Flow & ROI Analysis',
    description:
      'Comprehensive financial underwriting covering operating expenses, rent projections, cap rates, and total return scenarios.',
  },
  {
    number: '03',
    title: 'Off-Market & Distressed Sourcing',
    description:
      'Leverage local brokerage relationships to uncover off-market and value-add opportunities before broad market competition.',
  },
  {
    number: '04',
    title: 'Purchase Negotiation & Due Diligence',
    description:
      'Negotiate favorable acquisition terms while coordinating thorough inspections, appraisals, and closing execution.',
  },
]

export const SELLING_SERVICES: ServiceCapability[] = [
  {
    number: '01',
    title: 'Targeted Buyer & Investor Marketing',
    description:
      'Market properties directly to qualified retail buyers and active regional, national, and international investors.',
  },
  {
    number: '02',
    title: 'Comparative Market Analysis (CMA)',
    description:
      'Detailed neighborhood valuation benchmarking to establish clear market positioning and defend asking price.',
  },
  {
    number: '03',
    title: 'Value-Maximizing Pricing Strategy',
    description:
      'Strategic launch pricing and private showings or open houses orchestrated to drive competitive offer activity.',
  },
  {
    number: '04',
    title: 'Offer Negotiation & Contract-to-Closing',
    description:
      'Disciplined negotiation and attentive transaction management from executed contract through a seamless closing.',
  },
]

export const PROCESS_STEPS: ServiceCapability[] = [
  {
    number: '01',
    title: 'Discovery',
    description:
      'We align on your investment horizon, cash-flow targets, risk profile, and existing DMV holdings.',
  },
  {
    number: '02',
    title: 'Strategy & Analysis',
    description:
      'We build a tailored valuation, acquisition, leasing, or management plan backed by local market data.',
  },
  {
    number: '03',
    title: 'Execution & Operations',
    description:
      'Our team handles marketing, negotiations, tenant placement, maintenance, and day-to-day oversight.',
  },
  {
    number: '04',
    title: 'Portfolio Growth',
    description:
      'Through transparent reporting and ongoing advisory, we protect asset value and scale your real estate portfolio.',
  },
]

export const ABOUT_VALUES: ServiceCapability[] = [
  {
    number: '01',
    title: 'Discipline',
    description:
      'Every valuation, acquisition, and leasing decision is anchored in conservative underwriting and local DMV market fundamentals.',
  },
  {
    number: '02',
    title: 'Accountability',
    description:
      'We treat every property as if it were our own — taking direct ownership of outcomes, timelines, and asset condition.',
  },
  {
    number: '03',
    title: 'Transparency',
    description:
      'Clear communication and structured reporting ensure owners have complete visibility into performance at every stage.',
  },
  {
    number: '04',
    title: 'Asset Protection',
    description:
      'Proactive stewardship, vetted tenancy, and preventive care safeguard capital and preserve long-term equity value.',
  },
]

export const CLIENT_PROFILES = [
  {
    title: 'Local Owners',
    role: 'DMV AREA MARKET EXPERTISE',
    image: '/images/IMG_4538.JPG',
    imageAlt: 'Contemporary three-story townhomes in the DMV Area',
    description:
      'Hands-on operational support, strategic leasing, and brokerage guidance for property owners living and investing throughout DC, Maryland, and Virginia.',
  },
  {
    title: 'Out-of-State Investors',
    role: 'REMOTE OWNER SUPPORT',
    image: '/images/168AAB29-C9E0-4E49-9F05-1DAC04DD348D.JPG',
    imageAlt: 'Modern three-story brick rowhouses in Northern Virginia',
    description:
      'Dependable on-the-ground representation, vendor coordination, and transparent monthly reporting for owners managing DMV holdings from afar.',
  },
  {
    title: 'International Investors',
    role: 'GLOBAL INVESTOR GUIDANCE',
    image: '/images/IMG_4539.JPG',
    imageAlt: 'Twilight colonial townhome row in Maryland',
    description:
      'Turnkey acquisition advisory, tenant placement, and full-service asset stewardship built for global investors entering the US capital region.',
  },
] as const

export const PORTFOLIO_PROPERTIES: PropertyItem[] = [
  {
    id: 'contemporary-townhomes',
    title: 'Contemporary Gabled Townhomes',
    category: 'residential',
    categoryLabel: 'RESIDENTIAL',
    typeLabel: 'TOWNHOMES',
    scaleLabel: 'DMV URBAN',
    status: 'STABILIZED',
    location: 'WASHINGTON, D.C.',
    image: '/images/IMG_4538.JPG',
    imageAlt: 'Contemporary gabled townhomes at dusk with brick and slate exterior',
    summary:
      'Modern multi-level townhome residences managed with rigorous tenant screening, preventative care, and strong rent retention.',
  },
  {
    id: 'brick-rowhouses',
    title: 'Modern Brick Rowhouses',
    category: 'residential',
    categoryLabel: 'RESIDENTIAL',
    typeLabel: 'MULTI-UNIT',
    scaleLabel: 'ATTACHED HOMES',
    status: 'STABILIZED',
    location: 'NORTHERN VIRGINIA',
    image: '/images/168AAB29-C9E0-4E49-9F05-1DAC04DD348D.JPG',
    imageAlt: 'Modern three-story gray-brick rowhouses with black-framed windows',
    summary:
      'Three-story brick residences offering high-demand transit access, institutional maintenance standards, and steady occupancy.',
  },
  {
    id: 'suburban-collection',
    title: 'Suburban Single-Family Collection',
    category: 'residential',
    categoryLabel: 'RESIDENTIAL',
    typeLabel: 'SINGLE-FAMILY',
    scaleLabel: 'RESIDENTIAL',
    status: 'VALUE-ADD',
    location: 'MARYLAND',
    image: '/images/dillon-kydd-2keCPb73aQY-unsplash.jpg',
    imageAlt: 'Sunlit modern brick-and-siding single-family suburban homes',
    summary:
      'Well-located single-family homes positioned through strategic pricing, curated renovations, and long-term tenant placement.',
  },
  {
    id: 'colonial-townhome-portfolio',
    title: 'Mid-Atlantic Townhome Portfolio',
    category: 'commercial',
    categoryLabel: 'COMMERCIAL & INVESTMENT',
    typeLabel: 'INVESTOR PORTFOLIO',
    scaleLabel: 'MULTI-HOME',
    status: 'STABILIZED',
    location: 'MARYLAND · DMV',
    image: '/images/IMG_4539.JPG',
    imageAlt: 'Row of five colonial-style townhomes illuminated at sunset',
    summary:
      'Multi-home investment portfolio acquired and stabilized with disciplined cash-flow underwriting and full-service oversight.',
  },
  {
    id: 'executive-office-suite',
    title: 'Executive Commercial Office',
    category: 'commercial',
    categoryLabel: 'COMMERCIAL & INVESTMENT',
    typeLabel: 'COMMERCIAL OFFICE',
    scaleLabel: 'ADVISORY & SALES',
    status: 'STABILIZED',
    location: 'WASHINGTON, D.C.',
    image: '/images/about-office.png',
    imageAlt: 'Minimalist executive commercial office interior overlooking city skyline',
    summary:
      'Commercial workspace advisory and asset representation tailored to professional tenants and long-term capital preservation.',
  },
  {
    id: 'twilight-investment-residence',
    title: 'Modern Architectural Residence',
    category: 'commercial',
    categoryLabel: 'COMMERCIAL & INVESTMENT',
    typeLabel: 'INVESTMENT ASSET',
    scaleLabel: 'ACQUISITION',
    status: 'VALUE-ADD',
    location: 'DMV AREA',
    image: '/images/contact-property.png',
    imageAlt: 'Modern twilight architectural residence with warm illuminated windows',
    summary:
      'High-appeal investment residence guided from acquisition due diligence through strategic lease-up and equity growth.',
  },
]

export const DMV_MARKETS = [
  { city: 'Washington', region: 'District of Columbia' },
  { city: 'Montgomery County', region: 'Maryland' },
  { city: 'Prince George’s County', region: 'Maryland' },
  { city: 'Anne Arundel County', region: 'Maryland' },
  { city: 'Arlington', region: 'Virginia' },
  { city: 'Alexandria', region: 'Virginia' },
  { city: 'Fairfax County', region: 'Virginia' },
  { city: 'Howard County', region: 'Maryland' },
] as const

export const SERVICE_OPTIONS = [
  { value: 'Property Management', label: 'Property Management' },
  { value: 'Investor Property Purchase', label: 'Investor Property Purchase' },
  { value: 'Property Selling', label: 'Property Selling' },
  { value: 'Commercial Real Estate', label: 'Commercial Real Estate' },
  { value: 'Investment Analysis & Consulting', label: 'Investment Analysis & Consulting' },
  { value: 'Tenant Placement Services', label: 'Tenant Placement Services' },
  { value: 'General Inquiry', label: 'General Inquiry' },
] as const
