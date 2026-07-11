import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

const hash = (plain: string) => bcrypt.hashSync(plain, 10);

async function main() {
  console.log("Seeding LuxeEstate Africa database...");

  // -------------------------------------------------------------------------
  // Locations
  // -------------------------------------------------------------------------
  const locationSeeds = [
    { slug: "east-legon-accra", name: "East Legon", city: "Accra", region: "Greater Accra", lat: 5.65, lng: -0.15, isFeatured: true, description: "One of Accra's most sought-after residential suburbs, known for gated estates, international schools, and tree-lined avenues.", heroImage: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1400&q=80" },
    { slug: "cantonments-accra", name: "Cantonments", city: "Accra", region: "Greater Accra", lat: 5.58, lng: -0.17, isFeatured: true, description: "A leafy diplomatic enclave near the Osu and Airport areas, home to embassies and premium residences.", heroImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80" },
    { slug: "airport-residential-accra", name: "Airport Residential Area", city: "Accra", region: "Greater Accra", lat: 5.605, lng: -0.175, isFeatured: true, description: "Prime real estate minutes from Kotoka International Airport, favoured by executives and diplomats.", heroImage: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80" },
    { slug: "trasacco-valley-accra", name: "Trasacco Valley", city: "Accra", region: "Greater Accra", lat: 5.66, lng: -0.145, isFeatured: false, description: "A master-planned luxury estate with golf-course frontage, private security, and resort-style landscaping.", heroImage: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=80" },
    { slug: "spintex-accra", name: "Spintex", city: "Accra", region: "Greater Accra", lat: 5.63, lng: -0.12, isFeatured: false, description: "A fast-growing commercial and residential corridor linking Accra to Tema, popular with young professionals.", heroImage: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1400&q=80" },
    { slug: "tema-community-25", name: "Tema Community 25", city: "Tema", region: "Greater Accra", lat: 5.68, lng: -0.0166, isFeatured: false, description: "A well-planned harbour-city community with wide roads, schools, and industrial-area proximity.", heroImage: "https://images.unsplash.com/photo-1444723121867-7a241cacace9?auto=format&fit=crop&w=1400&q=80" },
    { slug: "labone-accra", name: "Labone", city: "Accra", region: "Greater Accra", lat: 5.56, lng: -0.165, isFeatured: false, description: "A quiet, established neighbourhood close to Osu and the Accra beachfront.", heroImage: "https://images.unsplash.com/photo-1560184897-ae75f418493e?auto=format&fit=crop&w=1400&q=80" },
    { slug: "ridge-kumasi", name: "Ridge", city: "Kumasi", region: "Ashanti", lat: 6.69, lng: -1.628, isFeatured: true, description: "Kumasi's premier hillside neighbourhood, home to government residences and established families.", heroImage: "https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=1400&q=80" },
    { slug: "airport-ridge-takoradi", name: "Airport Ridge", city: "Takoradi", region: "Western", lat: 4.896, lng: -1.773, isFeatured: false, description: "A rising residential area in the oil city of Takoradi, close to the airport and business district.", heroImage: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=80" },
    { slug: "aburi-eastern-region", name: "Aburi", city: "Aburi", region: "Eastern", lat: 5.846, lng: -0.178, isFeatured: false, description: "A cool hillside town above Accra, prized for weekend homes, agricultural land, and mountain views.", heroImage: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=80" }
  ];

  const locations: Record<string, { id: string }> = {};
  for (const loc of locationSeeds) {
    locations[loc.slug] = await prisma.location.upsert({
      where: { slug: loc.slug },
      update: {},
      create: loc
    });
  }

  // -------------------------------------------------------------------------
  // Amenities
  // -------------------------------------------------------------------------
  const amenitySeeds = [
    { slug: "swimming-pool", name: "Swimming Pool", icon: "Waves", category: "Recreation" },
    { slug: "gym-fitness-center", name: "Gym & Fitness Center", icon: "Dumbbell", category: "Recreation" },
    { slug: "247-security", name: "24/7 Security", icon: "ShieldCheck", category: "Security" },
    { slug: "cctv-surveillance", name: "CCTV Surveillance", icon: "Camera", category: "Security" },
    { slug: "gated-community", name: "Gated Community", icon: "Fence", category: "Security" },
    { slug: "backup-generator", name: "Backup Generator", icon: "Zap", category: "Utilities" },
    { slug: "borehole-water", name: "Borehole Water Supply", icon: "Droplets", category: "Utilities" },
    { slug: "solar-power", name: "Solar Power System", icon: "Sun", category: "Utilities" },
    { slug: "fiber-internet", name: "Fiber Internet Ready", icon: "Wifi", category: "Connectivity" },
    { slug: "air-conditioning", name: "Air Conditioning", icon: "Fan", category: "Comfort" },
    { slug: "servant-quarters", name: "Servant Quarters", icon: "Home", category: "Comfort" },
    { slug: "ample-parking", name: "Ample Parking", icon: "CircleParking", category: "Utilities" },
    { slug: "childrens-playground", name: "Children's Playground", icon: "Baby", category: "Recreation" },
    { slug: "clubhouse", name: "Clubhouse", icon: "PartyPopper", category: "Recreation" },
    { slug: "tennis-court", name: "Tennis Court", icon: "CircleDot", category: "Recreation" },
    { slug: "perimeter-wall", name: "Perimeter Wall", icon: "SquareDashed", category: "Security" },
    { slug: "water-treatment-plant", name: "Water Treatment Plant", icon: "Filter", category: "Utilities" },
    { slug: "elevator", name: "Elevator", icon: "ArrowUpDown", category: "Comfort" },
    { slug: "rooftop-terrace", name: "Rooftop Terrace", icon: "Building2", category: "Recreation" },
    { slug: "smart-home-system", name: "Smart Home System", icon: "Cpu", category: "Connectivity" }
  ];

  const amenities: Record<string, { id: string }> = {};
  for (const amenity of amenitySeeds) {
    amenities[amenity.slug] = await prisma.amenity.upsert({
      where: { slug: amenity.slug },
      update: {},
      create: amenity
    });
  }

  // -------------------------------------------------------------------------
  // Services
  // -------------------------------------------------------------------------
  const serviceSeeds = [
    {
      slug: "property-sales",
      title: "Property Sales",
      headline: "Find and Secure the Right Property, Faster",
      icon: "Home",
      overview: "End-to-end representation for buyers and sellers of houses, apartments, and commercial buildings, backed by market data and a vetted agent network across Ghana.",
      benefits: ["Curated shortlists matched to your budget and lifestyle", "Skilled negotiation to secure the best possible price", "Vetted, licensed agents in every major Ghanaian city", "Transparent fees with no hidden charges"],
      process: [{ step: 1, title: "Consultation", description: "We understand your budget, timeline, and must-have features." }, { step: 2, title: "Shortlisting", description: "Curated properties matched to your brief, with virtual and in-person tours." }, { step: 3, title: "Offer & Negotiation", description: "Our agents negotiate price and terms on your behalf." }, { step: 4, title: "Due Diligence", description: "Title verification and inspection before you commit." }, { step: 5, title: "Closing", description: "Contract signing, payment coordination, and handover." }],
      categories: ["Residential resale", "New developments", "Luxury villas", "Apartments & condos"],
      isFeatured: true,
      sortOrder: 1
    },
    {
      slug: "land-acquisition",
      title: "Land Acquisition",
      headline: "Your Gateway to Prime Land Ownership",
      icon: "MapPinned",
      overview: "We connect buyers with verified land parcels across Ghana's urban and peri-urban corridors, with legal documentation, survey plans, and title verification handled in-house.",
      benefits: ["Verified title searches at the Lands Commission", "Physical site inspections before purchase", "In-house legal review of every transaction", "Access to off-market land banks"],
      process: [{ step: 1, title: "Brief & Budget", description: "We define location, size, and intended use." }, { step: 2, title: "Land Search", description: "We shortlist parcels matching your criteria from our verified inventory." }, { step: 3, title: "Site Visit", description: "Physical inspection with our land team and surveyor." }, { step: 4, title: "Legal Due Diligence", description: "Title search, encumbrance checks, and registry verification." }, { step: 5, title: "Transfer & Registration", description: "Indenture or title registration completed at the Lands Commission." }],
      categories: ["Residential plots", "Agricultural land", "Commercial plots", "Industrial estates"],
      isFeatured: true,
      sortOrder: 2
    },
    {
      slug: "property-management",
      title: "Property Management",
      headline: "Let Us Manage, You Relax",
      icon: "KeyRound",
      overview: "Comprehensive management for landlords and investors, covering tenant sourcing, rent collection, maintenance, and reporting so your asset performs without the day-to-day burden.",
      benefits: ["Rigorous tenant screening and lease drafting", "Digital rent collection and arrears tracking", "24/7 maintenance coordination", "Monthly income and expense statements"],
      process: [{ step: 1, title: "Property Onboarding", description: "Inspection, valuation, and listing preparation." }, { step: 2, title: "Tenant Sourcing", description: "Marketing, screening, and lease negotiation." }, { step: 3, title: "Ongoing Management", description: "Rent collection, maintenance, and compliance." }, { step: 4, title: "Reporting", description: "Monthly statements delivered to your dashboard." }],
      categories: ["Residential rentals", "Commercial leases", "Short-let management", "Estate management"],
      isFeatured: true,
      sortOrder: 3
    },
    {
      slug: "property-valuation",
      title: "Property Valuation",
      headline: "Know What Your Property Is Really Worth",
      icon: "Calculator",
      overview: "Certified valuers deliver defensible market valuations for sales, mortgages, insurance, and estate planning, using comparable sales data across Ghana's regions.",
      benefits: ["Reports accepted by major Ghanaian banks", "Valuers registered with the Ghana Institution of Surveyors", "Fast turnaround for mortgage deadlines", "Both market and forced-sale valuations available"],
      process: [{ step: 1, title: "Instruction", description: "We confirm the purpose and scope of the valuation." }, { step: 2, title: "Site Inspection", description: "A registered valuer inspects the property and surroundings." }, { step: 3, title: "Market Analysis", description: "Comparable sales and replacement cost analysis." }, { step: 4, title: "Report Delivery", description: "A signed, bank-ready valuation report is issued." }],
      categories: ["Mortgage valuation", "Insurance valuation", "Probate valuation", "Pre-sale valuation"],
      isFeatured: false,
      sortOrder: 4
    },
    {
      slug: "real-estate-development",
      title: "Real Estate Development",
      headline: "From Concept to Completion",
      icon: "Building2",
      overview: "We partner with landowners and investors to plan, finance, and deliver residential and mixed-use developments, managing architects, contractors, and regulatory approvals.",
      benefits: ["Feasibility studies grounded in local market demand", "Trusted network of architects and contractors", "Planning permit and permit-approval management", "Phased delivery to manage investor risk"],
      process: [{ step: 1, title: "Feasibility Study", description: "Market demand, cost, and return analysis." }, { step: 2, title: "Design & Approvals", description: "Architectural design and statutory permit applications." }, { step: 3, title: "Construction Management", description: "Contractor oversight, quality control, and milestone reporting." }, { step: 4, title: "Sales & Handover", description: "Marketing, sales administration, and unit handover." }],
      categories: ["Residential estates", "Mixed-use developments", "Gated communities", "Serviced plots"],
      isFeatured: false,
      sortOrder: 5
    },
    {
      slug: "investment-advisory",
      title: "Investment Advisory",
      headline: "Smart Investments for Generational Wealth",
      icon: "ChartNoAxesCombined",
      overview: "Data-driven market intelligence and portfolio guidance for individuals and institutions building real estate wealth across Ghana and the wider region.",
      benefits: ["Rental yield and capital appreciation modelling", "Deal sourcing ahead of public listing", "Portfolio diversification across asset classes", "Ongoing performance monitoring"],
      process: [{ step: 1, title: "Investor Profile", description: "We assess goals, risk appetite, and time horizon." }, { step: 2, title: "Market Research", description: "Location and asset-class analysis backed by transaction data." }, { step: 3, title: "Deal Sourcing", description: "Curated acquisition opportunities, on and off market." }, { step: 4, title: "Portfolio Monitoring", description: "Quarterly performance reviews and rebalancing guidance." }],
      categories: ["Buy-to-let strategy", "Commercial investment", "Land banking", "Portfolio review"],
      isFeatured: true,
      sortOrder: 6
    },
    {
      slug: "documentation-assistance",
      title: "Documentation Assistance",
      headline: "We Handle the Paperwork, You Enjoy the Property",
      icon: "FileCheck2",
      overview: "Our legal team manages the full documentation lifecycle, from offer letters to title registration at the Lands Commission, protecting your investment at every step.",
      benefits: ["Title search and encumbrance checks", "Sale and purchase agreement drafting", "Stamp duty and transfer processing", "Mortgage and bank documentation support"],
      process: [{ step: 1, title: "Document Intake", description: "Collection and review of existing property documents." }, { step: 2, title: "Registry Checks", description: "Verification at the Lands Commission and relevant registries." }, { step: 3, title: "Agreement Drafting", description: "Sale agreements and indentures prepared by our legal team." }, { step: 4, title: "Filing & Registration", description: "Stamp duty payment and title registration filed on your behalf." }],
      categories: ["Title deeds", "Survey plans", "Building permits", "Tax clearance"],
      isFeatured: false,
      sortOrder: 7
    },
    {
      slug: "property-marketing",
      title: "Property Marketing",
      headline: "Sell Faster With Professional Presentation",
      icon: "Megaphone",
      overview: "Professional photography, virtual tours, and multi-channel campaigns that put your listing in front of qualified buyers across Ghana and the diaspora.",
      benefits: ["Professional photography and drone video", "Listing syndication across major property portals", "Diaspora-targeted digital campaigns", "Dedicated listing microsite with enquiry tracking"],
      process: [{ step: 1, title: "Listing Preparation", description: "Styling advice, photography, and floor plan capture." }, { step: 2, title: "Campaign Launch", description: "Multi-channel listing across web, social, and partner portals." }, { step: 3, title: "Lead Management", description: "Enquiries qualified and routed to your agent in real time." }, { step: 4, title: "Performance Reporting", description: "Weekly views, enquiries, and viewing analytics." }],
      categories: ["Photography & video", "Digital advertising", "Diaspora marketing", "Listing syndication"],
      isFeatured: false,
      sortOrder: 8
    },
    {
      slug: "facility-management",
      title: "Facility Management",
      headline: "Keeping Properties Running Smoothly",
      icon: "Wrench",
      overview: "Technical and soft facility services for estates, office parks, and commercial buildings, covering maintenance, security coordination, and vendor management.",
      benefits: ["Preventive maintenance schedules that reduce downtime", "Vetted vendor network for MEP and civil works", "Security and cleaning coordination", "Digital work-order tracking"],
      process: [{ step: 1, title: "Facility Audit", description: "Condition assessment of building systems and assets." }, { step: 2, title: "Maintenance Plan", description: "Preventive and reactive maintenance scheduling." }, { step: 3, title: "Vendor Coordination", description: "Sourcing and supervision of qualified contractors." }, { step: 4, title: "Reporting", description: "Monthly facility performance and cost reports." }],
      categories: ["Estate maintenance", "Commercial buildings", "Vendor management", "Security coordination"],
      isFeatured: false,
      sortOrder: 9
    },
    {
      slug: "consultancy",
      title: "Real Estate Consultancy",
      headline: "Independent Advice for Complex Decisions",
      icon: "Users",
      overview: "Strategic consultancy for developers, financial institutions, and government agencies navigating land use planning, market entry, and asset strategy in Ghana.",
      benefits: ["Independent, conflict-free advice", "Deep knowledge of Ghanaian land law and planning regulation", "Market entry studies for international investors", "Litigation-support valuations and expert testimony"],
      process: [{ step: 1, title: "Scoping", description: "We define the question, timeline, and deliverables." }, { step: 2, title: "Research & Analysis", description: "Market, legal, and planning research tailored to your brief." }, { step: 3, title: "Recommendations", description: "A clear, actionable report with supporting evidence." }, { step: 4, title: "Implementation Support", description: "Ongoing advisory through execution, if required." }],
      categories: ["Market entry studies", "Land use planning", "Expert testimony", "Feasibility studies"],
      isFeatured: false,
      sortOrder: 10
    }
  ];

  const services: Record<string, { id: string }> = {};
  for (const service of serviceSeeds) {
    services[service.slug] = await prisma.service.upsert({
      where: { slug: service.slug },
      update: {},
      create: service
    });
  }

  const relatedPairs: [string, string][] = [
    ["property-sales", "property-marketing"],
    ["property-sales", "documentation-assistance"],
    ["land-acquisition", "documentation-assistance"],
    ["land-acquisition", "consultancy"],
    ["property-management", "facility-management"],
    ["investment-advisory", "property-valuation"],
    ["real-estate-development", "consultancy"]
  ];
  for (const [a, b] of relatedPairs) {
    await prisma.service.update({
      where: { slug: a },
      data: { related: { connect: { slug: b } } }
    });
  }

  // Service FAQs
  const serviceFaqSeeds: Record<string, [string, string][]> = {
    "property-sales": [
      ["How long does it typically take to sell a property?", "Well-priced properties in prime Accra suburbs typically receive offers within 30 to 60 days of listing."],
      ["What commission do you charge on a sale?", "Our standard commission is 5% of the sale price, agreed upfront with no hidden charges."]
    ],
    "land-acquisition": [
      ["How do I verify land ownership before buying?", "We run a full title search at the Lands Commission and cross-check survey plans and encumbrance certificates before you commit any funds."],
      ["Can foreigners buy land in Ghana?", "Non-citizens can hold leasehold interests of up to 50 years. Our legal team guides international buyers through the specific requirements."]
    ],
    "property-management": [
      ["What percentage do you charge for property management?", "Our management fee is typically 10% of monthly rental income, covering tenant relations, maintenance coordination, and reporting."],
      ["How quickly are maintenance issues resolved?", "Urgent issues are attended to within 24 hours through our vetted vendor network."]
    ]
  };
  for (const [slug, faqs] of Object.entries(serviceFaqSeeds)) {
    let i = 0;
    for (const [question, answer] of faqs) {
      await prisma.faq.create({
        data: { question, answer, category: "services", sortOrder: i++, serviceId: services[slug].id }
      });
    }
  }

  // -------------------------------------------------------------------------
  // Users, Agents, Team Members
  // -------------------------------------------------------------------------
  const adminUser = await prisma.user.upsert({
    where: { email: "admin@luxeestate.africa" },
    update: {},
    create: {
      name: "Nana Adjei",
      email: "admin@luxeestate.africa",
      passwordHash: hash("AdminDemo123!"),
      role: "ADMIN",
      phone: "+233 20 000 0001"
    }
  });

  const agentSeeds = [
    {
      email: "james.mensah@luxeestate.africa",
      name: "James Mensah",
      phone: "+233 24 111 2233",
      title: "Head of Sales & Agency",
      bio: "James has closed over GH₵500M in career sales across luxury and investment properties in Accra and Kumasi. He leads our agency division with a focus on client relationships and negotiation strategy.",
      licenseNumber: "GREDA-AG-1042",
      yearsExperience: 14,
      specializations: ["Luxury residential", "Negotiation", "Client relations"],
      languages: ["English", "Twi", "Ga"],
      whatsapp: "+233 24 111 2233",
      ratingAverage: 4.9,
      dealsClosed: 186,
      isFeatured: true
    },
    {
      email: "ama.owusu@luxeestate.africa",
      name: "Ama Owusu",
      phone: "+233 24 222 3344",
      title: "Head of Property Management",
      bio: "Ama oversees a portfolio of over 200 managed units across Accra and Tema, specialising in landlord relations, tenant screening, and maintenance operations.",
      licenseNumber: "GREDA-AG-1187",
      yearsExperience: 10,
      specializations: ["Property management", "Tenant relations", "Facility coordination"],
      languages: ["English", "Twi"],
      whatsapp: "+233 24 222 3344",
      ratingAverage: 4.8,
      dealsClosed: 0,
      isFeatured: true
    },
    {
      email: "kwame.asante@luxeestate.africa",
      name: "Kwame Asante",
      phone: "+233 24 333 4455",
      title: "Senior Land & Investment Agent",
      bio: "Kwame specialises in verified land acquisition and investment-grade parcels across the Greater Accra and Eastern regions, with a strong track record of title-clean transactions.",
      licenseNumber: "GREDA-AG-1298",
      yearsExperience: 9,
      specializations: ["Land acquisition", "Investment advisory", "Title verification"],
      languages: ["English", "Twi", "Ewe"],
      whatsapp: "+233 24 333 4455",
      ratingAverage: 4.7,
      dealsClosed: 94,
      isFeatured: false
    }
  ];

  const agents: Record<string, { id: string }> = {};
  for (const seed of agentSeeds) {
    const user = await prisma.user.upsert({
      where: { email: seed.email },
      update: {},
      create: {
        name: seed.name,
        email: seed.email,
        passwordHash: hash("AgentDemo123!"),
        role: "AGENT",
        phone: seed.phone
      }
    });
    agents[seed.email] = await prisma.agent.upsert({
      where: { userId: user.id },
      update: {},
      create: {
        userId: user.id,
        title: seed.title,
        bio: seed.bio,
        licenseNumber: seed.licenseNumber,
        yearsExperience: seed.yearsExperience,
        specializations: seed.specializations,
        languages: seed.languages,
        whatsapp: seed.whatsapp,
        ratingAverage: seed.ratingAverage,
        dealsClosed: seed.dealsClosed,
        isFeatured: seed.isFeatured,
        officeLocationId: locations["airport-residential-accra"].id
      }
    });
  }

  const customerSeeds = [
    { email: "sarah.customer@gmail.com", name: "Sarah Boateng", phone: "+233 20 555 1010" },
    { email: "kojo.customer@gmail.com", name: "Kojo Antwi", phone: "+233 20 555 2020" },
    { email: "efua.customer@gmail.com", name: "Efua Darko", phone: "+233 20 555 3030" }
  ];
  const customers: Record<string, { id: string }> = {};
  for (const seed of customerSeeds) {
    customers[seed.email] = await prisma.user.upsert({
      where: { email: seed.email },
      update: {},
      create: {
        name: seed.name,
        email: seed.email,
        passwordHash: hash("CustomerDemo123!"),
        role: "CUSTOMER",
        phone: seed.phone
      }
    });
  }

  const teamMemberSeeds = [
    {
      slug: "james-ochieng-ceo",
      name: "James Ochieng",
      role: "Chief Executive Officer & Co-Founder",
      department: "Executive",
      bio: "25+ years in African real estate and former director at a Big Four real estate advisory practice. James founded LuxeEstate Africa to bring transparency and technology to property ownership across the continent.",
      qualifications: ["MBA, Harvard Business School", "BSc Quantity Surveying, University of Nairobi"],
      specializations: ["Property development", "Investment strategy", "Market analysis"],
      yearsExperience: 25,
      email: "j.ochieng@luxeestate.africa",
      photoUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=80",
      isLeadership: true,
      sortOrder: 1
    },
    {
      slug: "sarah-mwangi-legal",
      name: "Dr. Sarah Mwangi",
      role: "Head of Legal & Compliance",
      department: "Legal",
      bio: "Property law specialist admitted to the bar in five jurisdictions, leading LuxeEstate's conveyancing, land registration, and regulatory compliance functions across West Africa.",
      qualifications: ["PhD Law, University of Oxford", "LLM, London School of Economics", "LLB, University of Cape Town"],
      specializations: ["Conveyancing", "Land registration", "Regulatory compliance"],
      yearsExperience: 18,
      email: "s.mwangi@luxeestate.africa",
      photoUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=900&q=80",
      isLeadership: true,
      sortOrder: 2
    },
    {
      slug: "michael-rodriguez-cto",
      name: "Michael Rodriguez",
      role: "Chief Technology Officer",
      department: "Technology",
      bio: "Former engineering lead at a major global property marketplace, Michael leads the platform, data, and geospatial systems powering LuxeEstate's listings.",
      qualifications: ["MS Computer Science, Stanford University", "BS Computer Science, MIT"],
      specializations: ["Geospatial systems", "Platform architecture", "Data engineering"],
      yearsExperience: 16,
      email: "m.rodriguez@luxeestate.africa",
      photoUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=900&q=80",
      isLeadership: true,
      sortOrder: 3
    },
    {
      slug: "james-mensah-sales",
      name: "James Mensah",
      role: "Head of Sales & Agency",
      department: "Sales",
      bio: "James has closed over GH₵500M in career sales across luxury and investment properties in Accra and Kumasi.",
      qualifications: ["BCom Marketing, University of Ghana Business School", "Licensed Real Estate Agent, GREDA"],
      specializations: ["Luxury residential", "Negotiation", "Client relations"],
      yearsExperience: 14,
      email: "james.mensah@luxeestate.africa",
      photoUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=900&q=80",
      isLeadership: false,
      sortOrder: 4,
      agentHandle: "james.mensah@luxeestate.africa"
    },
    {
      slug: "david-omondi-surveying",
      name: "David Omondi",
      role: "Head of Surveying & Technical",
      department: "Surveying",
      bio: "Licensed surveyor with 15 years of experience across GPS surveying, drone mapping, and GIS systems for land verification.",
      qualifications: ["BSc Geomatic Engineering, KNUST", "Licensed Surveyor, Survey and Mapping Division"],
      specializations: ["GPS surveying", "Boundary mapping", "GIS systems"],
      yearsExperience: 15,
      email: "d.omondi@luxeestate.africa",
      photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80",
      isLeadership: false,
      sortOrder: 5
    },
    {
      slug: "ama-owusu-property-management",
      name: "Ama Owusu",
      role: "Head of Property Management",
      department: "Property Management",
      bio: "Ama oversees a portfolio of over 200 managed units across Accra and Tema, specialising in landlord relations and maintenance operations.",
      qualifications: ["BSc Real Estate, KNUST", "Certified Property Manager"],
      specializations: ["Property management", "Tenant relations", "Facility coordination"],
      yearsExperience: 10,
      email: "ama.owusu@luxeestate.africa",
      photoUrl: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=900&q=80",
      isLeadership: false,
      sortOrder: 6,
      agentHandle: "ama.owusu@luxeestate.africa"
    },
    {
      slug: "kwame-asante-land",
      name: "Kwame Asante",
      role: "Senior Land & Investment Agent",
      department: "Land & Investment",
      bio: "Kwame specialises in verified land acquisition and investment-grade parcels across the Greater Accra and Eastern regions.",
      qualifications: ["BCom Finance, University of Ghana", "Licensed Real Estate Agent, GREDA"],
      specializations: ["Land acquisition", "Investment advisory", "Title verification"],
      yearsExperience: 9,
      email: "kwame.asante@luxeestate.africa",
      photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80",
      isLeadership: false,
      sortOrder: 7,
      agentHandle: "kwame.asante@luxeestate.africa"
    },
    {
      slug: "grace-njoroge-marketing",
      name: "Grace Njoroge",
      role: "Marketing Director",
      department: "Marketing",
      bio: "Grace leads property marketing and diaspora campaigns, combining data-driven digital advertising with premium creative production.",
      qualifications: ["BA Marketing, Strathmore University", "Google Ads Certified"],
      specializations: ["Digital marketing", "Brand strategy", "Diaspora campaigns"],
      yearsExperience: 11,
      email: "g.njoroge@luxeestate.africa",
      photoUrl: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80",
      isLeadership: false,
      sortOrder: 8
    },
    {
      slug: "kofi-boateng-investment",
      name: "Kofi Boateng",
      role: "Investment Analyst",
      department: "Investment Advisory",
      bio: "Kofi builds the financial models and market research behind LuxeEstate's investment advisory service, covering rental yields and portfolio strategy.",
      qualifications: ["MSc Finance, University of Ghana", "CFA Level II Candidate"],
      specializations: ["Financial modelling", "Market research", "Portfolio strategy"],
      yearsExperience: 6,
      email: "k.boateng@luxeestate.africa",
      photoUrl: "https://images.unsplash.com/photo-1531891437562-4301cf35b7e4?auto=format&fit=crop&w=900&q=80",
      isLeadership: false,
      sortOrder: 9
    }
  ];

  for (const member of teamMemberSeeds) {
    const { agentHandle, ...data } = member as typeof member & { agentHandle?: string };
    await prisma.teamMember.upsert({
      where: { slug: data.slug },
      update: {},
      create: {
        ...data,
        agentId: agentHandle ? agents[agentHandle].id : undefined
      }
    });
  }

  // -------------------------------------------------------------------------
  // Properties
  // -------------------------------------------------------------------------
  const propertySeeds = [
    {
      slug: "5-bedroom-villa-pool-east-legon",
      title: "5-Bedroom Villa with Pool in East Legon",
      description: "A contemporary family estate with smart-home automation, solar power, landscaped gardens, staff quarters, and a private gym. Finished to an exceptional standard with imported fittings throughout.",
      listingType: "SALE" as const,
      propertyType: "VILLA" as const,
      status: "AVAILABLE" as const,
      price: "5400000",
      bedrooms: 5, bathrooms: 6, parkingSpaces: 4, floorAreaSqm: 450, landSizeSqm: 900, yearBuilt: 2021,
      furnishingStatus: "SEMI_FURNISHED" as const,
      address: "12th Close, East Legon, Accra",
      lat: 5.6512, lng: -0.1489,
      nearbyLandmarks: ["A&C Shopping Mall", "Lincoln Community School", "East Legon Golf Club"],
      isFeatured: true,
      locationSlug: "east-legon-accra",
      agentEmail: "james.mensah@luxeestate.africa",
      amenitySlugs: ["swimming-pool", "gym-fitness-center", "247-security", "backup-generator", "smart-home-system", "servant-quarters"],
      images: [
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80",
        "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=80"
      ]
    },
    {
      slug: "4-bedroom-townhouse-cantonments",
      title: "4-Bedroom Townhouse in Cantonments",
      description: "An elegant townhouse in a quiet diplomatic enclave, featuring a private courtyard, home office, and easy access to Osu and the Accra CBD.",
      listingType: "SALE" as const,
      propertyType: "TOWNHOUSE" as const,
      status: "AVAILABLE" as const,
      price: "2850000",
      bedrooms: 4, bathrooms: 4, parkingSpaces: 3, floorAreaSqm: 320, landSizeSqm: 500, yearBuilt: 2018,
      furnishingStatus: "UNFURNISHED" as const,
      address: "Third Ridge Link, Cantonments, Accra",
      lat: 5.581, lng: -0.171,
      nearbyLandmarks: ["Cantonments Sports Club", "Ghana International School", "37 Military Hospital"],
      isFeatured: true,
      locationSlug: "cantonments-accra",
      agentEmail: "james.mensah@luxeestate.africa",
      amenitySlugs: ["247-security", "backup-generator", "ample-parking", "perimeter-wall"],
      images: [
        "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1400&q=80",
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1400&q=80"
      ]
    },
    {
      slug: "3-bedroom-apartment-airport-residential",
      title: "3-Bedroom Serviced Apartment, Airport Residential",
      description: "A modern serviced apartment in a secure high-rise, ideal for executives, with concierge, gym access, and rooftop terrace overlooking the city.",
      listingType: "RENT" as const,
      propertyType: "APARTMENT" as const,
      status: "AVAILABLE" as const,
      price: "18000",
      bedrooms: 3, bathrooms: 3, parkingSpaces: 2, floorAreaSqm: 210, yearBuilt: 2020,
      furnishingStatus: "FURNISHED" as const,
      address: "Josip Broz Tito Avenue, Airport Residential, Accra",
      lat: 5.606, lng: -0.174,
      nearbyLandmarks: ["Kotoka International Airport", "Marina Mall", "Airport City"],
      isFeatured: true,
      locationSlug: "airport-residential-accra",
      agentEmail: "james.mensah@luxeestate.africa",
      amenitySlugs: ["gym-fitness-center", "247-security", "elevator", "rooftop-terrace", "fiber-internet", "air-conditioning"],
      images: [
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1400&q=80",
        "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1400&q=80"
      ]
    },
    {
      slug: "6-bedroom-mansion-trasacco-valley",
      title: "6-Bedroom Golf-Front Mansion, Trasacco Valley",
      description: "A landmark estate home fronting the golf course, with a home cinema, wine cellar, and resort-grade landscaping inside one of Accra's most exclusive gated communities.",
      listingType: "SALE" as const,
      propertyType: "DETACHED_HOUSE" as const,
      status: "UNDER_OFFER" as const,
      price: "9600000",
      bedrooms: 6, bathrooms: 7, parkingSpaces: 5, floorAreaSqm: 680, landSizeSqm: 1400, yearBuilt: 2019,
      furnishingStatus: "FURNISHED" as const,
      address: "Trasacco Valley Estate, Accra",
      lat: 5.661, lng: -0.144,
      nearbyLandmarks: ["Trasacco Golf Course", "Lincoln Community School", "East Legon"],
      isFeatured: true,
      locationSlug: "trasacco-valley-accra",
      agentEmail: "james.mensah@luxeestate.africa",
      amenitySlugs: ["swimming-pool", "247-security", "cctv-surveillance", "clubhouse", "tennis-court", "gated-community"],
      images: [
        "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1400&q=80",
        "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1400&q=80"
      ]
    },
    {
      slug: "2-bedroom-apartment-spintex",
      title: "2-Bedroom Apartment in Spintex",
      description: "A bright, modern apartment in a well-managed compound, close to shopping and the Spintex-Tema corridor, perfect for young professionals.",
      listingType: "RENT" as const,
      propertyType: "APARTMENT" as const,
      status: "AVAILABLE" as const,
      price: "8500",
      bedrooms: 2, bathrooms: 2, parkingSpaces: 1, floorAreaSqm: 110, yearBuilt: 2022,
      furnishingStatus: "SEMI_FURNISHED" as const,
      address: "Spintex Road, Accra",
      lat: 5.631, lng: -0.119,
      nearbyLandmarks: ["Palace Mall", "Spintex Community Hospital"],
      isFeatured: false,
      locationSlug: "spintex-accra",
      agentEmail: "ama.owusu@luxeestate.africa",
      amenitySlugs: ["247-security", "backup-generator", "ample-parking", "fiber-internet"],
      images: [
        "https://images.unsplash.com/photo-1502672023488-70e25813eb80?auto=format&fit=crop&w=1400&q=80",
        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1400&q=80"
      ]
    },
    {
      slug: "office-suite-spintex-business-park",
      title: "Grade-A Office Suite, Spintex Business Park",
      description: "Fit-out-ready office space in a modern business park with backup power, fiber connectivity, and ample visitor parking — ideal for scaling teams.",
      listingType: "LEASE" as const,
      propertyType: "OFFICE" as const,
      status: "AVAILABLE" as const,
      price: "22000",
      floorAreaSqm: 460, yearBuilt: 2020,
      address: "Spintex Business Park, Accra",
      lat: 5.629, lng: -0.121,
      nearbyLandmarks: ["Spintex Road", "Manet Court"],
      isFeatured: false,
      locationSlug: "spintex-accra",
      agentEmail: "kwame.asante@luxeestate.africa",
      amenitySlugs: ["backup-generator", "fiber-internet", "247-security", "ample-parking", "elevator"],
      images: [
        "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=80",
        "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1400&q=80"
      ]
    },
    {
      slug: "4-bedroom-house-tema-community-25",
      title: "4-Bedroom Family House, Tema Community 25",
      description: "A spacious family home on a wide, well-planned street, close to schools and the Tema industrial area — great value with room to expand.",
      listingType: "SALE" as const,
      propertyType: "DETACHED_HOUSE" as const,
      status: "AVAILABLE" as const,
      price: "1450000",
      bedrooms: 4, bathrooms: 3, parkingSpaces: 2, floorAreaSqm: 260, landSizeSqm: 450, yearBuilt: 2015,
      furnishingStatus: "UNFURNISHED" as const,
      address: "Community 25, Tema",
      lat: 5.681, lng: -0.0158,
      nearbyLandmarks: ["Tema General Hospital", "Meridian Port Services"],
      isFeatured: false,
      locationSlug: "tema-community-25",
      agentEmail: "ama.owusu@luxeestate.africa",
      amenitySlugs: ["perimeter-wall", "borehole-water", "ample-parking"],
      images: [
        "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1400&q=80",
        "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1400&q=80"
      ]
    },
    {
      slug: "3-bedroom-house-labone",
      title: "3-Bedroom Renovated House, Labone",
      description: "A tastefully renovated bungalow close to Osu and the Accra beachfront, with a private garden and modern kitchen.",
      listingType: "SALE" as const,
      propertyType: "DETACHED_HOUSE" as const,
      status: "SOLD" as const,
      price: "1950000",
      bedrooms: 3, bathrooms: 3, parkingSpaces: 2, floorAreaSqm: 220, landSizeSqm: 400, yearBuilt: 2017,
      furnishingStatus: "SEMI_FURNISHED" as const,
      address: "Labone Estates, Accra",
      lat: 5.559, lng: -0.163,
      nearbyLandmarks: ["Osu Oxford Street", "Labadi Beach"],
      isFeatured: false,
      locationSlug: "labone-accra",
      agentEmail: "james.mensah@luxeestate.africa",
      amenitySlugs: ["247-security", "backup-generator"],
      images: [
        "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1400&q=80"
      ]
    },
    {
      slug: "5-bedroom-house-ridge-kumasi",
      title: "5-Bedroom Executive House, Ridge, Kumasi",
      description: "A well-maintained executive home in Kumasi's premier hillside neighbourhood, with mature gardens and space for a home office.",
      listingType: "SALE" as const,
      propertyType: "DETACHED_HOUSE" as const,
      status: "AVAILABLE" as const,
      price: "2200000",
      bedrooms: 5, bathrooms: 5, parkingSpaces: 3, floorAreaSqm: 380, landSizeSqm: 750, yearBuilt: 2016,
      furnishingStatus: "UNFURNISHED" as const,
      address: "Ridge, Kumasi",
      lat: 6.691, lng: -1.627,
      nearbyLandmarks: ["Kumasi Zoo", "KNUST", "Ridge Hospital"],
      isFeatured: true,
      locationSlug: "ridge-kumasi",
      agentEmail: "kwame.asante@luxeestate.africa",
      amenitySlugs: ["247-security", "backup-generator", "borehole-water", "ample-parking", "servant-quarters"],
      images: [
        "https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=1400&q=80",
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1400&q=80"
      ]
    },
    {
      slug: "retail-space-airport-ridge-takoradi",
      title: "Retail Space, Airport Ridge, Takoradi",
      description: "High-visibility retail unit on a busy commercial strip in Takoradi's growing airport ridge district, suitable for a flagship store or showroom.",
      listingType: "LEASE" as const,
      propertyType: "RETAIL" as const,
      status: "AVAILABLE" as const,
      price: "9500",
      floorAreaSqm: 180, yearBuilt: 2019,
      address: "Airport Ridge, Takoradi",
      lat: 4.897, lng: -1.772,
      nearbyLandmarks: ["Takoradi Airport", "Market Circle"],
      isFeatured: false,
      locationSlug: "airport-ridge-takoradi",
      agentEmail: "kwame.asante@luxeestate.africa",
      amenitySlugs: ["247-security", "ample-parking", "backup-generator"],
      images: [
        "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=80"
      ]
    },
    {
      slug: "warehouse-tema-industrial",
      title: "Warehouse Facility, Tema Industrial Area",
      description: "A secure warehouse facility with high-clearance loading bays, three-phase power, and easy truck access near Tema Port — currently off-market pending renovation.",
      listingType: "LEASE" as const,
      propertyType: "WAREHOUSE" as const,
      status: "OFF_MARKET" as const,
      price: "35000",
      floorAreaSqm: 1800, yearBuilt: 2012,
      address: "Tema Industrial Area, Tema",
      lat: 5.669, lng: -0.0089,
      nearbyLandmarks: ["Tema Port", "Meridian Port Services"],
      isFeatured: false,
      locationSlug: "tema-community-25",
      agentEmail: "kwame.asante@luxeestate.africa",
      amenitySlugs: ["backup-generator", "247-security", "ample-parking"],
      images: [
        "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1400&q=80"
      ]
    }
  ];

  for (const property of propertySeeds) {
    const { locationSlug, agentEmail, amenitySlugs, images, ...data } = property;
    await prisma.property.upsert({
      where: { slug: data.slug },
      update: {},
      create: {
        ...data,
        publishedAt: new Date(),
        location: { connect: { id: locations[locationSlug].id } },
        agent: { connect: { id: agents[agentEmail].id } },
        amenities: { connect: amenitySlugs.map((slug) => ({ slug })) },
        images: {
          create: images.map((url, index) => ({
            url,
            alt: data.title,
            sortOrder: index,
            isCover: index === 0
          }))
        }
      }
    });
  }

  // -------------------------------------------------------------------------
  // Lands (with polygon boundaries)
  // -------------------------------------------------------------------------
  const landSeeds = [
    {
      slug: "east-legon-hills-residential-plot",
      title: "East Legon Hills Residential Plot",
      description: "A premium residential plot in the fast-developing East Legon Hills extension, with tarmac road access, mature landscaping potential, and clear residential zoning.",
      zoningType: "RESIDENTIAL" as const,
      status: "AVAILABLE" as const,
      price: "680000",
      sizeAcres: 0.5, sizeSqm: 2023, plotDimensions: "100ft x 200ft",
      documentationStatus: "REGISTERED_TITLE" as const,
      address: "East Legon Hills, Accra",
      lat: 5.655, lng: -0.142,
      nearbyLandmarks: ["East Legon", "Adjiringanor"],
      isFeatured: true,
      locationSlug: "east-legon-accra",
      agentEmail: "kwame.asante@luxeestate.africa",
      amenitySlugs: ["gated-community", "borehole-water"],
      images: ["https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80"],
      polygon: [
        [5.6555, -0.1425], [5.6558, -0.1415], [5.6548, -0.1410], [5.6545, -0.142]
      ]
    },
    {
      slug: "aburi-agribusiness-parcel",
      title: "Aburi Agribusiness Parcel",
      description: "A large-format agricultural parcel in the cool hills of Aburi, suited to commercial farming, agri-tourism, or future subdivision along a growing corridor.",
      zoningType: "AGRICULTURAL" as const,
      status: "AVAILABLE" as const,
      price: "420000",
      sizeAcres: 12, sizeSqm: 48562, plotDimensions: "Irregular — see survey plan",
      documentationStatus: "INDENTURE" as const,
      address: "Aburi-Nsawam Road, Aburi",
      lat: 5.847, lng: -0.177,
      nearbyLandmarks: ["Aburi Botanical Gardens", "Aburi-Nsawam Road"],
      isFeatured: false,
      locationSlug: "aburi-eastern-region",
      agentEmail: "kwame.asante@luxeestate.africa",
      amenitySlugs: ["borehole-water"],
      images: ["https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=80"],
      polygon: [
        [5.849, -0.181], [5.8495, -0.176], [5.847, -0.173], [5.8445, -0.1755], [5.8455, -0.1795]
      ]
    },
    {
      slug: "spintex-mixed-use-development-site",
      title: "Spintex Mixed-Use Development Site",
      description: "A compact commercial plot positioned for retail, office, or serviced-apartment development along the busy Spintex-Tema growth corridor.",
      zoningType: "COMMERCIAL" as const,
      status: "AVAILABLE" as const,
      price: "1250000",
      sizeAcres: 0.9, sizeSqm: 3642, plotDimensions: "150ft x 175ft",
      documentationStatus: "REGISTERED_TITLE" as const,
      address: "Spintex Road, Accra",
      lat: 5.628, lng: -0.118,
      nearbyLandmarks: ["Palace Mall", "Spintex Road"],
      isFeatured: true,
      locationSlug: "spintex-accra",
      agentEmail: "kwame.asante@luxeestate.africa",
      amenitySlugs: ["fiber-internet", "ample-parking"],
      images: ["https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1400&q=80"],
      polygon: [
        [5.6285, -0.1195], [5.6288, -0.1178], [5.6272, -0.1172], [5.6268, -0.119]
      ]
    },
    {
      slug: "tema-community-25-industrial-lot",
      title: "Tema Community 25 Industrial Lot",
      description: "Industrial land near Tema's port and transport corridors, with strong access for logistics, manufacturing, and warehousing operations.",
      zoningType: "INDUSTRIAL" as const,
      status: "RESERVED" as const,
      price: "980000",
      sizeAcres: 3.2, sizeSqm: 12950, plotDimensions: "See survey plan",
      documentationStatus: "REGISTERED_TITLE" as const,
      address: "Tema Industrial Area, Tema",
      lat: 5.671, lng: -0.011,
      nearbyLandmarks: ["Tema Port", "Motorway"],
      isFeatured: false,
      locationSlug: "tema-community-25",
      agentEmail: "kwame.asante@luxeestate.africa",
      amenitySlugs: ["backup-generator", "247-security"],
      images: ["https://images.unsplash.com/photo-1494412651409-8963ce7935a7?auto=format&fit=crop&w=1400&q=80"],
      polygon: [
        [5.672, -0.013], [5.6725, -0.009], [5.6705, -0.0085], [5.6695, -0.0115]
      ]
    },
    {
      slug: "kumasi-ridge-institutional-plot",
      title: "Ridge, Kumasi Institutional Plot",
      description: "A well-located plot suited to institutional or educational development, close to Kumasi's established Ridge neighbourhood and KNUST.",
      zoningType: "INSTITUTIONAL" as const,
      status: "AVAILABLE" as const,
      price: "560000",
      sizeAcres: 1.1, sizeSqm: 4451, plotDimensions: "120ft x 165ft",
      documentationStatus: "REGISTERED_TITLE" as const,
      address: "Ridge, Kumasi",
      lat: 6.693, lng: -1.63,
      nearbyLandmarks: ["KNUST", "Ridge Hospital"],
      isFeatured: false,
      locationSlug: "ridge-kumasi",
      agentEmail: "kwame.asante@luxeestate.africa",
      amenitySlugs: ["perimeter-wall"],
      images: ["https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1400&q=80"],
      polygon: [
        [6.6945, -1.6315], [6.6948, -1.6295], [6.693, -1.629], [6.6928, -1.631]
      ]
    },
    {
      slug: "takoradi-airport-ridge-plot",
      title: "Airport Ridge, Takoradi Residential Plot",
      description: "A residential plot in Takoradi's rising Airport Ridge area, close to the airport and central business district, with pending title registration in progress.",
      zoningType: "RESIDENTIAL" as const,
      status: "AVAILABLE" as const,
      price: "295000",
      sizeAcres: 0.4, sizeSqm: 1619, plotDimensions: "80ft x 180ft",
      documentationStatus: "PENDING_REGISTRATION" as const,
      address: "Airport Ridge, Takoradi",
      lat: 4.898, lng: -1.775,
      nearbyLandmarks: ["Takoradi Airport", "Market Circle"],
      isFeatured: false,
      locationSlug: "airport-ridge-takoradi",
      agentEmail: "kwame.asante@luxeestate.africa",
      amenitySlugs: [],
      images: ["https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=80"],
      polygon: [
        [4.8985, -1.7765], [4.899, -1.7745], [4.8975, -1.774], [4.897, -1.776]
      ]
    },
    {
      slug: "trasacco-extension-family-land",
      title: "Trasacco Extension Family Land",
      description: "A family land parcel adjacent to the Trasacco Valley estate, suitable for development subject to standard family-land due diligence and consent documentation.",
      zoningType: "RESIDENTIAL" as const,
      status: "UNDER_OFFER" as const,
      price: "510000",
      sizeAcres: 0.7, sizeSqm: 2833, plotDimensions: "110ft x 230ft",
      documentationStatus: "FAMILY_LAND" as const,
      address: "Trasacco Valley Extension, Accra",
      lat: 5.663, lng: -0.147,
      nearbyLandmarks: ["Trasacco Valley Estate", "East Legon"],
      isFeatured: false,
      locationSlug: "trasacco-valley-accra",
      agentEmail: "kwame.asante@luxeestate.africa",
      amenitySlugs: [],
      images: ["https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80"],
      polygon: [
        [5.6635, -0.1485], [5.664, -0.1465], [5.6625, -0.146], [5.662, -0.148]
      ]
    },
    {
      slug: "cantonments-infill-commercial-plot",
      title: "Cantonments Infill Commercial Plot",
      description: "A rare infill commercial plot in the heart of Cantonments, ideal for a boutique office building or embassy-adjacent commercial use.",
      zoningType: "COMMERCIAL" as const,
      status: "AVAILABLE" as const,
      price: "1850000",
      sizeAcres: 0.6, sizeSqm: 2428, plotDimensions: "95ft x 228ft",
      documentationStatus: "REGISTERED_TITLE" as const,
      address: "Cantonments, Accra",
      lat: 5.579, lng: -0.169,
      nearbyLandmarks: ["Cantonments Sports Club", "Osu"],
      isFeatured: true,
      locationSlug: "cantonments-accra",
      agentEmail: "kwame.asante@luxeestate.africa",
      amenitySlugs: ["247-security"],
      images: ["https://images.unsplash.com/photo-1494412651409-8963ce7935a7?auto=format&fit=crop&w=1400&q=80"],
      polygon: [
        [5.5795, -0.1698], [5.58, -0.1682], [5.5785, -0.1678], [5.578, -0.1693]
      ]
    }
  ];

  for (const land of landSeeds) {
    const { locationSlug, agentEmail, amenitySlugs, images, polygon, ...data } = land;
    await prisma.land.upsert({
      where: { slug: data.slug },
      update: {},
      create: {
        ...data,
        publishedAt: new Date(),
        location: { connect: { id: locations[locationSlug].id } },
        agent: { connect: { id: agents[agentEmail].id } },
        amenities: { connect: amenitySlugs.map((slug) => ({ slug })) },
        images: {
          create: images.map((url, index) => ({
            url,
            alt: data.title,
            sortOrder: index,
            isCover: index === 0
          }))
        },
        polygonPoints: {
          create: polygon.map(([lat, lng], index) => ({ sequence: index, lat, lng }))
        }
      }
    });
  }

  // -------------------------------------------------------------------------
  // Testimonials, FAQs, Articles, Partners, Careers
  // -------------------------------------------------------------------------
  const testimonialSeeds = [
    { authorName: "Dr. Samuel Kiprop", authorRole: "Land buyer, Aburi", quote: "LuxeEstate made my land acquisition seamless. Their due-diligence team uncovered a historical encumbrance that would have cost me thousands.", rating: 5, isFeatured: true, sortOrder: 1 },
    { authorName: "Victoria Mensah", authorRole: "Homeowner, Cantonments", quote: "I listed my house with LuxeEstate and had an offer within three weeks. The photography, virtual tour, and negotiation got me above asking price.", rating: 5, isFeatured: true, sortOrder: 2 },
    { authorName: "John & Mary Gyimah", authorRole: "First-time buyers", quote: "As first-time buyers we were intimidated by the process. Our agent guided us through every step until we found our home in East Legon.", rating: 5, isFeatured: true, sortOrder: 3 },
    { authorName: "Ibrahim Sulley", authorRole: "Landlord, Spintex", quote: "Property management with LuxeEstate has been effortless — rent lands on time, and I get a clear statement every single month.", rating: 5, isFeatured: false, sortOrder: 4 },
    { authorName: "Abena Frimpong", authorRole: "Investor", quote: "The investment advisory team's market research helped me choose the right location for my rental portfolio. Yields have exceeded projections.", rating: 5, isFeatured: false, sortOrder: 5 },
    { authorName: "Kwesi Amoako", authorRole: "Diaspora buyer, UK", quote: "Buying land from abroad felt risky, but the video walkthroughs and transparent documentation gave me full confidence to proceed remotely.", rating: 4, isFeatured: false, sortOrder: 6 }
  ];
  const existingTestimonials = await prisma.testimonial.count();
  if (existingTestimonials === 0) {
    await prisma.testimonial.createMany({ data: testimonialSeeds });
  }

  const generalFaqSeeds = [
    ["What is the process for buying land through LuxeEstate?", "Consultation, land search, site visit, legal due diligence, offer negotiation, contract signing, and transfer or title registration at the Lands Commission."],
    ["How do I verify land ownership?", "We provide a comprehensive title search report verified through the Lands Commission, cross-checked against survey plans and encumbrance certificates."],
    ["Can I buy property if I am not a Ghanaian citizen?", "Yes. Non-citizens can hold leasehold interests of up to 50 years. Our legal team guides international buyers through the specific requirements."],
    ["What financing options are available?", "We partner with leading Ghanaian banks offering mortgages, land-purchase loans, and construction financing, and help match clients with suitable products."],
    ["How long does property transfer take?", "Most transfers take 30 to 90 days from offer acceptance, depending on property type, location, and registry timelines."],
    ["How much are your fees?", "Property sales typically carry a 5% commission. Land transactions and advisory services are quoted upfront with no hidden charges."],
    ["Do you offer virtual tours for diaspora clients?", "Yes, every listing includes photography and, where available, video walkthroughs so diaspora clients can shortlist properties remotely."],
    ["What happens if I need to cancel a scheduled viewing?", "You can reschedule or cancel any viewing from your customer dashboard, or by contacting your assigned agent directly, at no charge."]
  ];
  let faqOrder = 0;
  for (const [question, answer] of generalFaqSeeds) {
    await prisma.faq.create({ data: { question, answer, category: "general", sortOrder: faqOrder++ } });
  }

  const articleSeeds = [
    {
      slug: "top-neighbourhoods-property-investment-accra-2026",
      title: "Top 5 Neighbourhoods for Property Investment in Accra in 2026",
      excerpt: "Emerging hotspots, infrastructure signals, and commercial activity shaping return on investment across Accra's suburbs.",
      content: "Accra's property market continues to mature, with infrastructure investment steadily pushing value into new corridors.\n\nEast Legon remains the benchmark for prime residential demand, but the Hills extension is now offering better entry prices with the same long-term upside. Spintex has emerged as the city's most active rental corridor, driven by young professionals and easy access to both the CBD and Tema.\n\nTrasacco Valley continues to command a premium for its resort-style gated living, while Airport Residential remains the top choice for executives who need to be minutes from Kotoka International Airport. Finally, keep an eye on Tema Community 25, where port-adjacent industrial growth is lifting residential demand nearby.\n\nAs always, work with a licensed agent who can verify title status before you commit — appreciation only matters if the underlying documentation is clean.",
      coverImage: "https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&w=1400&q=80",
      category: "Market Report",
      tags: ["Accra", "Investment", "Market Trends"],
      authorName: "Kofi Boateng",
      status: "PUBLISHED" as const,
      publishedAt: new Date("2026-01-14")
    },
    {
      slug: "understanding-land-survey-documents-ghana",
      title: "Understanding Land Survey Documents in Ghana",
      excerpt: "A practical guide to site plans, indentures, land title certificates, and the registration process at the Lands Commission.",
      content: "Buying land in Ghana means becoming fluent in a specific set of documents, and getting this wrong is the single biggest source of disputes.\n\nA site plan shows the precise boundary of a parcel, prepared and stamped by a licensed surveyor. An indenture is the legal deed transferring interest in land, most common for leasehold and family-land transactions. A Land Title Certificate, issued by the Lands Commission, represents the strongest form of registered ownership, and should always be the end goal of any transaction.\n\nBefore you pay a cedi, insist on a title search at the Lands Commission to check for competing claims or encumbrances, and have a licensed surveyor confirm that the site plan matches the physical boundary on the ground. LuxeEstate's documentation team handles every step of this process for our clients.",
      coverImage: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1400&q=80",
      category: "Guides",
      tags: ["Land Law", "Documentation", "Guides"],
      authorName: "Dr. Sarah Mwangi",
      status: "PUBLISHED" as const,
      publishedAt: new Date("2025-12-02")
    },
    {
      slug: "sustainable-building-practices-ghanaian-homes",
      title: "Sustainable Building Practices for Ghanaian Homes",
      excerpt: "Solar power, rainwater harvesting, and efficient materials that cut costs and improve resilience against Accra's power fluctuations.",
      content: "With electricity tariffs rising and dumsor still a recent memory for many homeowners, sustainable building choices are no longer a luxury — they are sound financial planning.\n\nA well-sized solar-and-battery system can now cover the bulk of a household's daytime power needs, while a simple rainwater harvesting setup significantly reduces dependence on borehole pumping. Building with locally-produced compressed earth blocks or well-cured sandcrete, rather than imported alternatives, also cuts both cost and embodied carbon.\n\nWe increasingly see these features listed as selling points on our platform, and our data shows homes with backup solar systems rent and resell faster than comparable properties without them.",
      coverImage: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1400&q=80",
      category: "Sustainability",
      tags: ["Sustainability", "Solar", "Construction"],
      authorName: "Michael Rodriguez",
      status: "PUBLISHED" as const,
      publishedAt: new Date("2025-11-20")
    },
    {
      slug: "renting-vs-buying-in-accra-2026",
      title: "Renting vs. Buying in Accra: What the 2026 Numbers Say",
      excerpt: "A look at rental yields, mortgage rates, and the break-even horizon for buyers considering Accra's major suburbs.",
      content: "The rent-versus-buy decision in Accra depends heavily on financing cost and how long you plan to stay. With mortgage rates still elevated, the break-even horizon for buying over renting in prime suburbs currently sits between six and eight years for most buyers.\n\nThat said, cedi depreciation against major currencies has historically made real, unencumbered property a strong long-term store of value for both resident and diaspora buyers, which is why land and outright home purchases remain popular even when the pure cash-flow math favours renting in the short term.\n\nOur investment advisory team can model both scenarios against your specific financing terms before you commit.",
      coverImage: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1400&q=80",
      category: "Market Report",
      tags: ["Investment", "Mortgages", "Market Trends"],
      authorName: "Kofi Boateng",
      status: "PUBLISHED" as const,
      publishedAt: new Date("2026-02-05")
    },
    {
      slug: "diaspora-guide-to-buying-property-in-ghana",
      title: "A Diaspora Guide to Buying Property in Ghana",
      excerpt: "Power of attorney, remote due diligence, and remittance logistics for Ghanaians abroad investing back home.",
      content: "Every year, a growing share of our buyers are Ghanaians in the diaspora purchasing property remotely — and the process is far more manageable today than it once was.\n\nA registered power of attorney lets a trusted representative sign documents on your behalf, though we recommend limiting its scope to a single transaction. Remote due diligence is handled through video site visits and digitally shared title-search reports, so you can review everything before wiring funds. Most banks now support direct international transfers for property purchases, though it is worth confirming documentation requirements with your bank ahead of time to avoid delays.\n\nOur diaspora desk exists specifically to walk international clients through each of these steps.",
      coverImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
      category: "Guides",
      tags: ["Diaspora", "Guides", "Land Law"],
      authorName: "Dr. Sarah Mwangi",
      status: "PUBLISHED" as const,
      publishedAt: new Date("2025-10-18")
    },
    {
      slug: "commercial-real-estate-outlook-tema-takoradi",
      title: "Commercial Real Estate Outlook: Tema and Takoradi",
      excerpt: "Port-driven demand and industrial expansion are reshaping commercial property fundamentals outside Accra.",
      content: "While Accra dominates headlines, Tema and Takoradi are quietly building some of the country's strongest commercial fundamentals, driven by port throughput and oil-and-gas-adjacent business activity.\n\nWarehousing near Tema Port continues to see the tightest vacancy of any commercial asset class we track, while Takoradi's Airport Ridge district is attracting retail and office demand as the city's business community expands beyond the traditional Market Circle core.\n\nFor investors willing to look past Accra, both markets currently offer better yields on commercial assets than the capital, albeit with a smaller pool of institutional-grade stock.",
      coverImage: "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1400&q=80",
      category: "Market Report",
      tags: ["Commercial", "Tema", "Takoradi"],
      authorName: "Kofi Boateng",
      status: "PUBLISHED" as const,
      publishedAt: new Date("2025-09-29")
    }
  ];
  for (const article of articleSeeds) {
    await prisma.article.upsert({ where: { slug: article.slug }, update: {}, create: article });
  }

  const partnerSeeds = [
    { name: "GCB Bank", logoUrl: "https://dummyimage.com/240x120/eaf4ff/0b4a8f&text=GCB+Bank" },
    { name: "Ecobank Ghana", logoUrl: "https://dummyimage.com/240x120/eaf4ff/0b4a8f&text=Ecobank" },
    { name: "Fidelity Bank Ghana", logoUrl: "https://dummyimage.com/240x120/eaf4ff/0b4a8f&text=Fidelity+Bank" },
    { name: "Republic Bank Ghana", logoUrl: "https://dummyimage.com/240x120/eaf4ff/0b4a8f&text=Republic+Bank" },
    { name: "Ghana Institution of Surveyors", logoUrl: "https://dummyimage.com/240x120/eaf4ff/0b4a8f&text=GhIS" },
    { name: "Ghana Real Estate Developers Association", logoUrl: "https://dummyimage.com/240x120/eaf4ff/0b4a8f&text=GREDA" },
    { name: "Mapbox", logoUrl: "https://dummyimage.com/240x120/eaf4ff/0b4a8f&text=Mapbox" },
    { name: "Amazon Web Services", logoUrl: "https://dummyimage.com/240x120/eaf4ff/0b4a8f&text=AWS" }
  ];
  for (let i = 0; i < partnerSeeds.length; i++) {
    await prisma.partner.create({ data: { ...partnerSeeds[i], sortOrder: i } });
  }

  const careerSeeds = [
    {
      slug: "senior-sales-executive-accra",
      title: "Senior Sales Executive",
      department: "Sales",
      type: "FULL_TIME" as const,
      location: "Accra, Ghana",
      description: "We're looking for an experienced sales executive to join our growing agency team, representing premium residential and land listings across Greater Accra.",
      responsibilities: ["Manage a portfolio of buyer and seller clients", "Conduct property viewings and negotiations", "Maintain accurate listing and pipeline records", "Collaborate with our legal team on documentation"],
      requirements: ["3+ years in real estate sales", "Valid GREDA agent registration or willingness to obtain one", "Strong negotiation and communication skills", "Own reliable transport"],
      status: "OPEN" as const
    },
    {
      slug: "legal-associate-conveyancing",
      title: "Legal Associate — Conveyancing",
      department: "Legal",
      type: "FULL_TIME" as const,
      location: "Accra, Ghana",
      description: "Support our Head of Legal in managing title searches, sale agreements, and land registration for a high volume of property and land transactions.",
      responsibilities: ["Conduct title searches at the Lands Commission", "Draft and review sale and purchase agreements", "Liaise with clients and government registries", "Track transaction milestones to closing"],
      requirements: ["LLB with active Bar Council enrolment", "1-3 years of conveyancing experience", "Detail-oriented with strong written communication"],
      status: "OPEN" as const
    },
    {
      slug: "licensed-land-surveyor",
      title: "Licensed Land Surveyor",
      department: "Surveying",
      type: "FULL_TIME" as const,
      location: "Kumasi, Ghana",
      description: "Join our technical team conducting boundary surveys, beacon placement, and GIS mapping for land listings across the Ashanti and Eastern regions.",
      responsibilities: ["Conduct cadastral and topographical surveys", "Prepare certified site plans and area calculations", "Coordinate beacon placement with landowners", "Maintain our digital polygon database"],
      requirements: ["Licensed with the Survey and Mapping Division", "GPS and drone survey experience", "Proficiency in GIS software"],
      status: "OPEN" as const
    },
    {
      slug: "property-manager-tema",
      title: "Property Manager",
      department: "Property Management",
      type: "FULL_TIME" as const,
      location: "Tema, Ghana",
      description: "Oversee a growing portfolio of residential and commercial rental units, managing tenant relationships, maintenance, and rent collection.",
      responsibilities: ["Manage tenant onboarding and lease renewals", "Coordinate maintenance vendors", "Track rent collection and arrears", "Prepare monthly owner reports"],
      requirements: ["2+ years in property or facility management", "Strong organisational and people skills", "Comfortable with digital reporting tools"],
      status: "OPEN" as const
    },
    {
      slug: "digital-marketing-specialist",
      title: "Digital Marketing Specialist",
      department: "Marketing",
      type: "CONTRACT" as const,
      location: "Accra, Ghana (Hybrid)",
      description: "Drive listing visibility and diaspora campaigns across paid social, search, and email for our growing portfolio of properties and land.",
      responsibilities: ["Plan and execute paid social and search campaigns", "Manage listing syndication across property portals", "Report on campaign performance weekly", "Coordinate photography and video shoots"],
      requirements: ["2+ years in digital marketing, ideally real estate or e-commerce", "Google Ads and Meta Ads certification preferred", "Strong analytical skills"],
      status: "OPEN" as const
    }
  ];
  for (const career of careerSeeds) {
    await prisma.career.upsert({ where: { slug: career.slug }, update: {}, create: career });
  }

  // -------------------------------------------------------------------------
  // Offices, department contacts, site settings
  // -------------------------------------------------------------------------
  if ((await prisma.officeLocation.count()) === 0) {
    await prisma.officeLocation.createMany({
      data: [
        { name: "Accra Headquarters", addressLine: "The Octagon, Independence Avenue", city: "Accra", phone: "+233 30 274 1000", email: "accra@luxeestate.africa", lat: 5.5731, lng: -0.2073, isHeadquarters: true, sortOrder: 0 },
        { name: "Kumasi Office", addressLine: "Ridge Towers, Kumasi", city: "Kumasi", phone: "+233 32 202 5000", email: "kumasi@luxeestate.africa", lat: 6.6885, lng: -1.6244, isHeadquarters: false, sortOrder: 1 },
        { name: "Takoradi Office", addressLine: "Airport Ridge Business Centre", city: "Takoradi", phone: "+233 31 204 8000", email: "takoradi@luxeestate.africa", lat: 4.8962, lng: -1.7554, isHeadquarters: false, sortOrder: 2 }
      ]
    });
  }

  if ((await prisma.departmentContact.count()) === 0) {
    await prisma.departmentContact.createMany({
      data: [
        { department: "Sales & Agency", email: "sales@luxeestate.africa", phone: "+233 24 111 2233", description: "Property and land sales enquiries", sortOrder: 0 },
        { department: "Legal & Documentation", email: "legal@luxeestate.africa", phone: "+233 30 274 1010", description: "Title verification, conveyancing, and registration", sortOrder: 1 },
        { department: "Property Management", email: "management@luxeestate.africa", phone: "+233 24 222 3344", description: "Landlord and tenant support", sortOrder: 2 },
        { department: "Investment Advisory", email: "invest@luxeestate.africa", phone: "+233 30 274 1020", description: "Portfolio strategy and market research", sortOrder: 3 },
        { department: "Customer Support", email: "support@luxeestate.africa", phone: "+233 30 274 1000", description: "General enquiries and account support", sortOrder: 4 }
      ]
    });
  }

  await prisma.siteSetting.upsert({
    where: { id: "singleton" },
    update: {},
    create: {
      id: "singleton",
      companyName: "LuxeEstate Africa",
      tagline: "Where Dreams Find Their Address",
      email: "info@luxeestate.africa",
      phone: "+233 30 274 1000",
      whatsapp: "+233 24 111 2233",
      addressLine: "The Octagon, Independence Avenue",
      city: "Accra",
      businessHours: { monday_friday: "8:00am - 6:00pm", saturday: "9:00am - 2:00pm", sunday: "Closed" },
      facebookUrl: "https://facebook.com/luxeestateafrica",
      twitterUrl: "https://twitter.com/luxeestateafrica",
      instagramUrl: "https://instagram.com/luxeestateafrica",
      linkedinUrl: "https://linkedin.com/company/luxeestateafrica",
      heroHeadline: "Where Dreams Find Their Address",
      heroSubtext: "Discover premium properties, verified land parcels, and seamless real estate solutions across Ghana's most desirable locations.",
      stats: [
        { label: "Properties Listed", value: "1,247+" },
        { label: "Client Satisfaction", value: "98%" },
        { label: "Total Transaction Value", value: "GH₵28B+" },
        { label: "Expert Agents", value: "47+" }
      ]
    }
  });

  // -------------------------------------------------------------------------
  // Sample interaction data (favorites, comparisons, enquiries, appointments)
  // -------------------------------------------------------------------------
  const villa = await prisma.property.findUniqueOrThrow({ where: { slug: "5-bedroom-villa-pool-east-legon" } });
  const townhouse = await prisma.property.findUniqueOrThrow({ where: { slug: "4-bedroom-townhouse-cantonments" } });
  const apartment = await prisma.property.findUniqueOrThrow({ where: { slug: "3-bedroom-apartment-airport-residential" } });
  const eastLegonPlot = await prisma.land.findUniqueOrThrow({ where: { slug: "east-legon-hills-residential-plot" } });
  const spintexPlot = await prisma.land.findUniqueOrThrow({ where: { slug: "spintex-mixed-use-development-site" } });

  const sarah = customers["sarah.customer@gmail.com"];
  const kojo = customers["kojo.customer@gmail.com"];

  await prisma.favorite.createMany({
    data: [
      { userId: sarah.id, propertyId: villa.id },
      { userId: sarah.id, propertyId: townhouse.id },
      { userId: sarah.id, landId: eastLegonPlot.id },
      { userId: kojo.id, propertyId: apartment.id },
      { userId: kojo.id, landId: spintexPlot.id }
    ],
    skipDuplicates: true
  });

  await prisma.comparisonItem.createMany({
    data: [
      { userId: sarah.id, propertyId: villa.id },
      { userId: sarah.id, propertyId: townhouse.id },
      { userId: kojo.id, landId: eastLegonPlot.id },
      { userId: kojo.id, landId: spintexPlot.id }
    ],
    skipDuplicates: true
  });

  if ((await prisma.enquiry.count()) === 0) {
    await prisma.enquiry.createMany({
      data: [
        { name: "Sarah Boateng", email: "sarah.customer@gmail.com", phone: "+233 20 555 1010", subject: "Viewing request", message: "I'd like to schedule a viewing for the East Legon villa this weekend.", type: "PROPERTY", status: "NEW", userId: sarah.id, propertyId: villa.id, assignedAgentId: agents["james.mensah@luxeestate.africa"].id, source: "property_detail" },
        { name: "Kojo Antwi", email: "kojo.customer@gmail.com", phone: "+233 20 555 2020", subject: "Land title question", message: "Can you confirm the documentation status on the Spintex mixed-use plot before I make an offer?", type: "LAND", status: "IN_PROGRESS", userId: kojo.id, landId: spintexPlot.id, assignedAgentId: agents["kwame.asante@luxeestate.africa"].id, source: "land_detail" },
        { name: "Efua Darko", email: "efua.customer@gmail.com", phone: "+233 20 555 3030", subject: "Property management enquiry", message: "I have two rental units in Spintex and would like a management proposal.", type: "SERVICE", status: "NEW", serviceId: services["property-management"].id, source: "services_page" },
        { name: "Yaw Adjei", email: "yaw.adjei@example.com", subject: "General enquiry about mortgage partners", message: "Which banks do you work with for mortgage financing on listed properties?", type: "GENERAL", status: "RESOLVED", source: "contact_form" },
        { name: "Linda Osei", email: "linda.osei@example.com", subject: "Application: Digital Marketing Specialist", message: "I've attached my CV and portfolio for the Digital Marketing Specialist role.", type: "CAREER", status: "NEW", source: "careers_page" }
      ]
    });
  }

  if ((await prisma.appointment.count()) === 0) {
    await prisma.appointment.createMany({
      data: [
        { userId: sarah.id, agentId: agents["james.mensah@luxeestate.africa"].id, propertyId: villa.id, contactName: "Sarah Boateng", contactEmail: "sarah.customer@gmail.com", contactPhone: "+233 20 555 1010", scheduledAt: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), status: "CONFIRMED" },
        { userId: kojo.id, agentId: agents["kwame.asante@luxeestate.africa"].id, landId: spintexPlot.id, contactName: "Kojo Antwi", contactEmail: "kojo.customer@gmail.com", contactPhone: "+233 20 555 2020", scheduledAt: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), status: "PENDING" },
        { agentId: agents["james.mensah@luxeestate.africa"].id, propertyId: townhouse.id, contactName: "Prospective Buyer", contactEmail: "prospect@example.com", scheduledAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), status: "COMPLETED" },
        { agentId: agents["ama.owusu@luxeestate.africa"].id, propertyId: apartment.id, contactName: "Walk-in Enquiry", contactEmail: "walkin@example.com", scheduledAt: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000), status: "PENDING" }
      ]
    });
  }

  const surveyorCareer = await prisma.career.findUniqueOrThrow({ where: { slug: "licensed-land-surveyor" } });
  if ((await prisma.careerApplication.count()) === 0) {
    await prisma.careerApplication.createMany({
      data: [
        { careerId: surveyorCareer.id, applicantName: "Emmanuel Tetteh", email: "e.tetteh@example.com", phone: "+233 24 777 8899", resumeUrl: "https://example.com/resumes/emmanuel-tetteh.pdf", coverLetter: "I have five years of GPS surveying experience across the Greater Accra region." }
      ]
    });
  }

  await prisma.newsletterSubscriber.createMany({
    data: [{ email: "subscriber1@example.com" }, { email: "subscriber2@example.com" }],
    skipDuplicates: true
  });

  console.log("Seed complete.");
  console.log("Admin login: admin@luxeestate.africa / AdminDemo123!");
  console.log("Agent login: james.mensah@luxeestate.africa / AgentDemo123!");
  console.log("Customer login: sarah.customer@gmail.com / CustomerDemo123!");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
