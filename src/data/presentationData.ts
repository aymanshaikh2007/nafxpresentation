export type PotentialPurchase = 'MEDIUM' | 'MEDIUM–HIGH' | 'HIGH' | 'VERY HIGH';
export type WebsiteRequirement = 'High' | 'Very High';
export type BudgetPotential = 'Medium' | 'Medium–High' | 'High';

export interface BusinessOutcome {
  id: string;
  number: string;
  title: string;
  mechanism: string;
  impact: string;
}

export interface MarketAdoptionCategory {
  id: string;
  category: string;
  percentage: number;
  phoneListedNote: string;
  opportunityNote: string;
}

export interface TargetGap {
  id: string;
  title: string;
  symptom: string;
  nafxAngle: string;
}

export interface PrimaryNiche {
  id: 'wedding' | 'coaching' | 'restaurants' | 'salons' | 'travel';
  index: string;
  shortLabel: string;
  title: string;
  potentialPurchase: PotentialPurchase;
  targetBusinesses: string[];
  whyTheyNeedWebsites: string;
  marketInsightSource: string;
  marketInsightStats: { value: string; label: string }[];
  marketInsightSummary: string;
  servicesBenefits: { service: string; benefit: string }[];
  salesApproach: string;
  whyAttractive: string;
  demoUrl: string;
  heroImage: string;
}

export interface SecondaryNiche {
  id: 'realestate' | 'healthcare' | 'gyms' | 'interiors' | 'd2c';
  index: string;
  title: string;
  potentialPurchase: PotentialPurchase;
  targetBusinesses: string[];
  websiteOpportunities: string[];
  businessBenefit: string;
  demoUrl: string;
  heroImage?: string;
}

export interface MatrixRow {
  priority: number;
  industry: string;
  tier: 'Primary' | 'Secondary';
  websiteRequirement: WebsiteRequirement;
  budgetPotential: BudgetPotential;
  potentialPurchase: PotentialPurchase;
}

export interface ClientIndicator {
  id: string;
  observation: string;
  businessOpportunity: string;
}

export type DecisionStatus = 'Pending' | 'In Discussion' | 'Finalised';

export interface MeetingDecision {
  id: number;
  question: string;
  defaultFocus: string;
  status: DecisionStatus;
  note: string;
}

export const GENERATED_IMAGES = {
  wedding: '/src/assets/images/sample_wedding_hero_1795928379686.jpg',
  coaching: '/src/assets/images/sample_coaching_hero_1795928379222.jpg',
  restaurants: '/src/assets/images/sample_restaurant_hero_1795928380832.jpg',
  salons: '/src/assets/images/sample_salon_hero_1795928381791.jpg',
  travel: '/src/assets/images/sample_travel_hero_1795928381192.jpg',
  interiorRealestate: '/src/assets/images/sample_interior_realestate_1795928381306.jpg',
} as const;

export const PRESENTATION_SECTIONS = [
  { id: 'intro', label: 'Briefing Cover' },
  { id: 'executive-summary', label: 'Executive Summary' },
  { id: 'market-opportunity', label: 'Market Opportunity' },
  { id: 'primary-niches', label: 'Primary Niches' },
  { id: 'secondary-niches', label: 'Secondary Niches' },
  { id: 'prioritisation-matrix', label: 'Prioritisation Matrix' },
  { id: 'client-scoring', label: 'Client Scoring' },
  { id: 'meeting-decisions', label: 'Meeting Decisions' },
] as const;

export const CORE_STRATEGY_QUOTE =
  "We shouldn't target businesses simply because they don't have websites. We should target businesses where having a professional website can directly help generate revenue, enquiries, bookings or sales.";

export const BUSINESS_OUTCOMES: BusinessOutcome[] = [
  {
    id: 'enquiries',
    number: '01',
    title: 'Generating customer enquiries',
    mechanism: 'Structured lead-capture forms, WhatsApp routing, and service-specific landing flows.',
    impact: 'Captures high-intent search visitors before they call a competitor.',
  },
  {
    id: 'bookings',
    number: '02',
    title: 'Increasing bookings and appointments',
    mechanism: 'Self-serve table reservations, demo class slots, and salon appointment scheduling.',
    impact: 'Reduces manual phone friction and raises off-peak slot utilisation.',
  },
  {
    id: 'acquisition',
    number: '03',
    title: 'Attracting new customers',
    mechanism: 'Google Search discoverability for local intent queries beyond follower-locked social feeds.',
    impact: 'Expands reach to buyers actively searching by city, budget, or specialty.',
  },
  {
    id: 'credibility',
    number: '04',
    title: 'Building business credibility',
    mechanism: 'Verified testimonials, past results, faculty or team credentials, and transparent pricing.',
    impact: 'Justifies premium fees for high-ticket purchases like weddings, coaching, and interiors.',
  },
  {
    id: 'showcase',
    number: '05',
    title: 'Showcasing products and services',
    mechanism: 'Filterable portfolios, digital menus, course catalogues, and itinerary comparisons.',
    impact: 'Qualifies buyers visually before the first sales conversation even begins.',
  },
  {
    id: 'revenue',
    number: '06',
    title: 'Increasing sales and revenue',
    mechanism: 'Direct package enquiries, online ordering, payment links, and repeat D2C checkouts.',
    impact: 'Turns passive online impressions into measurable pipeline and closed revenue.',
  },
];

export const MARKET_OPPORTUNITY_STATS = [
  {
    id: 'businesses-analysed',
    rawTarget: 1555278,
    displayFormatter: 'indian' as const,
    suffix: '',
    label: 'Local businesses analysed',
    context: 'Across 3,562 Indian cities and towns',
  },
  {
    id: 'cities-towns',
    rawTarget: 3562,
    displayFormatter: 'standard' as const,
    suffix: '',
    label: 'Indian cities & towns covered',
    context: 'Sunaam Research 2026 national dataset',
  },
  {
    id: 'ground-website',
    rawTarget: 18,
    displayFormatter: 'standard' as const,
    suffix: '%',
    label: 'Businesses mapped on the ground listing a website',
    context: 'Massive greenfield offline-to-online gap',
  },
  {
    id: 'online-website',
    rawTarget: 72,
    displayFormatter: 'standard' as const,
    prefix: '~',
    suffix: '%',
    label: 'Businesses with an online footprint listing a website',
    context: 'Remaining ~28% rely on listings/social only',
  },
];

export const MARKET_DISCLAIMER =
  'Note: The 18% and 72% figures come from two different datasets and should not be treated as directly comparable website-adoption rates for all Indian businesses.';

export const CATEGORY_ADOPTION_DATA: MarketAdoptionCategory[] = [
  {
    id: 'clinics',
    category: 'Clinics & Hospitals',
    percentage: 69.9,
    phoneListedNote: 'High search intent for doctor credentials & appointment booking',
    opportunityNote: 'Replace static directories with direct patient slot booking & doctor profiles.',
  },
  {
    id: 'education',
    category: 'Schools & Education',
    percentage: 66.3,
    phoneListedNote: 'Meritto 2025: 71.78% of student leads originate digitally',
    opportunityNote: 'High ticket value per admission; strong ROI from structured course & fee pages.',
  },
  {
    id: 'salons',
    category: 'Salons & Spas',
    percentage: 56.0,
    phoneListedNote: '96.9% list a phone number — 40.9% still lack a proper site',
    opportunityNote: 'Service menus, bridal portfolios, and WhatsApp booking convert visual traffic.',
  },
  {
    id: 'restaurants',
    category: 'Restaurants & Cafes',
    percentage: 48.5,
    phoneListedNote: '87.4% list a phone number — over half lack an owned website',
    opportunityNote: 'Reduce aggregator commission dependency with direct menus, offers & table booking.',
  },
  {
    id: 'gyms',
    category: 'Gyms & Sports Centres',
    percentage: 45.1,
    phoneListedNote: 'Lowest website adoption among top local service categories',
    opportunityNote: 'Membership plans, transformation proof, and free-trial lead capture.',
  },
];

export const TARGET_GAPS: TargetGap[] = [
  {
    id: 'no-website',
    title: 'No website',
    symptom: 'Invisible on Google Search when buyers research providers directly.',
    nafxAngle: 'Launch a conversion-focused brand presence within 7–14 days.',
  },
  {
    id: 'outdated-website',
    title: 'Outdated website',
    symptom: 'Slow mobile load, broken layout, or 2016 aesthetics hurting buyer trust.',
    nafxAngle: 'Modern redesign focused on credibility and mobile speed.',
  },
  {
    id: 'no-enquiries',
    title: 'Website does not generate enquiries',
    symptom: 'Static brochure site with buried contact details and zero CTA flow.',
    nafxAngle: 'Restructure around outcome-led packages, proof, and instant lead forms.',
  },
  {
    id: 'social-only',
    title: 'Instagram/WhatsApp-only dependency',
    symptom: 'Packages, pricing, and FAQs trapped in DMs and unsearchable reels.',
    nafxAngle: 'Turn Instagram traffic into organised website enquiries and bookings.',
  },
  {
    id: 'missing-features',
    title: 'Missing booking/catalogue/payment features',
    symptom: 'Customers cannot view menus, compare itineraries, or pay deposits online.',
    nafxAngle: 'Add interactive catalogues, booking calendars, and payment integration.',
  },
];

export const PRIMARY_NICHES: PrimaryNiche[] = [
  {
    id: 'wedding',
    index: '01',
    shortLabel: 'Wedding & Events',
    title: 'Wedding Photography & Event Businesses',
    potentialPurchase: 'HIGH',
    targetBusinesses: [
      'Wedding Photographers',
      'Pre-Wedding Photographers',
      'Photography Studios',
      'Wedding Planners',
      'Event Management Companies',
      'Wedding Venues',
      'Cinematic Wedding Videographers',
    ],
    whyTheyNeedWebsites:
      'Couples and families evaluate aesthetics, full wedding stories, and package tiers before shortlisting a studio. Instagram grids alone compress quality and bury pricing/availability.',
    marketInsightSource: 'WeddingWire India – Wedding Industry Report 2025',
    marketInsightStats: [
      { value: '77%', label: 'Couples identified wedding photographers as a popular vendor category' },
      { value: '33%', label: 'Used Google Search to research wedding vendors' },
      { value: '30%', label: 'Used dedicated wedding-related websites to shortlist' },
    ],
    marketInsightSummary:
      'One-third of couples research vendors on Google where Instagram-only studios cannot rank effectively.',
    servicesBenefits: [
      { service: 'Portfolio Gallery', benefit: 'Showcases full curated stories by ceremony and venue style' },
      { service: 'Wedding Albums', benefit: 'Demonstrates consistency across multi-day events, not single reels' },
      { service: 'Packages & Pricing', benefit: 'Pre-qualifies budgets before discovery calls' },
      { service: 'Testimonials', benefit: 'Builds family trust for high-ticket emotional bookings' },
      { service: 'Enquiry Forms', benefit: 'Captures wedding dates, city, and budget upfront' },
      { service: 'WhatsApp Integration', benefit: 'Instant brochure and availability follow-up' },
      { service: 'Instagram Integration', benefit: 'Syncs latest highlights with an owned conversion hub' },
    ],
    salesApproach:
      'We can create a premium photography website that showcases your work professionally, helps potential customers explore your packages and converts website visitors into wedding enquiries.',
    whyAttractive:
      'High average order values (₹80K–₹5L+ per wedding) mean a single additional booking pays for the entire website multiple times over.',
    demoUrl: 'https://aaravmeerastudio.in',
    heroImage: GENERATED_IMAGES.wedding,
  },
  {
    id: 'coaching',
    index: '02',
    shortLabel: 'Coaching & EdTech',
    title: 'Coaching Institutes & Educational Businesses',
    potentialPurchase: 'VERY HIGH',
    targetBusinesses: [
      'JEE/NEET Coaching Centres',
      'IELTS Institutes',
      'Computer Training Institutes',
      'Skill Development Centres',
      'Professional Training Academies',
      'Private Educational Institutes',
      'Language Learning Centres',
      'Competitive Examination Institutes',
    ],
    whyTheyNeedWebsites:
      'Parents and students compare faculty track records, past selections, batch timings, and fee structures before visiting an office or paying admission deposits.',
    marketInsightSource: 'Meritto – Enrolment Index 2025 (2.3+ crore student leads analysed)',
    marketInsightStats: [
      { value: '71.78%', label: 'Student leads contributed by digital channels' },
      { value: '77.96%', label: 'Applications originating from digital channels' },
      { value: '61.55%', label: 'Total enrolments driven by digital channels' },
    ],
    marketInsightSummary:
      'Digital channels drive the majority of leads, applications, and final enrolments across Indian education.',
    servicesBenefits: [
      { service: 'Course Catalogue', benefit: 'Organises batches, eligibility, and syllabi clearly' },
      { service: 'Faculty Profiles', benefit: 'Establishes academic authority and parent confidence' },
      { service: 'Admission Forms', benefit: 'Captures student details and target exam year directly' },
      { service: 'Results Section', benefit: 'Highlights toppers, ranks, and selection ratios' },
      { service: 'Fee Structure', benefit: 'Reduces repetitive phone queries with transparent plans' },
      { service: 'Demo Class Booking', benefit: 'Converts hesitant visitors into classroom attendees' },
      { service: 'Testimonials', benefit: 'Social proof from alumni and parents' },
      { service: 'WhatsApp Integration', benefit: 'Automated counselling and prospectus sharing' },
    ],
    salesApproach:
      'We can build a professional educational platform where students can explore your courses, understand your institute, check faculty details and directly enquire about admissions.',
    whyAttractive:
      'Predictable annual intake cycles, recurring multi-year revenue per student, and proven digital ROI make coaching institutes eager buyers.',
    demoUrl: 'https://apexscholars.edu.in',
    heroImage: GENERATED_IMAGES.coaching,
  },
  {
    id: 'restaurants',
    index: '03',
    shortLabel: 'Restaurants & Cafes',
    title: 'Restaurants, Cafes & Cloud Kitchens',
    potentialPurchase: 'MEDIUM–HIGH',
    targetBusinesses: [
      'Restaurants',
      'Cafes',
      'Bakeries',
      'Cloud Kitchens',
      'Catering Companies',
      'Dessert Shops',
      'Multi-Outlet Food Businesses',
      'Fine Dining Restaurants',
    ],
    whyTheyNeedWebsites:
      'Customers check menus, ambience photos, location, and table availability before dining out. Owned websites also help outlets capture direct catering and takeaway orders without 25–30% aggregator cuts.',
    marketInsightSource: 'Sunaam Research – November 2026',
    marketInsightStats: [
      { value: '48.5%', label: 'Restaurants & cafes with an online footprint listing a website' },
      { value: '87.4%', label: 'Listed a phone number — massive gap in owned web presence' },
      { value: '51.5%', label: 'Online-present food outlets still operating without a website' },
    ],
    marketInsightSummary:
      'Nearly 9 out of 10 food outlets list a phone number online, yet over half still do not own a website.',
    servicesBenefits: [
      { service: 'Digital Menu', benefit: 'Filterable dishes with dietary tags and live pricing' },
      { service: 'Food Gallery', benefit: 'Showcases plating and ambience to boost footfall' },
      { service: 'Online Ordering', benefit: 'Drives direct commission-free takeaway/cloud kitchen sales' },
      { service: 'Table Reservations', benefit: 'Fills weekend and group dining slots smoothly' },
      { service: 'Offers Section', benefit: 'Promotes weekday combos, chef specials, and events' },
      { service: 'Google Maps Integration', benefit: 'One-tap directions for nearby diners' },
      { service: 'WhatsApp Integration', benefit: 'Fast bulk catering and party-order enquiries' },
    ],
    salesApproach:
      'We can create a modern restaurant website where customers can explore your menu, view your dishes, check available offers and make reservations or enquiries.',
    whyAttractive:
      'High volume of local prospects across tier-1 and tier-2 cities, fast visual turnaround, and strong upsell potential for multi-outlet chains and catering brands.',
    demoUrl: 'https://saffronandhearth.in',
    heroImage: GENERATED_IMAGES.restaurants,
  },
  {
    id: 'salons',
    index: '04',
    shortLabel: 'Salons & Beauty',
    title: 'Salons & Beauty Businesses',
    potentialPurchase: 'MEDIUM–HIGH',
    targetBusinesses: [
      'Hair Salons',
      'Beauty Salons',
      'Nail Studios',
      'Skincare Clinics',
      'Makeup Artists',
      'Bridal Makeup Studios',
      'Spa Centres',
      'Premium Beauty Studios',
    ],
    whyTheyNeedWebsites:
      'Clients want transparent service rate cards, hygienically presented studio interiors, transformation proof, and frictionless appointment slots before booking high-margin treatments.',
    marketInsightSource: 'Sunaam Research – 2026',
    marketInsightStats: [
      { value: '56.0%', label: 'Salons & spas with an online footprint listing a website' },
      { value: '96.9%', label: 'Listed a phone number for bookings and enquiries' },
      { value: '44.0%', label: 'Active online salons still lacking a dedicated website' },
    ],
    marketInsightSummary:
      'Almost every salon lists a phone number online (96.9%), yet 44% still force clients to DM or call just to see prices.',
    servicesBenefits: [
      { service: 'Service Catalogue', benefit: 'Categorises hair, skin, nail, and spa treatments clearly' },
      { service: 'Price List', benefit: 'Eliminates DM price-check drop-offs' },
      { service: 'Appointment Booking', benefit: 'Captures date, preferred stylist, and service slot' },
      { service: 'Before & After Gallery', benefit: 'Proves transformation quality for bridal & colour work' },
      { service: 'Offers & Packages', benefit: 'Bundles bridal, grooming, and festive memberships' },
      { service: 'Testimonials', benefit: 'Reinforces hygiene and service consistency' },
      { service: 'Location & WhatsApp', benefit: 'Quick map pin and instant slot confirmation' },
    ],
    salesApproach:
      'We can build a premium salon website where customers can explore your services, check prices, view your work and book appointments easily.',
    whyAttractive:
      'Repeat monthly customer visits plus high-margin bridal packages create strong lifetime value; visual before/after galleries make website demos immediately persuasive.',
    demoUrl: 'https://atelierglow.in',
    heroImage: GENERATED_IMAGES.salons,
  },
  {
    id: 'travel',
    index: '05',
    shortLabel: 'Travel & Tourism',
    title: 'Travel Agencies & Tourism Businesses',
    potentialPurchase: 'HIGH',
    targetBusinesses: [
      'Travel Agencies',
      'Tour Operators',
      'Holiday Planners',
      'Adventure Tourism Companies',
      'International Travel Consultants',
      'Destination Management Companies',
      'Domestic Tour Operators',
      'Corporate Travel Agencies',
    ],
    whyTheyNeedWebsites:
      'Travellers never book multi-day domestic or international holidays from a single social post; they need structured day-by-day itineraries, inclusions, pricing comparisons, and trust signals.',
    marketInsightSource: 'Strategic Buyer Behaviour & Package Economics Analysis 2026',
    marketInsightStats: [
      { value: 'HIGH', label: 'Ticket value per family/group itinerary enquiry' },
      { value: 'Day-by-Day', label: 'Itinerary clarity required before deposit commitment' },
      { value: '24/7', label: 'Lead capture for international & seasonal packages' },
    ],
    marketInsightSummary:
      'Structured itinerary comparison and WhatsApp/payment-ready booking turn browsing travellers into qualified group enquiries.',
    servicesBenefits: [
      { service: 'Tour Packages', benefit: 'Highlights duration, group price, and departure dates' },
      { service: 'Destination Gallery', benefit: 'Inspires aspiration across curated domestic & global hubs' },
      { service: 'Itinerary Pages', benefit: 'Details day-wise stays, transfers, and inclusions' },
      { service: 'Booking Enquiry Forms', benefit: 'Captures travel dates, headcount, and budget tier' },
      { service: 'Testimonials', benefit: 'Builds trust for advance trip deposits' },
      { service: 'Package Comparison', benefit: 'Helps travellers choose Standard vs. Luxury tiers' },
      { service: 'WhatsApp & Payment Integration', benefit: 'Enables instant quote chats and token advances' },
    ],
    salesApproach:
      'We can create a professional travel website where customers can explore destinations, compare packages, view itineraries and directly enquire about their next trip.',
    whyAttractive:
      'High-value group and international bookings, seasonal campaign launches, and clear differentiation over WhatsApp PDF brochures.',
    demoUrl: 'https://meridianhorizon.in',
    heroImage: GENERATED_IMAGES.travel,
  },
];

export const SECONDARY_NICHES: SecondaryNiche[] = [
  {
    id: 'realestate',
    index: '06',
    title: 'Real Estate & Property Businesses',
    potentialPurchase: 'VERY HIGH',
    targetBusinesses: ['Property Developers', 'Boutique Brokerages', 'Commercial Leasing Firms', 'Luxury Villa Marketers'],
    websiteOpportunities: [
      'Interactive property search & configuration filters',
      'High-resolution project galleries & virtual tour embeds',
      'Floor-plan downloads & site-visit booking forms',
    ],
    businessBenefit: 'Captures high-intent buyer leads and lowers portal dependency for premium inventory.',
    demoUrl: 'https://veridianestates.in',
    heroImage: GENERATED_IMAGES.interiorRealestate,
  },
  {
    id: 'healthcare',
    index: '07',
    title: 'Healthcare & Medical Clinics',
    potentialPurchase: 'HIGH',
    targetBusinesses: ['Dental Clinics', 'Dermatology Centres', 'Multi-Specialty Clinics', 'Diagnostic Labs'],
    websiteOpportunities: [
      'Doctor qualification profiles & department pages',
      'Online appointment request & slot triage',
      'Treatment guides & Google Maps clinic directions',
    ],
    businessBenefit: 'Increases direct patient bookings and builds clinical credibility before first consultation.',
    demoUrl: 'https://pranacareclinic.in',
  },
  {
    id: 'gyms',
    index: '08',
    title: 'Gyms & Fitness Centres',
    potentialPurchase: 'HIGH',
    targetBusinesses: ['Strength & Conditioning Gyms', 'Pilates & Yoga Studios', 'CrossFit Boxes', 'Sports Academies'],
    websiteOpportunities: [
      'Membership plan comparison & annual pass promos',
      'Certified trainer profiles & transformation stories',
      'Free trial pass booking & WhatsApp consultation',
    ],
    businessBenefit: 'Converts local fitness searches (only 45.1% category adoption) into paid trial members.',
    demoUrl: 'https://ironandpulse.in',
  },
  {
    id: 'interiors',
    index: '09',
    title: 'Interior Designers & Architecture Firms',
    potentialPurchase: 'VERY HIGH',
    targetBusinesses: ['Residential Interior Studios', 'Turnkey Design Firms', 'Commercial Architects', 'Bespoke Kitchen Designers'],
    websiteOpportunities: [
      'Editorial project portfolio with sq.ft & style filters',
      'Interactive before-and-after spatial transformation views',
      'Project budget estimator & design consultation booking',
    ],
    businessBenefit: 'Commands higher design retainers by demonstrating execution calibre visually.',
    demoUrl: 'https://kalaandform.in',
    heroImage: GENERATED_IMAGES.interiorRealestate,
  },
  {
    id: 'd2c',
    index: '10',
    title: 'D2C & Clothing Brands',
    potentialPurchase: 'VERY HIGH',
    targetBusinesses: ['Boutique Apparel Labels', 'Ethnic & Handloom Brands', 'Streetwear & Footwear Startups', 'Jewellery & Accessory Labels'],
    websiteOpportunities: [
      'Direct storefront with category filters & size guides',
      'Slide-over cart drawer with coupon code checkout',
      'Self-serve order tracking & WhatsApp support',
    ],
    businessBenefit: 'Owns customer relationships and boosts repeat margins without marketplace commissions.',
    demoUrl: 'https://vastraloom.in',
  },
];

export const PRIORITISATION_MATRIX: MatrixRow[] = [
  { priority: 1, industry: 'Coaching Institutes & Educational Businesses', tier: 'Primary', websiteRequirement: 'Very High', budgetPotential: 'High', potentialPurchase: 'VERY HIGH' },
  { priority: 2, industry: 'Wedding Photography & Event Businesses', tier: 'Primary', websiteRequirement: 'Very High', budgetPotential: 'High', potentialPurchase: 'HIGH' },
  { priority: 3, industry: 'Travel Agencies & Tourism Businesses', tier: 'Primary', websiteRequirement: 'Very High', budgetPotential: 'High', potentialPurchase: 'HIGH' },
  { priority: 4, industry: 'Real Estate & Property Businesses', tier: 'Secondary', websiteRequirement: 'Very High', budgetPotential: 'High', potentialPurchase: 'VERY HIGH' },
  { priority: 5, industry: 'Interior Designers & Architecture Firms', tier: 'Secondary', websiteRequirement: 'Very High', budgetPotential: 'High', potentialPurchase: 'VERY HIGH' },
  { priority: 6, industry: 'D2C & Clothing Brands', tier: 'Secondary', websiteRequirement: 'Very High', budgetPotential: 'High', potentialPurchase: 'VERY HIGH' },
  { priority: 7, industry: 'Healthcare & Medical Clinics', tier: 'Secondary', websiteRequirement: 'High', budgetPotential: 'High', potentialPurchase: 'HIGH' },
  { priority: 8, industry: 'Salons & Beauty Businesses', tier: 'Primary', websiteRequirement: 'High', budgetPotential: 'Medium–High', potentialPurchase: 'MEDIUM–HIGH' },
  { priority: 9, industry: 'Restaurants, Cafes & Cloud Kitchens', tier: 'Primary', websiteRequirement: 'High', budgetPotential: 'Medium–High', potentialPurchase: 'MEDIUM–HIGH' },
  { priority: 10, industry: 'Gyms & Fitness Centres', tier: 'Secondary', websiteRequirement: 'High', budgetPotential: 'Medium', potentialPurchase: 'HIGH' },
];

export const MATRIX_BUDGET_NOTE =
  'Budget ratings are internal estimates for sales prioritisation, not verified average spending figures.';

export const IDEAL_CLIENT_INDICATORS: ClientIndicator[] = [
  {
    id: 'ind-1',
    observation: 'Active business with no website link in Google Profile or Instagram bio',
    businessOpportunity: 'Immediate greenfield build — business is already generating demand without an owned conversion hub.',
  },
  {
    id: 'ind-2',
    observation: 'Outdated, slow, or non-mobile-friendly website',
    businessOpportunity: 'High-trust redesign pitch — show mobile UX gaps side-by-side against modern competitors.',
  },
  {
    id: 'ind-3',
    observation: 'Website lacks clear enquiry forms, WhatsApp CTA, or booking flow',
    businessOpportunity: 'Conversion optimisation upgrade — turn existing traffic into measurable enquiries.',
  },
  {
    id: 'ind-4',
    observation: 'Heavy reliance on Instagram DMs or WhatsApp broadcasts for menus/catalogues',
    businessOpportunity: 'Structured digital catalogue or menu reduces staff DM time and increases self-serve discovery.',
  },
  {
    id: 'ind-5',
    observation: 'High-ticket service offering (weddings, coaching, interiors, real estate, travel)',
    businessOpportunity: 'Strong ROI narrative — just 1–2 extra closed clients cover the full website investment.',
  },
  {
    id: 'ind-6',
    observation: 'Strong Google Reviews (4.2★+) but weak or missing web presence',
    businessOpportunity: 'High-credibility business that already delivers great service and just needs digital polish.',
  },
  {
    id: 'ind-7',
    observation: 'Running paid ads or boosted Instagram posts straight to WhatsApp or DMs',
    businessOpportunity: 'Dedicated landing pages dramatically lower cost-per-lead and improve ad quality scores.',
  },
  {
    id: 'ind-8',
    observation: 'Multiple outlets, branches, or expanding batch/package offerings',
    businessOpportunity: 'Multi-location SEO pages, central enquiry routing, and scalable template retainer.',
  },
  {
    id: 'ind-9',
    observation: 'Consistent posting & engaged audience (Instagram follower count is an additional indicator, not a requirement)',
    businessOpportunity: 'Active marketing mindset signals openness to investing in digital growth assets.',
  },
];

export const INITIAL_MEETING_DECISIONS: MeetingDecision[] = [
  {
    id: 1,
    question: 'Which five niches should receive priority?',
    defaultFocus: 'Confirm Primary 5 vs. any Secondary high-ticket swaps (e.g., Interiors or Real Estate).',
    status: 'Pending',
    note: '',
  },
  {
    id: 2,
    question: 'What should our website pricing structure look like for each niche?',
    defaultFocus: 'Define Starter, Growth, and Custom tiers tailored to niche ticket sizes.',
    status: 'Pending',
    note: '',
  },
  {
    id: 3,
    question: 'Should we create separate reusable website templates for each industry?',
    defaultFocus: 'Standardise 5 demo-ready templates for rapid prospect previews and faster delivery.',
    status: 'Pending',
    note: '',
  },
  {
    id: 4,
    question: 'Who will be responsible for prospect research?',
    defaultFocus: 'Assign Google Maps / Instagram auditing and 0–10 Prospect Scoring sheet ownership.',
    status: 'Pending',
    note: '',
  },
  {
    id: 5,
    question: 'Who will handle calling and client outreach?',
    defaultFocus: 'Designate outbound callers, WhatsApp pitch scripts, and live demo walkthrough leads.',
    status: 'Pending',
    note: '',
  },
  {
    id: 6,
    question: 'How many prospects should our outreach team contact daily?',
    defaultFocus: 'Set daily outreach cadence to hit 200 qualified prospects cleanly within the 30-day test.',
    status: 'Pending',
    note: '',
  },
  {
    id: 7,
    question: 'Should we offer website maintenance and additional digital marketing services?',
    defaultFocus: 'Evaluate monthly AMC, hosting, Google Business optimisation, and Meta ad landing retainers.',
    status: 'Pending',
    note: '',
  },
];

export const RESEARCH_REFERENCES = [
  {
    id: 1,
    title: 'Sunaam Research – The State of Local Business in India 2026',
    detail: '15,55,278 local businesses analysed across 3,562 Indian cities and towns.',
  },
  {
    id: 2,
    title: 'Sunaam Research – How Many Indian Businesses Have a Website? (November 2026)',
    detail: 'Category-level website & phone listing rates across Clinics, Schools, Salons, Restaurants, and Gyms.',
  },
  {
    id: 3,
    title: 'Sunaam Research – Local Business in Mumbai, by the Numbers (November 2026)',
    detail: 'Metro-level local discovery patterns and phone vs. website presence gaps.',
  },
  {
    id: 4,
    title: 'Meritto – Enrolment Index 2025',
    detail: 'Analysis of 2.3+ crore student leads showing 71.78% leads, 77.96% applications, and 61.55% enrolments via digital channels.',
  },
  {
    id: 5,
    title: 'WeddingWire India – Wedding Industry Report 2025',
    detail: 'Couple vendor discovery patterns: 77% photographers, 33% Google Search, 30% wedding websites.',
  },
];

export const RESEARCH_LIMITATIONS_NOTE =
  'Research Limitations: Ground-mapped business figures (18%) and online-footprint figures (~72%) derive from distinct sampling methodologies and should not be equated directly. Budget potential ratings reflect internal NafX commercial estimates for sales prioritisation rather than audited industry spend averages. All sample website mockups use fictional demo businesses and placeholder figures strictly to illustrate deliverable quality.';
