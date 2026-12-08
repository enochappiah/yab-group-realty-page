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

export const SITE_EMAIL = 'contact@yabgroupllc.com'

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
    value: 1,
    suffix: '',
    displayOverride: 'LIHTC · HUD',
    label: 'Multifamily & Single-Family Compliance',
  },
  {
    value: 100,
    suffix: '%',
    label: 'Dedicated Asset & Client Stewardship',
  },
] as const

export const FEATURED_PROPERTIES = [
  {
    id: 'dc-townhomes',
    category: 'RESIDENTIAL & HOMEBUYER',
    location: 'Washington, D.C.',
    image: '/images/IMG_4538.JPG',
    imageAlt:
      'Contemporary gabled townhomes at dusk in the DMV area with slate siding and brick accents',
    description:
      'Contemporary urban townhomes represented for first-time and repeat homebuyers, and overseen with proactive maintenance and transparent owner reporting.',
  },
  {
    id: 'nova-rowhouses',
    category: 'MULTIFAMILY & AFFORDABLE HOUSING',
    location: 'Northern Virginia',
    image: '/images/168AAB29-C9E0-4E49-9F05-1DAC04DD348D.JPG',
    imageAlt:
      'Modern three-story gray-brick rowhouses with recessed balconies and black-framed windows',
    description:
      'Well-maintained multifamily and attached residential communities operated with LIHTC and HUD compliance precision, resident care, and durable occupancy.',
  },
  {
    id: 'md-twilight',
    category: 'SINGLE-FAMILY & INVESTMENT',
    location: 'Maryland',
    image: '/images/IMG_4539.JPG',
    imageAlt:
      'Row of classic Mid-Atlantic colonial townhomes illuminated warmly at twilight',
    description:
      'Single-family and multi-home Mid-Atlantic holdings structured for dependable cash flow, voucher-program readiness, and disciplined capital stewardship.',
  },
] as const

export const WHY_PILLARS = [
  {
    number: '01',
    title: 'Affordable Housing, LIHTC & HUD Expertise',
    description:
      'Specialized regulatory command across Low-Income Housing Tax Credit (LIHTC) and HUD-assisted multifamily and single-family properties — protecting compliance, inspection readiness, and long-term funding integrity.',
  },
  {
    number: '02',
    title: 'First-Time Buyers & Investor Representation',
    description:
      'Dedicated brokerage guidance tailored to first-time homebuyers navigating their milestone purchase as well as seasoned investors sourcing high-performing residential and commercial assets across DC, Maryland, and Virginia.',
  },
  {
    number: '03',
    title: 'People-Centered Operations & Asset Preservation',
    description:
      'We manage every community and home as if it were our own — uniting responsive resident service, preventative maintenance, and rigorous physical oversight to sustain asset value.',
  },
  {
    number: '04',
    title: 'Transparent Reporting & Local Accountability',
    description:
      'Audit-ready financial reporting, clear compliance documentation, and direct communication empower housing partners, local homeowners, out-of-state owners, and international investors to move forward with confidence.',
  },
] as const

export const AFFORDABLE_HOUSING_PILLARS: ServiceCapability[] = [
  {
    number: '01',
    title: 'LIHTC Program Compliance & Administration',
    description:
      'End-to-end management for Low-Income Housing Tax Credit (LIHTC) multifamily communities and scattered-site single-family homes — covering initial income eligibility certifications, annual recertifications, set-aside monitoring, and state HFA or syndicator audit readiness.',
  },
  {
    number: '02',
    title: 'HUD-Assisted & Voucher Housing Management',
    description:
      'Experienced oversight of HUD multifamily properties, Project-Based Section 8 (PBRA), and Housing Choice Voucher (HCV) single-family rentals, including HAP contract coordination, Fair Housing adherence, and local housing authority liaison across DC, Maryland, and Virginia.',
  },
  {
    number: '03',
    title: 'NSPIRE Readiness & Physical Asset Preservation',
    description:
      'Proactive preventative maintenance, unit turn management, capital improvement planning, and structured property inspections engineered to uphold HUD NSPIRE standards and elevate resident living environments.',
  },
  {
    number: '04',
    title: 'Financial Stewardship & Regulatory Reporting',
    description:
      'Disciplined operating budget administration, utility allowance and rent-schedule compliance, reserve oversight, and transparent monthly owner reporting built for housing developers, syndicators, and private portfolio owners.',
  },
]

export const CORE_SERVICES: ServiceCapability[] = [
  {
    number: '01',
    title: 'Affordable Housing, LIHTC & HUD Management',
    description:
      'Compliance-driven third-party management for LIHTC and HUD-assisted multifamily communities and single-family properties, uniting regulatory precision with resident-centered operations.',
  },
  {
    number: '02',
    title: 'Multifamily & Single-Family Property Management',
    description:
      'Full-service operational stewardship for apartment communities, townhomes, and scattered-site single-family portfolios designed to stabilize occupancy and protect net operating income.',
  },
  {
    number: '03',
    title: 'Resident Placement & Occupancy Compliance',
    description:
      'Thorough Fair Housing-compliant screening, income verification, lease execution, and onboarding engineered to reduce turnover and cultivate respectful, long-term communities.',
  },
  {
    number: '04',
    title: 'Residential Brokerage for First-Time & Repeat Buyers',
    description:
      'Dedicated buyer representation guiding first-time homebuyers, relocating households, and move-up buyers through financing readiness, neighborhood selection, negotiation, and closing.',
  },
  {
    number: '05',
    title: 'Investor & Commercial Property Sales',
    description:
      'Full-representation brokerage for single-family rentals, multifamily assets, and commercial transactions across Washington, D.C., Maryland, and Northern Virginia.',
  },
  {
    number: '06',
    title: 'Property Marketing & Listing Services',
    description:
      'Strategic positioning, photography, and targeted distribution that attract qualified retail homebuyers, prospective residents, and active regional or institutional investors.',
  },
  {
    number: '07',
    title: 'Market Valuation & Investment Underwriting',
    description:
      'Data-backed Comparative Market Analyses (CMAs), rent-comparability studies, and cash-flow modeling grounded in real-time DMV submarket fundamentals.',
  },
  {
    number: '08',
    title: 'Portfolio Growth & Asset Preservation Planning',
    description:
      'Long-horizon advisory aligning acquisitions, dispositions, capital planning, and refinancing with your homeownership or multi-asset wealth objectives.',
  },
]

export const FIRST_TIME_BUYER_SERVICES: ServiceCapability[] = [
  {
    number: '01',
    title: 'Step-by-Step Homebuyer Consultation',
    description:
      'Clear, unhurried guidance from initial budget planning to closing day so first-time homebuyers understand every milestone, contingency, and cost before making an offer.',
  },
  {
    number: '02',
    title: 'Financing & DMV Assistance Program Navigation',
    description:
      'Coordination with trusted local lenders familiar with FHA, VA, and conventional loans as well as regional first-time buyer initiatives across Washington, D.C., Maryland, and Virginia.',
  },
  {
    number: '03',
    title: 'Neighborhood & Property Curation',
    description:
      'Tailored home searches matching your commute, lifestyle, and long-term resale fundamentals across single-family homes, townhomes, and condominiums throughout the DMV.',
  },
  {
    number: '04',
    title: 'Offer Strategy, Inspections & Closing Advocacy',
    description:
      'Data-driven contract structuring, thorough home inspection and appraisal coordination, and steady representation at the negotiating table through key handover.',
  },
]

export const ACQUISITION_SERVICES: ServiceCapability[] = [
  {
    number: '01',
    title: 'High-Return Opportunity Identification',
    description:
      'Pinpoint single-family, multifamily, affordable-housing, and commercial properties across the DMV with compelling yield and long-term appreciation fundamentals.',
  },
  {
    number: '02',
    title: 'Cash Flow & ROI Underwriting',
    description:
      'Comprehensive financial modeling covering operating expenses, market and program rent schedules, cap rates, financing scenarios, and total return projections.',
  },
  {
    number: '03',
    title: 'Off-Market & Value-Add Sourcing',
    description:
      'Leverage deep local brokerage relationships to uncover off-market, repositioning, and portfolio opportunities ahead of broad market competition.',
  },
  {
    number: '04',
    title: 'Purchase Negotiation & Due Diligence',
    description:
      'Negotiate favorable acquisition terms while coordinating physical inspections, rent-roll and compliance reviews, appraisals, and seamless closing execution.',
  },
]

export const SELLING_SERVICES: ServiceCapability[] = [
  {
    number: '01',
    title: 'Targeted Homebuyer & Investor Marketing',
    description:
      'Position listings directly in front of qualified first-time and move-up homebuyers alongside active regional, national, and international real estate investors.',
  },
  {
    number: '02',
    title: 'Comparative Market Analysis (CMA)',
    description:
      'Granular neighborhood valuation benchmarking and property-condition analysis to establish defensible pricing and maximize seller equity.',
  },
  {
    number: '03',
    title: 'Value-Maximizing Pricing & Launch Strategy',
    description:
      'Curated staging guidance, strategic launch pricing, and professionally managed showings designed to generate strong, qualified offer activity.',
  },
  {
    number: '04',
    title: 'Offer Negotiation & Contract-to-Closing',
    description:
      'Disciplined negotiation of price, contingencies, and timelines paired with proactive transaction management from executed contract through settlement.',
  },
]

export const PROCESS_STEPS: ServiceCapability[] = [
  {
    number: '01',
    title: 'Discovery & Alignment',
    description:
      'We align on your goals — whether onboarding a LIHTC or HUD property, purchasing your first home, selling a residence, or expanding an investment portfolio.',
  },
  {
    number: '02',
    title: 'Strategy & Compliance Plan',
    description:
      'We craft a tailored management, regulatory compliance, homebuying, valuation, or acquisition roadmap backed by current DMV market intelligence.',
  },
  {
    number: '03',
    title: 'Execution & Operations',
    description:
      'Our team leads negotiations, contract milestones, resident placement, income certifications, preventative maintenance, and daily property operations.',
  },
  {
    number: '04',
    title: 'Lasting Stewardship',
    description:
      'Through audit-ready reporting, attentive client care, and ongoing advisory, we safeguard compliance, preserve asset quality, and support long-term equity growth.',
  },
]

export const ABOUT_VALUES: ServiceCapability[] = [
  {
    number: '01',
    title: 'Regulatory Integrity',
    description:
      'Every LIHTC, HUD, Fair Housing, and brokerage obligation is upheld with meticulous documentation, proactive compliance monitoring, and ethical representation.',
  },
  {
    number: '02',
    title: 'People-Centered Stewardship',
    description:
      'We treat every property and client relationship as if it were our own — fostering well-maintained communities for residents and confident milestones for homebuyers and owners.',
  },
  {
    number: '03',
    title: 'Transparency',
    description:
      'Clear communication, audit-ready financial reporting, and candid market advice give owners, housing partners, and buyers complete visibility at every stage.',
  },
  {
    number: '04',
    title: 'Asset Protection',
    description:
      'Preventative care, inspection readiness, vetted occupancy, and disciplined underwriting safeguard physical condition and preserve long-term equity value.',
  },
]

export const CLIENT_PROFILES = [
  {
    title: 'Affordable Housing & Portfolio Owners',
    role: 'LIHTC · HUD · MULTIFAMILY & SINGLE-FAMILY',
    image: '/images/168AAB29-C9E0-4E49-9F05-1DAC04DD348D.JPG',
    imageAlt: 'Modern three-story brick multifamily residences in Northern Virginia',
    description:
      'Compliance-driven property management, NSPIRE readiness, and transparent financial stewardship for owners and developers of LIHTC, HUD-assisted, and market-rate communities.',
  },
  {
    title: 'First-Time & Residential Homebuyers',
    role: 'PERSONALIZED BUYER & SELLER REPRESENTATION',
    image: '/images/IMG_4538.JPG',
    imageAlt: 'Contemporary three-story townhomes in the DMV Area',
    description:
      'Clear, step-by-step brokerage guidance for first-time buyers, growing families, and homeowners navigating purchases and sales across Washington, D.C., Maryland, and Virginia.',
  },
  {
    title: 'Local, Out-of-State & Global Investors',
    role: 'STRATEGIC ACQUISITIONS & REMOTE STEWARDSHIP',
    image: '/images/IMG_4539.JPG',
    imageAlt: 'Twilight colonial townhome row in Maryland',
    description:
      'Disciplined acquisition underwriting, dependable on-the-ground representation, and full-lifecycle asset management for regional, national, and international investors.',
  },
] as const

export const PORTFOLIO_PROPERTIES: PropertyItem[] = [
  {
    id: 'contemporary-townhomes',
    title: 'Contemporary Gabled Townhomes',
    category: 'residential',
    categoryLabel: 'RESIDENTIAL & HOMEBUYER',
    typeLabel: 'TOWNHOMES',
    scaleLabel: 'FIRST-TIME & MOVE-UP',
    status: 'STABILIZED',
    location: 'WASHINGTON, D.C.',
    image: '/images/IMG_4538.JPG',
    imageAlt: 'Contemporary gabled townhomes at dusk with brick and slate exterior',
    summary:
      'Modern multi-level urban townhomes suited for first-time homebuyers and long-term owners, supported with attentive management and preventative care.',
  },
  {
    id: 'brick-rowhouses',
    title: 'Modern Brick Multifamily Residences',
    category: 'residential',
    categoryLabel: 'AFFORDABLE & MULTIFAMILY',
    typeLabel: 'MULTIFAMILY · LIHTC / HUD',
    scaleLabel: 'COMPLIANCE MANAGED',
    status: 'STABILIZED',
    location: 'NORTHERN VIRGINIA',
    image: '/images/168AAB29-C9E0-4E49-9F05-1DAC04DD348D.JPG',
    imageAlt: 'Modern three-story gray-brick rowhouses with black-framed windows',
    summary:
      'Transit-oriented multifamily residences operated with disciplined LIHTC and HUD occupancy compliance, NSPIRE inspection readiness, and steady resident retention.',
  },
  {
    id: 'suburban-collection',
    title: 'Suburban Single-Family Collection',
    category: 'residential',
    categoryLabel: 'SINGLE-FAMILY & HUD READY',
    typeLabel: 'SINGLE-FAMILY',
    scaleLabel: 'HOMEBUYER & VOUCHER',
    status: 'VALUE-ADD',
    location: 'MARYLAND',
    image: '/images/dillon-kydd-2keCPb73aQY-unsplash.jpg',
    imageAlt: 'Sunlit modern brick-and-siding single-family suburban homes',
    summary:
      'Well-located single-family homes ideal for first-time buyers as well as scattered-site HUD voucher and market-rate rental portfolios.',
  },
  {
    id: 'colonial-townhome-portfolio',
    title: 'Mid-Atlantic Townhome Portfolio',
    category: 'commercial',
    categoryLabel: 'COMMERCIAL & INVESTMENT',
    typeLabel: 'MULTIFAMILY & SCATTERED-SITE',
    scaleLabel: 'INVESTOR PORTFOLIO',
    status: 'STABILIZED',
    location: 'MARYLAND · DMV',
    image: '/images/IMG_4539.JPG',
    imageAlt: 'Row of five colonial-style townhomes illuminated at sunset',
    summary:
      'Multi-home residential investment portfolio acquired and stabilized with disciplined cash-flow underwriting, regulatory oversight, and full-service management.',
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
      'High-appeal residential investment guided from acquisition due diligence through strategic lease-up, operational stabilization, and equity growth.',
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
  {
    value: 'Affordable Housing Management (LIHTC / HUD)',
    label: 'Affordable Housing Management (LIHTC / HUD)',
  },
  {
    value: 'Multifamily & Single-Family Property Management',
    label: 'Multifamily & Single-Family Property Management',
  },
  {
    value: 'First-Time Homebuyer Guidance',
    label: 'First-Time Homebuyer Guidance',
  },
  {
    value: 'Residential & Investor Property Purchase',
    label: 'Residential & Investor Property Purchase',
  },
  { value: 'Property Selling', label: 'Property Selling' },
  { value: 'Commercial Real Estate', label: 'Commercial Real Estate' },
  { value: 'Tenant Placement & Leasing', label: 'Tenant Placement & Leasing' },
  { value: 'General Inquiry', label: 'General Inquiry' },
] as const
