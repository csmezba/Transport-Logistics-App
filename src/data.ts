import { ServiceItem, TeamMember, TimelineEvent, JobListing, BlogArticle } from './types';

export const SERVICES_DATA: ServiceItem[] = [
  // TRANSPORTATION
  {
    id: 'ftl',
    title: 'Full Truckload (FTL)',
    category: 'transportation',
    shortDesc: 'Dedicated transport capacity for maximum security, speed, and efficiency across Canada and North America.',
    longDesc: 'Our Full Truckload (FTL) division provides premium, asset-based dedicated transport capacities. Operating a highly modern fleet across key Canadian shipping lanes and trans-border corridors, we guarantee on-time schedules, continuous GPS monitoring, and direct cargo handling without intermediate transfers.',
    features: [
      'Dedicated asset-based fleet with late-model tractors',
      'Real-time GPS tracking and geofencing notifications',
      'High-security lock systems and continuous route optimization',
      'Cross-Canada and regional corridor coverage (Windsor-Quebec City, Western Link)',
      '24/7 dedicated dispatch and transit support centers'
    ],
    icon: 'Truck',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'ltl',
    title: 'Less Than Truckload (LTL)',
    category: 'transportation',
    shortDesc: 'Cost-effective consolidated shipping solutions with advanced scheduling and multi-hub distribution.',
    longDesc: 'Reduce supply chain overhead with our intelligent LTL solutions. We combine partial loads into organized, regional dispatch streams, leveraging our robust cross-dock network in Montreal, Toronto, Calgary, and Vancouver to minimize handling times and ensure cargo arrives intact.',
    features: [
      'Dynamic volume-consolidation and automated load planning',
      'Comprehensive terminal network for smooth transshipment',
      'Guaranteed transit day options and expedited handling',
      'Competitive lane-based pricing models',
      'Detailed density-based cargo classifications'
    ],
    icon: 'PackageSearch',
    image: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'cross-border',
    title: 'Cross-Border Transport',
    category: 'transportation',
    shortDesc: 'Seamless USA-Canada freight forwarding with dedicated customs compliance and certified safety protocols.',
    longDesc: 'Navigate the complexities of cross-border shipping with ease. We operate certified C-TPAT, FAST, PIP, and CSA trans-border services, ensuring expedited customs clearance at major gateways. Our certified in-house brokers ensure perfect documentation compliance for zero-delay crossings.',
    features: [
      'Fully certified C-TPAT, PIP, FAST, and CSA carrier operations',
      'Direct EDI integration with US and Canadian Customs databases',
      'Bilingual, cross-border specialized operations managers',
      'Direct access to major dry van and flatbed lane capacities',
      'Secure bonded warehouse terminals near border entry points'
    ],
    icon: 'Globe',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'temperature-controlled',
    title: 'Temperature-Controlled (Reefer)',
    category: 'transportation',
    shortDesc: 'Active climate-monitored refrigerated and heated transport for food, pharmaceutical, and sensitive cargo.',
    longDesc: 'Protect your cargo integrity with our high-end, multi-zone temperature-controlled reefers. Operating with state-of-the-art climate units and remote telemetry, we provide continuous tracking and complete temperature logs for sensitive pharmaceutical, food, and beverage cargo.',
    features: [
      'Multi-temperature zone state-of-the-art reefer trailers',
      'Continuous remote telemetry and independent thermal data-logging',
      'HACCP and pharmaceutical-grade sanitation compliance',
      'Heated transport configurations for harsh Canadian winter corridors',
      'Dual redundant cooling systems on long-haul configurations'
    ],
    icon: 'ThermometerSnowflake',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'specialized-freight',
    title: 'Specialized & Flatbed Freight',
    category: 'transportation',
    shortDesc: 'Heavy haul, oversized load, and specialized project cargo handling across diverse industrial landscapes.',
    longDesc: 'For cargo that exceeds standard configurations, our specialized project logistics team delivers perfect execution. We coordinate permits, route clearances, specialized step-deck, flatbed, or double-drop trailers, and escorts to move heavy industrial, agricultural, and construction machinery safely.',
    features: [
      'Extensive fleet of step-decks, flatbeds, multi-axles, and extendable trailers',
      'In-house engineering, permit management, and escort coordinating crews',
      'Strategic transport solutions for aerospace, energy, and mining infrastructure',
      'Heavy-haul rigging and crane-transfer coordination',
      'Comprehensive cargo indemnity and specialized liability coverages'
    ],
    icon: 'ShieldAlert',
    image: 'https://images.unsplash.com/photo-1508962914676-134849a727f0?auto=format&fit=crop&q=80&w=800'
  },

  // WAREHOUSING
  {
    id: 'warehousing',
    title: 'Enterprise Warehousing & 3PL',
    category: 'warehousing',
    shortDesc: 'Over 1.5 million square feet of secure, class-A, food-grade storage facilities in core Canadian logistics hubs.',
    longDesc: 'Our class-A warehousing solutions operate as the backbone of your supply chain. Strategically situated in Montreal, Toronto, Calgary, and Vancouver, our facilities feature top-tier security, temperature profiling, high-density racking, and integration with advanced Warehouse Management Systems (WMS).',
    features: [
      'Fully secure class-A storage with 24/7 video monitoring',
      'State-of-the-art Warehouse Management Systems (WMS) with ERP sync',
      'Cross-docking and inventory velocity optimization',
      'Value-added packaging, labeling, kitting, and product assembly',
      'Dedicated reverse logistics and asset returns management'
    ],
    icon: 'Warehouse',
    image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'cold-storage',
    title: 'Cold Storage Warehousing',
    category: 'warehousing',
    shortDesc: 'Sub-zero and deep-chill storage systems compliant with strict health and safety standards.',
    longDesc: 'Our specialized cold storage facilities provide continuous temperature monitoring from deep freeze to cold-room storage. Equipped with automated backup generators and sanitization safeguards, we protect perishable food networks, vaccines, and chemical inventories from temperature breaches.',
    features: [
      'Sub-zero blast freezing and controlled atmosphere cold-rooms',
      'HACCP and Health Canada compliant sanitation layouts',
      'Automated redundancy generators for guaranteed continuous power',
      'Real-time automated temperature alerts with immediate dispatch reporting',
      'Bespoke chemical and bio-medical cold storage zones'
    ],
    icon: 'FlameKindling',
    image: 'https://images.unsplash.com/photo-1583258292688-d0213df4a3a8?auto=format&fit=crop&q=80&w=800'
  },

  // LOGISTICS
  {
    id: 'supply-chain-consulting',
    title: 'Supply Chain Consulting & Management',
    category: 'logistics',
    shortDesc: 'Bespoke end-to-end network optimization, logistics profiling, and carbon reduction strategy mapping.',
    longDesc: 'Align your distribution patterns with global efficiency standards. Our in-house data architects leverage machine learning to map routes, optimize warehousing nodes, improve inventory turnover, and design carbon-reduced supply chains that significantly trim annual operation expenses.',
    features: [
      'Advanced network design and route density mapping',
      'Carbon-accounting and transport electrification advisory',
      'Inventory modeling and lean inventory replenishment structuring',
      'Carrier-rationalization and global tariff alignment auditing',
      'Disaster-recovery planning and global route contingency design'
    ],
    icon: 'Network',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'freight-brokerage',
    title: 'Elite Freight Brokerage',
    category: 'logistics',
    shortDesc: 'On-demand transport capacity scaling with vetted 3rd party carriers across North America.',
    longDesc: 'Never suffer from capacity constraints again. Our elite freight brokerage connects your supply chain with thousands of vetted, safety-rated third-party carriers. Whether managing dynamic peak season surges or complex remote drop-offs, we provide fully-insured logistics continuity.',
    features: [
      'Direct access to over 15,000 highly vetted transport partners',
      'Rigorous ongoing carrier safety-rating and insurance-validating audits',
      'Dynamic spot-market rate matching and load-booking services',
      'Single-point billing and unified tracking interface',
      'Experienced flatbed, dry-van, and intermodal capacity coordination'
    ],
    icon: 'Briefcase',
    image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=800'
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Jean-Francois Tremblay',
    role: 'Chief Executive Officer',
    bio: 'Over 25 years of leadership in North American logistics. Committed to sustainable fleet electrification and customer-first service frameworks.',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400'
  },
  {
    name: 'Sarah Jenkins, P.Eng',
    role: 'Chief Operating Officer',
    bio: 'An expert in high-density warehouse automation and supply chain design. Previously led industrial infrastructure projects across the Canadian Prairies.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400'
  },
  {
    name: 'Marcus Vance',
    role: 'Vice President of Custom Compliance & Brokerage',
    bio: 'A certified Customs specialist with two decades of experience coordinating complex cross-border trade lanes and C-TPAT security compliance.',
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400'
  },
  {
    name: 'Evelyn Dubé',
    role: 'Director of Sustainability & Safety',
    bio: 'Pioneered the corporate green transport roadmap, focusing on Class 8 alternative fuel integration, smart routing, and absolute safety metrics.',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400'
  }
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    year: '1998',
    title: 'The Blueprint',
    description: 'Polaris is founded in Montreal, Quebec with a modest fleet of five dry vans servicing regional manufacturing corridors.'
  },
  {
    year: '2005',
    title: 'Cross-Border Excellence',
    description: 'Secures C-TPAT and FAST certifications, establishing daily direct-freight schedules between Ontario, Quebec, and major US Eastern hubs.'
  },
  {
    year: '2012',
    title: 'Western Expansion',
    description: 'Establishes state-of-the-art terminals in Calgary and Vancouver, solidifying a truly national, coast-to-coast logistics footprint.'
  },
  {
    year: '2018',
    title: 'Next-Gen Warehousing',
    description: 'Launches 500,000 sq.ft of LEED-certified temperature-monitored warehousing and smart WMS, moving into specialized 3PL and cold chain.'
  },
  {
    year: '2022',
    title: 'Fleet Electrification & AI Integration',
    description: 'Integrates real-time machine-learning route optimizers and introduces the first fully-electric class 8 heavy tractors to our short-haul routes.'
  },
  {
    year: '2026',
    title: 'Pioneering Modern Supply Chain',
    description: 'Operating over 1.5 million sq.ft. of warehousing and a carbon-optimized fleet, Polaris stands as the benchmark for premium Canadian logistics.'
  }
];

export const JOB_LISTINGS: JobListing[] = [
  {
    id: 'job-1',
    title: 'Class 1 Long-Haul Driver (Cross-Border)',
    department: 'Transportation',
    location: 'Montreal Terminal & Interstate',
    type: 'Full-Time',
    description: 'We are seeking safety-focused, certified Class 1 Professional Drivers to manage premium cross-border dry van lanes between Canada and the US Midwest/Northeast.',
    requirements: [
      'Valid Class 1 (or AZ) License with clean commercial driver abstract',
      'Minimum of 2 years of verifiable over-the-road commercial driving experience',
      'FAST card certification (or clean record eligible to apply immediately)',
      'Commitment to continuous logs compliance and absolute safety regulations',
      'Excellent professional communication and customer relation skills'
    ],
    benefits: [
      'Highly competitive mileage rates plus safety and mileage tier bonuses',
      'Premium, late-model dedicated tractor (Peterbilt or Volvo models with full amenities)',
      'Comprehensive family medical, dental, and life insurance benefits from Day 1',
      'Company-matched RRSP program up to 5%',
      'Paid border crossings, layovers, and terminal waiting times'
    ]
  },
  {
    id: 'job-2',
    title: 'Senior Logistics Analyst',
    department: 'Supply Chain Consulting',
    location: 'Toronto (HQ) / Hybrid',
    type: 'Full-Time',
    description: 'Drive efficiency across North American supply chains. You will analyze freight volumes, warehouse distribution flows, and transit timelines to design optimization strategies for enterprise customers.',
    requirements: [
      'Bachelors degree in Supply Chain Management, Logistics, Engineering, or Data Analytics',
      '3+ years of experience analyzing transport networks or warehouse distribution nodes',
      'Expert proficiency in SQL, Tableau, and advanced network simulation modeling tools',
      'Strong conceptual understanding of CPG and automotive retail distribution structures',
      'Superb client-facing presentation and business-writing credentials'
    ],
    benefits: [
      'Competitive salary matching senior tier credentials with annual performance bonus',
      'Flexible hybrid work environment (2 days on-site, 3 days remote)',
      'Subsidized professional development (SCMA, PLog, or APICS certifications)',
      'Generous paid-time-off and family support wellness allowance',
      'Direct growth pathway to Director of Logistics Engineering'
    ]
  },
  {
    id: 'job-3',
    title: 'Warehouse Operations Supervisor',
    department: 'Warehousing & 3PL',
    location: 'Calgary Terminal',
    type: 'Full-Time',
    description: 'Lead safety and logistics velocity. You will oversee a high-density, automated 250,000 sq.ft. distribution center, leading a dedicated team of material handlers and forklift operators.',
    requirements: [
      '3+ years of warehouse leadership or shift supervisory experience',
      'Strong hands-on experience operating major WMS software (SAP or Manhattan preferred)',
      'Certified trainer for forklift operations (Counterbalance and Reach truck models)',
      'Excellent hazard prevention credentials and deep knowledge of OH&S standards',
      'Ability to thrive in high-velocity, multi-dock environments'
    ],
    benefits: [
      'Excellent hourly salary with guaranteed shift differentials and overtime eligibility',
      'Comprehensive wellness program including physical therapy and gym credits',
      'Company-provided uniform, custom boots allowance, and safety equipment',
      'Retirement pension structure with progressive company matches',
      'Internal leadership growth pathways'
    ]
  }
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'post-1',
    title: 'The Future of Class 8 Heavy Fleet Electrification in Canada',
    category: 'Sustainability',
    summary: 'An inside look at how Polaris is overcoming Canadian winter temperatures and infrastructure barriers to roll out carbon-zero heavy transport.',
    content: `As Canada accelerates toward net-zero carbon goals, the heavy transport industry faces a monumental paradigm shift. At Polaris, we believe that sustainability is not a marketing catchphrase, but an engineering mandate. Our fleet electrification program represents our most ambitious capital investment to date.

Operating electric Class 8 heavy-duty vehicles in Canada presents unique geographical and climatic challenges. Lithium-ion batteries experience significant thermal efficiency losses in sub-zero winter temperatures, which can affect expected range. To overcome this, our engineering team has integrated state-of-the-art smart thermal pre-conditioning loops at our terminal charging hubs in Montreal and Toronto. By warming the truck batteries while still plugged into the high-voltage grid, we preserve maximum charge for active highway transit.

In partnership with leading clean energy utilities, we have established megawatt-level dedicated fast-charging stations across the busy Windsor-Quebec City corridor. These stations can charge a heavy tractor to 80% capacity in under 45 minutes, matching the standard driver rest breaks required by safety regulations. By targeting urban delivery networks and regional corridors, we have successfully replaced traditional diesel trucks on multiple recurring routes, preventing over 450,000 kilograms of CO2 emissions in this fiscal quarter alone. Our next phase introduces hydrogen-fuel cell hybrid configurations to conquer long-haul western corridors through the Rockies.`,
    author: 'Evelyn Dubé',
    date: '2026-06-12',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&q=80&w=800',
    tags: ['Electrification', 'Green Logistics', 'Innovation', 'Canada Fleet']
  },
  {
    id: 'post-2',
    title: 'Surviving Peak Season: Supply Chain Resilience and Reshoring',
    category: 'Logistics Strategy',
    summary: 'How shifting manufacturing patterns and regional cross-docking protect supply networks from sudden global disruptions.',
    content: `Global maritime congestion, unpredictable tariff modifications, and volatile energy costs are forcing major North American brands to rethink their offshoring models. In our consultancies with leading retail, automotive, and food-grade clients, the strategic pivot from "just-in-time" to "just-in-case" inventory logistics has emerged as the defining factor for corporate survival.

Reshoring and nearshoring—specifically locating production nodes in Mexico or regional US and Canadian centers—dramatically trim transit timelines and minimize structural exposure to global shipping bottleneck zones. However, localized manufacturing requires a highly responsive regional distribution network to succeed. 

At Polaris, we facilitate this transition by designing agile regional cross-docking structures. Instead of storing massive static volumes in expensive central hubs, our clients route high-frequency, consolidated truckloads into decentralized terminals in Toronto, Calgary, and Vancouver. Here, goods are immediately scanned, sorted, and loaded onto regional distribution fleets. By optimizing route densities and utilizing automated warehouse management pipelines, we reduce total order cycle times by up to 35%, ensuring shelf-space fulfillment remains absolutely continuous even during intense peak holiday seasons.`,
    author: 'Sarah Jenkins, P.Eng',
    date: '2026-05-24',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=800',
    tags: ['Nearshoring', '3PL Solutions', 'Agility', 'Warehouse Velocity']
  },
  {
    id: 'post-3',
    title: 'A Guide to C-TPAT, PIP and Customs Compliance at the US-Canada Border',
    category: 'Customs Compliance',
    summary: 'A deep dive into cross-border logistics certifications that guarantee zero delays at major gateways.',
    content: `Each day, over $2 billion in trade crosses the border between Canada and the United States. For commercial manufacturers, a customs delay of even a few hours can disrupt production schedules, compromise cold chains, and trigger hefty administrative fines. Understanding and maintaining border safety certifications is essential for any high-performance enterprise supply chain.

Customs-Trade Partnership Against Terrorism (C-TPAT) and Partners in Protection (PIP) represent the premier voluntary supply chain security programs led by US Customs and Border Protection and the Canada Border Services Agency (CBSA). Operating as certified members of these programs provides commercial fleets with expedited transit lanes and significantly lower cargo audit frequencies.

To maintain these certifications, Polaris implements rigorous physical security protocols at our terminal network. This includes continuous geofenced GPS locks, comprehensive gatehouse logs, biometric driver verifications, and automated 17-point container inspection workflows. Our Class 1 drivers receive extensive ongoing training in hazard identification and contraband prevention. By marrying top-tier compliance audits with direct EDI links to customs databases, we ensure our cross-border fleet clears key ports of entry like Windsor-Detroit, Sarnia-Port Huron, and Pacific Highway with maximum safety and absolute minimum dwell time.`,
    author: 'Marcus Vance',
    date: '2026-04-18',
    readTime: '7 min read',
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=800',
    tags: ['Customs', 'C-TPAT', 'Cross-Border', 'Border Security']
  }
];

export const OFFICE_LOCATIONS = [
  {
    city: 'Montreal (Corporate HQ)',
    province: 'Quebec',
    address: '8400 Rue Saint-Jacques, Montreal, QC H4B 1W8',
    phone: '+1 (514) 555-0198',
    email: 'mtl@polarislogistics.ca',
    role: 'Corporate Headquarters, Freight Forwarding & Cross-Dock Terminal',
    coords: { x: 70, y: 75 } // approx placement on Canada map relative box
  },
  {
    city: 'Toronto Terminal',
    province: 'Ontario',
    address: '220 Mississauga Road, Mississauga, ON L5N 1A3',
    phone: '+1 (416) 555-0142',
    email: 'yyz@polarislogistics.ca',
    role: 'Central Dispatch Hub, Fleet Management & Automated Warehousing',
    coords: { x: 65, y: 82 }
  },
  {
    city: 'Calgary Hub',
    province: 'Alberta',
    address: '5250 84th Avenue SE, Calgary, AB T2C 2X8',
    phone: '+1 (403) 555-0110',
    email: 'yyc@polarislogistics.ca',
    role: 'Western Regional Office, Cold Storage & Prairie Intermodal Network',
    coords: { x: 30, y: 68 }
  },
  {
    city: 'Vancouver Gateway',
    province: 'British Columbia',
    address: '1150 Glen Drive, Vancouver, BC V6A 3M6',
    phone: '+1 (604) 555-0125',
    email: 'yvr@polarislogistics.ca',
    role: 'Pacific Rim Trade Hub, Port Drayage & Multimodal Distribution',
    coords: { x: 18, y: 65 }
  },
  {
    city: 'Halifax Gateway',
    province: 'Nova Scotia',
    address: '250 Terminal Road, Halifax, NS B3H 1X2',
    phone: '+1 (902) 555-0167',
    email: 'yhz@polarislogistics.ca',
    role: 'Atlantic Multimodal Hub, Port Drayage & East Coast Cross-Docking',
    coords: { x: 88, y: 72 }
  }
];

export const FAQS_DATA = [
  {
    question: 'How do you track cargo locations in real-time?',
    answer: 'Every asset in our fleet—including tractors, reefers, and dry van trailers—is equipped with solar-powered, high-precision GPS units. Customers receive a dedicated secure client login to monitor active routes, view speed metrics, receive exact geofenced ETA notifications, and extract temperature logs in real-time.'
  },
  {
    question: 'What certifications does Polaris hold for cross-border shipping?',
    answer: 'We are fully certified across all major security and customs clearance structures including C-TPAT (Customs-Trade Partnership Against Terrorism), PIP (Partners in Protection), FAST (Free and Secure Trade), and CSA (Customs Self Assessment). This enables our operations to use dedicated express clearance lanes and minimizes customs audits.'
  },
  {
    question: 'Can you handle hazardous materials (HAZMAT) or oversized industrial cargo?',
    answer: 'Yes, our specialized industrial logistics division manages Class 1-9 HAZMAT shipping, out-of-gauge heavy haul loads, flatbed operations, and complex industrial rigging. We secure all municipal and provincial transport permits, coordinate escort escorts, and offer highly comprehensive cargo indemnity coverage.'
  },
  {
    question: 'What sustainability initiatives are implemented in your logistics networks?',
    answer: 'We operate under a clear corporate Electrification & Carbon Optimization Roadmap. This includes rolling out all-electric Class 8 tractors for regional shunts, using high-density machine-learning route optimizers, aerodynamic skirtings on all dry vans, and operating LEED-certified energy-smart warehousing complexes.'
  },
  {
    question: 'How do I request an expedited spot quote for partial loads (LTL)?',
    answer: 'You can use our interactive "Request Quote" portal to specify pick-up/delivery parameters, weight, dimensions, and cargo classification. Our system immediately flags empty return capacities in our lanes to offer highly competitive, immediate rates. Dedicated corporate clients also gain direct API integration with our pricing engines.'
  }
];
