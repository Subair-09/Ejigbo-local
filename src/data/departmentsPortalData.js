// Complete CMS-ready configuration for all 9 Departments of Ejigbo LCDA
// Structured cleanly so an Admin Dashboard can manage departments, HODs, staff, units, services, responsibilities, and projects.

export const departmentsPortalData = [
  {
    id: 'administration',
    slug: 'administration',
    route: '/departments/administration',
    name: 'Administration',
    heroTitle: 'Administration',
    shortDesc: 'Overall management and coordination.',
    heroDesc: 'Supporting effective governance through efficient administration and public service delivery.',
    tagline: 'Executive stewardship & administrative excellence',
    iconName: 'Building2',
    heroImage: '/images/departments/administration-hero.jpg',
    image: '/images/departments/administration-hero.jpg',
    published: true,
    units: [
      'Human Resource Management Unit',
      'Registry & Official Records Unit',
      'General Administration & Logistics Unit',
      'Public Affairs & Protocol Unit'
    ],
    hod: {
      name: 'Ajagunna Olusegun Olumide',
      role: 'Director, Admin & HR / Council Manager',
      title: 'Head of Administration',
      image: '/images/leadership/leader-ajagunna.jpg',
      isVerified: true,
      bio: 'Leads civil service administration, executive policy implementation, human resource management, and inter-departmental coordination across Ejigbo LCDA.',
      email: 'admin@ejigbolcda.lagos.gov.ng',
      phone: '+234 703 123 4567 (Ext 101)'
    },
    aboutParagraphs: [
      'The Administration Department is responsible for the overall management of the Local Council, including human resources, office administration, and coordination of all departments to ensure effective service delivery to the people of Ejigbo.',
      'Working closely with the Office of the Executive Chairman and Council Secretariat, the department drives civil service discipline, correspondence management, and efficient administrative support across all wards.'
    ],
    mandate: 'To provide efficient and effective administrative support for the smooth running of Ejigbo LCDA.',
    responsibilities: [
      'Human Resource Management',
      'General Administration',
      'Records Management',
      'Policy Implementation',
      'Inter-Departmental Coordination'
    ],
    servicesSubtitle: 'We provide the following administrative services:',
    services: [
      {
        id: 'admin-hr',
        title: 'Human Resource Management',
        description: 'Staff recruitment, career progression, welfare, and capacity development.',
        iconName: 'Users'
      },
      {
        id: 'admin-personnel',
        title: 'Personnel Administration',
        description: 'Establishment records, civil service compliance, and staff scheduling.',
        iconName: 'ClipboardCheck'
      },
      {
        id: 'admin-records',
        title: 'Records Management',
        description: 'Official council correspondence, gazettes, and central archive registries.',
        iconName: 'Folder'
      },
      {
        id: 'admin-general',
        title: 'General Administration',
        description: 'Secretariat logistics, facility support, and citizen enquiry routing.',
        iconName: 'Settings'
      }
    ],
    teamIntro: 'A dedicated team committed to excellent public service.',
    staff: [
      {
        id: 'admin-staff-1',
        name: 'Kadiku Saheed Akanni',
        role: 'Deputy Dir, Admin & HR',
        unit: 'Human Resource Management',
        image: '/images/leadership/leader-kadiku.jpg',
        isPlaceholder: false
      },
      {
        id: 'admin-staff-2',
        name: 'Ajasa Olufunke Adeoti',
        role: 'Director of Administration',
        unit: 'Secretariat Administration',
        image: '/images/leadership/leader-ajasa.jpg',
        isPlaceholder: false
      },
      {
        id: 'admin-staff-3',
        name: 'Okeowo Isiaka Adeshina',
        role: 'Executive Secretary / Clerk of Council',
        unit: 'Council Gazette & Records',
        image: '/images/leadership/leader-okeowo.jpg',
        isPlaceholder: false
      },
      {
        id: 'admin-staff-4',
        name: 'Uchilon Oi Oniyviechi',
        role: 'Head of Public Relations & Media',
        unit: 'Public Affairs Unit',
        image: '/images/leadership/leader-uchilon.jpg',
        isPlaceholder: false
      }
    ],
    activitiesSubtitle: 'Some of our recent initiatives and administrative programmes (demonstration items).',
    activities: [
      {
        id: 'admin-act-1',
        title: 'Staff Training Programme',
        summary: 'Capacity building workshops empowering civil servants for modern governance.',
        details: 'Structured quarterly seminars for secretariat staff covering public sector ethics, digital workflows, citizen communication, and records governance.',
        image: '/images/departments/administration-act-1.jpg',
        status: 'Ongoing Initiative',
        isDemo: true
      },
      {
        id: 'admin-act-2',
        title: 'Public Service Development',
        summary: 'Enhancing efficiency through digital council registry and archival systems.',
        details: 'Streamlining document indexing, correspondence tracking, and inter-departmental circulars to reduce turnaround times for citizen requests.',
        image: '/images/departments/administration-act-2.jpg',
        status: 'Completed Phase 1',
        isDemo: true
      },
      {
        id: 'admin-act-3',
        title: 'Administrative Modernisation',
        summary: 'Upgrading secretariat workstations and digital tools for responsive service.',
        details: 'Modernising office hardware and departmental portals at the Nurudeen Obe Complex to improve workflow transparency and record security.',
        image: '/images/departments/administration-act-3.jpg',
        status: 'In Progress',
        isDemo: true
      }
    ],
    contactSection: {
      heading: 'Contact the Administration Department',
      description: 'For civil service enquiries, official correspondence, or administrative support.',
      buttonLabel: 'Send a Message',
      iconName: 'Handshake',
      email: 'admin@ejigbolcda.lagos.gov.ng',
      phone: '+234 703 123 4567 (Ext 101)',
      officeLocation: 'Nurudeen Obe Complex, Ejigbo LCDA Secretariat'
    }
  },
  {
    id: 'finance',
    slug: 'finance',
    route: '/departments/finance',
    name: 'Finance',
    heroTitle: 'Finance Department',
    shortDesc: 'Revenue and expenditure management.',
    heroDesc: 'Promoting financial accountability, transparency and responsible resource management.',
    tagline: 'Prudent fiscal governance & revenue mobilization',
    iconName: 'CircleDollarSign',
    heroImage: '/images/departments/finance-hero.jpg',
    image: '/images/departments/finance-hero.jpg',
    published: true,
    units: [
      'Treasury & Cash Management Unit',
      'Internally Generated Revenue (IGR) Unit',
      'Final Accounts & Reporting Unit',
      'Expenditure Control & Audit Liaison'
    ],
    hod: {
      name: 'Salami Temitayo Sheriff',
      role: 'Treasurer / Head of Finance Department',
      title: 'Head of Finance Department',
      image: '/images/leadership/leader-salami.jpg',
      isVerified: true,
      bio: 'Oversees custody and disbursement of council funds, automated revenue collection, statutory financial reporting, and treasury transparency in Ejigbo LCDA.',
      email: 'finance@ejigbolcda.lagos.gov.ng',
      phone: '+234 703 123 4567 (Ext 102)'
    },
    aboutParagraphs: [
      "The Finance Department is responsible for the management of the Council's financial resources, preparation of accounts, revenue collection and financial reporting in line with applicable laws and regulations.",
      'Our goal is to ensure prudent financial management, automated revenue transparency, and timely statutory compliance for the delivery of quality public services to the people of Ejigbo.'
    ],
    mandate: 'To ensure transparent financial governance, prudent expenditure control, and sustainable revenue mobilisation for Ejigbo LCDA.',
    responsibilities: [
      'Revenue management and collection',
      'Budget preparation and implementation',
      'Financial reporting and accountability',
      'Expenditure control and pre-payment verification',
      'Financial planning and advisory support'
    ],
    servicesSubtitle: 'We provide the following financial services:',
    services: [
      {
        id: 'fin-revenue',
        title: 'Revenue Management',
        description: 'Transparent collection of rates, business permits, and council levies.',
        iconName: 'Coins'
      },
      {
        id: 'fin-budget',
        title: 'Budget Administration',
        description: 'Tracking departmental allocations and capital expenditure releases.',
        iconName: 'Calculator'
      },
      {
        id: 'fin-reporting',
        title: 'Financial Reporting',
        description: 'Preparation of statutory accounts and monthly fiscal statements.',
        iconName: 'PieChart'
      },
      {
        id: 'fin-expenditure',
        title: 'Expenditure Management',
        description: 'Strict voucher verification, payroll integrity, and audit compliance.',
        iconName: 'ShieldCheck'
      }
    ],
    teamIntro: 'A dedicated team committed to sound financial management.',
    staff: [
      {
        id: 'fin-staff-1',
        name: 'Ogun A. Modupe Abi Onotayo',
        role: 'Financial Secretary',
        unit: 'Finance & Accounts',
        image: '/images/leadership/leader-ogun.jpg',
        isPlaceholder: false
      },
      {
        id: 'fin-staff-2',
        name: 'Bamido Sofayil Akeem Adeboke',
        role: 'Internal Auditor',
        unit: 'Internal Audit & Compliance',
        image: '/images/leadership/leader-bamido.jpg',
        isPlaceholder: false
      },
      {
        id: 'fin-staff-3',
        name: 'Senior Accountant (Placeholder)',
        role: 'Accounts & Payroll Officer',
        unit: 'Treasury Operations Unit',
        image: null,
        isPlaceholder: true
      },
      {
        id: 'fin-staff-4',
        name: 'Revenue Officer (Placeholder)',
        role: 'Revenue & Assessment Officer',
        unit: 'IGR Mobilisation Unit',
        image: null,
        isPlaceholder: true
      }
    ],
    activitiesSubtitle: 'Key fiscal initiatives and demonstrations of the Finance Department.',
    activities: [
      {
        id: 'fin-act-1',
        title: 'Revenue Improvement Initiative',
        summary: 'Modernising rate assessment and digital revenue collection across Ejigbo LCDA.',
        details: 'Deploying transparent billing and POS/e-receipting solutions for trade licences, signage, and market levies to curb leakages.',
        image: '/images/departments/finance-act-1.jpg',
        status: 'Ongoing Initiative',
        isDemo: true
      },
      {
        id: 'fin-act-2',
        title: 'Financial Accountability Programme',
        summary: 'Strengthening internal audit checks and quarterly fiscal disclosures.',
        details: 'Standardising expenditure approvals and periodic financial reconciliations in compliance with Lagos State local government fiscal guidelines.',
        image: '/images/departments/finance-act-2.jpg',
        status: 'Active Standard',
        isDemo: true
      },
      {
        id: 'fin-act-3',
        title: 'Budget Implementation',
        summary: 'Aligned capital disbursements supporting roads, schools, and health centres.',
        details: 'Prioritising timely releases for high-impact community infrastructure and ward development priorities.',
        image: '/images/departments/finance-act-3.jpg',
        status: 'Quarterly Review',
        isDemo: true
      }
    ],
    contactSection: {
      heading: 'Contact the Finance Department',
      description: 'For revenue enquiries, rate assessments, vendor payments, or fiscal support.',
      buttonLabel: 'Send a Message',
      iconName: 'Handshake',
      email: 'finance@ejigbolcda.lagos.gov.ng',
      phone: '+234 703 123 4567 (Ext 102)',
      officeLocation: 'Treasury Wing, Ejigbo LCDA Secretariat'
    }
  },
  {
    id: 'agriculture',
    slug: 'agriculture',
    route: '/departments/agriculture',
    name: 'Agriculture',
    heroTitle: 'Agriculture Department',
    shortDesc: 'Agricultural development and support.',
    heroDesc: 'Supporting agricultural development and creating opportunities for local farmers.',
    tagline: 'Food security & agribusiness empowerment',
    iconName: 'Sprout',
    heroImage: '/images/departments/agriculture-hero.jpg',
    image: '/images/departments/agriculture-hero.jpg',
    published: true,
    units: [
      'Agricultural Extension & Advisory Unit',
      'Fisheries & Livestock Support Unit',
      'Cooperatives & Agro-Inputs Unit',
      'Veterinary & Food Market Unit'
    ],
    hod: {
      name: 'Akinbola Babatunmi Adebola',
      role: 'Director of Agriculture',
      title: 'Head of Agriculture',
      image: '/images/leadership/leader-akinbola.jpg',
      isVerified: true,
      bio: 'Leads urban farming empowerment, subsidized input distribution, cooperative mentorship, and community food security initiatives in Ejigbo LCDA.',
      email: 'agric@ejigbolcda.lagos.gov.ng',
      phone: '+234 703 123 4567 (Ext 103)'
    },
    aboutParagraphs: [
      'The Agriculture Department is responsible for promoting modern agricultural practices, supporting local farmers and cooperatives, and enhancing food security in Ejigbo LCDA.',
      'We are committed to developing urban agriculture, fisheries, and poultry value chains for increased productivity and improved household livelihoods.'
    ],
    mandate: 'To drive agricultural development and support local farmers and cooperatives across Ejigbo LCDA.',
    responsibilities: [
      'Promote modern urban farming practices',
      'Support local farmers and agricultural cooperatives',
      'Strengthen community food security initiatives',
      'Implement agricultural training and empowerment programmes',
      'Monitor veterinary hygiene and agricultural output'
    ],
    servicesSubtitle: 'We provide the following agricultural services:',
    services: [
      {
        id: 'agri-support',
        title: 'Farmer Support',
        description: 'Targeted empowerment for urban growers, poultry, and fish farmers.',
        iconName: 'Sprout'
      },
      {
        id: 'agri-extension',
        title: 'Agricultural Extension',
        description: 'Field advisory visits, pest guidance, and cooperative registration.',
        iconName: 'Wheat'
      },
      {
        id: 'agri-training',
        title: 'Agricultural Training',
        description: 'Hands-on workshops on sustainable aquaculture, hydroponics, and yield boost.',
        iconName: 'Presentation'
      },
      {
        id: 'agri-food',
        title: 'Food Production Support',
        description: 'Subsidised seedlings, inputs distribution, and community food markets.',
        iconName: 'Tractor'
      }
    ],
    teamIntro: 'A dedicated team committed to agricultural development and food security.',
    staff: [
      {
        id: 'agri-staff-1',
        name: 'Deputy Director (Placeholder)',
        role: 'Deputy Director, Agriculture',
        unit: 'Agribusiness & Extension',
        image: null,
        isPlaceholder: true
      },
      {
        id: 'agri-staff-2',
        name: 'Extension Officer (Placeholder)',
        role: 'Agricultural Extension Officer',
        unit: 'Farmer Cooperatives Unit',
        image: null,
        isPlaceholder: true
      },
      {
        id: 'agri-staff-3',
        name: 'Agronomy Officer (Placeholder)',
        role: 'Inputs & Agronomy Officer',
        unit: 'Seedlings & Fertilizers Unit',
        image: null,
        isPlaceholder: true
      },
      {
        id: 'agri-staff-4',
        name: 'Field Supervisor (Placeholder)',
        role: 'Field Operations & Veterinary Officer',
        unit: 'Livestock & Market Hygiene',
        image: null,
        isPlaceholder: true
      }
    ],
    activitiesSubtitle: 'Recent departmental agricultural programmes and demonstration initiatives.',
    activities: [
      {
        id: 'agri-act-1',
        title: 'Agricultural Support Programme',
        summary: 'Supporting local farmers and agro-cooperatives with subsidised inputs.',
        details: 'Distribution of high-yield seedlings, organic fertilizers, fish fingerlings, and starter feeds to registered Ejigbo farmers.',
        image: '/images/departments/agriculture-act-1.jpg',
        status: 'Ongoing Programme',
        isDemo: true
      },
      {
        id: 'agri-act-2',
        title: 'Farmer Training',
        summary: 'Building practical capacity in modern aquaculture and urban crop cultivation.',
        details: 'Field workshops equipping youth and smallholder farmers with climate-smart techniques and post-harvest preservation skills.',
        image: '/images/departments/agriculture-act-2.jpg',
        status: 'Completed Cohort',
        isDemo: true
      },
      {
        id: 'agri-act-3',
        title: 'Community Farming Initiative',
        summary: 'Promoting community-driven food production and market supply chains.',
        details: 'Partnering with neighbourhood CDAs to establish model urban demonstration plots and periodic subsidised food fairs.',
        image: '/images/departments/agriculture-act-3.jpg',
        status: 'Active Initiative',
        isDemo: true
      }
    ],
    contactSection: {
      heading: 'Contact the Agriculture Department',
      description: 'For farmer support, cooperative registration, inputs, or partnership opportunities.',
      buttonLabel: 'Send a Message',
      iconName: 'Sprout',
      email: 'agric@ejigbolcda.lagos.gov.ng',
      phone: '+234 703 123 4567 (Ext 103)',
      officeLocation: 'Agriculture & Rural Dev. Office, Ejigbo Secretariat'
    }
  },
  {
    id: 'community-development',
    slug: 'community-development',
    route: '/departments/community-development',
    name: 'Community Development',
    heroTitle: 'Community Development Department',
    shortDesc: 'Community programmes and welfare.',
    heroDesc: 'Empowering communities through participation, inclusion and sustainable local development.',
    tagline: 'Grassroots mobilization & social empowerment',
    iconName: 'Users',
    heroImage: '/images/departments/community-development-hero.jpg',
    image: '/images/departments/community-development-hero.jpg',
    published: true,
    units: [
      'Community Development Associations (CDA) Liaison',
      'Youth & Women Vocational Empowerment Unit',
      'Social Welfare & Mediation Unit',
      'Traditional & Chieftaincy Affairs Unit'
    ],
    hod: {
      name: 'Falaye Omonkot Tunrayo',
      role: 'Director of Social Services & Community Dev.',
      title: 'Head of Community Development',
      image: '/images/leadership/leader-falaye.jpg',
      isVerified: true,
      bio: 'Coordinates Community Development Associations (CDAs), youth and women vocational skills schemes, elder welfare interventions, and traditional stakeholder partnerships.',
      email: 'community@ejigbolcda.lagos.gov.ng',
      phone: '+234 703 123 4567 (Ext 104)'
    },
    aboutParagraphs: [
      'The Community Development Department is responsible for promoting grassroots participation, supporting community associations and implementing inclusive development programmes in Ejigbo LCDA.',
      'By bridging local government leadership with Community Development Associations, youth groups, women cooperatives, and traditional institutions, we ensure every ward has a voice in governance.'
    ],
    mandate: 'To strengthen community participation and support sustainable grassroots development across Ejigbo LCDA.',
    responsibilities: [
      'Community mobilisation and stakeholder engagement',
      'Support for Community Development Associations (CDAs)',
      'Grassroots self-help development initiatives',
      'Youth and women vocational empowerment programmes',
      'Coordination of social welfare and community projects'
    ],
    servicesSubtitle: 'Working with residents to build stronger communities:',
    services: [
      {
        id: 'comm-engage',
        title: 'Community Engagement',
        description: 'Town hall dialogues, CDA meetings, and civic participation drives.',
        iconName: 'Users'
      },
      {
        id: 'comm-empower',
        title: 'Youth & Women Empowerment',
        description: 'Artisan skills acquisition, stipends, and micro-enterprise starter kits.',
        iconName: 'UsersRound'
      },
      {
        id: 'comm-assoc',
        title: 'Community Associations Support',
        description: 'Registration, grants facilitation, and CDC coordination across wards.',
        iconName: 'Handshake'
      },
      {
        id: 'comm-projects',
        title: 'Grassroots Project Coordination',
        description: 'Joint council-community self-help infrastructure and welfare support.',
        iconName: 'Building2'
      }
    ],
    teamIntro: 'A dedicated team supporting inclusive community development.',
    staff: [
      {
        id: 'comm-staff-1',
        name: 'Sonde Olufunke Morenikeji',
        role: 'Director of Women Affairs',
        unit: 'Women Empowerment & Welfare',
        image: '/images/leadership/leader-sonde.jpg',
        isPlaceholder: false
      },
      {
        id: 'comm-staff-2',
        name: 'Civa Shiranat Toluwde',
        role: 'Head of Civic Engagement',
        unit: 'CDAs & Traditional Liaison',
        image: '/images/leadership/leader-civa.jpg',
        isPlaceholder: false
      },
      {
        id: 'comm-staff-3',
        name: 'Osileja Ojiguara Kadirat',
        role: 'Head of Youth Development',
        unit: 'Youth & Sports Unit',
        image: '/images/leadership/leader-osileja.jpg',
        isPlaceholder: false
      },
      {
        id: 'comm-staff-4',
        name: 'Community Officer (Placeholder)',
        role: 'Community Development Officer',
        unit: 'Grassroots Programmes Unit',
        image: null,
        isPlaceholder: true
      }
    ],
    activitiesSubtitle: 'Community programmes and grassroots demonstration initiatives.',
    activities: [
      {
        id: 'comm-act-1',
        title: 'Community Engagement Forum',
        summary: 'Bridging the gap between the Council Executive and ward residents.',
        details: 'Quarterly consultative town hall forums bringing together CDC executives, traditional leaders, artisans, and market representatives.',
        image: '/images/departments/community-development-act-1.jpg',
        status: 'Quarterly Series',
        isDemo: true
      },
      {
        id: 'comm-act-2',
        title: 'Youth Skills Development',
        summary: 'Equipping Ejigbo youths and women with marketable vocational trades.',
        details: 'Training cohorts in ICT, tailoring, solar installation, cosmetology, and entrepreneurship with starter equipment support.',
        image: '/images/departments/community-development-act-2.jpg',
        status: 'Ongoing Cohort',
        isDemo: true
      },
      {
        id: 'comm-act-3',
        title: 'Community Improvement Initiative',
        summary: 'Coordinated neighbourhood clean-ups and CDA self-help maintenance.',
        details: 'Collaborative ward-level environmental improvements and community security lighting support across residential zones.',
        image: '/images/departments/community-development-act-3.jpg',
        status: 'Active Across Wards',
        isDemo: true
      }
    ],
    contactSection: {
      heading: 'Contact the Community Development Department',
      description: 'For CDA registration, community programmes, welfare support, or partnerships.',
      buttonLabel: 'Send a Message',
      iconName: 'Users',
      email: 'community@ejigbolcda.lagos.gov.ng',
      phone: '+234 703 123 4567 (Ext 104)',
      officeLocation: 'Community Dev. Wing, Ejigbo LCDA Secretariat'
    }
  },
  {
    id: 'planning-budgeting',
    slug: 'planning-budgeting',
    route: '/departments/planning-budgeting',
    name: 'Planning & Budgeting',
    heroTitle: 'Planning & Budgeting',
    shortDesc: 'Planning for a greater Ejigbo.',
    heroDesc: 'Driving sustainable development through effective planning, budgeting and resource allocation.',
    tagline: 'Strategic foresight & developmental economics',
    iconName: 'PieChart',
    heroImage: '/images/departments/planning-budgeting-hero.jpg',
    image: '/images/departments/planning-budgeting-hero.jpg',
    published: true,
    units: [
      'Development Planning & Policy Unit',
      'Annual Budget Preparation Unit',
      'Monitoring & Evaluation (M&E) Unit',
      'Research & Demographics Statistics Unit'
    ],
    hod: {
      name: 'Obajale Olatunji Emmanuel',
      role: 'Director of Planning & Budget',
      title: 'Head of Planning & Budgeting',
      image: '/images/leadership/leader-obajale.jpg',
      isVerified: true,
      bio: 'Directs strategic development plans, participatory annual budget drafting, socio-economic data compilation, and capital project monitoring across Ejigbo LCDA.',
      email: 'planning@ejigbolcda.lagos.gov.ng',
      phone: '+234 703 123 4567 (Ext 105)'
    },
    aboutParagraphs: [
      "The Planning & Budgeting Department is responsible for the preparation and implementation of development plans, preparation of annual budgets, and monitoring of capital projects in Ejigbo LCDA.",
      "We work to ensure that the Council's resources are planned transparently, grounded in accurate community data, and used effectively for the benefit of our people."
    ],
    mandate: 'To drive strategic planning, participatory budgeting, and efficient capital monitoring.',
    responsibilities: [
      'Prepare medium- and long-term development plans',
      'Develop and manage annual council budgets',
      'Monitor capital project implementation and milestones',
      'Ensure effective and equitable resource utilisation',
      'Provide planning and statistical advisory support to the Council'
    ],
    servicesSubtitle: 'We provide the following planning and budgeting services:',
    services: [
      {
        id: 'plan-dev',
        title: 'Development Planning',
        description: 'Multi-year strategic roadmaps aligned with ward priorities.',
        iconName: 'BarChart3'
      },
      {
        id: 'plan-budget',
        title: 'Budget Preparation',
        description: 'Citizens-inclusive annual appropriation bill drafting and review.',
        iconName: 'Calculator'
      },
      {
        id: 'plan-monitor',
        title: 'Project Monitoring',
        description: 'Field verification of capital project delivery and value-for-money.',
        iconName: 'ClipboardCheck'
      },
      {
        id: 'plan-eval',
        title: 'Performance Evaluation',
        description: 'Data-driven impact metrics across departments and council services.',
        iconName: 'TrendingUp'
      }
    ],
    teamIntro: 'A dedicated team committed to effective planning and budgeting.',
    staff: [
      {
        id: 'plan-staff-1',
        name: 'Dawodu Bolajiye Funmilayo',
        role: 'Head of Special Duties & Strategy',
        unit: 'Strategic Policy & Tracking',
        image: '/images/leadership/leader-dawodu.jpg',
        isPlaceholder: false
      },
      {
        id: 'plan-staff-2',
        name: 'Eniola Balogun Adebayo O. Olakunle',
        role: 'Head of Information Technology',
        unit: 'Data Systems & Digital Analytics',
        image: '/images/leadership/leader-balogun.jpg',
        isPlaceholder: false
      },
      {
        id: 'plan-staff-3',
        name: 'Budget Analyst (Placeholder)',
        role: 'Senior Budget Officer',
        unit: 'Annual Budget Unit',
        image: null,
        isPlaceholder: true
      },
      {
        id: 'plan-staff-4',
        name: 'Planning Officer (Placeholder)',
        role: 'Monitoring & Evaluation Officer',
        unit: 'M&E and Statistics Unit',
        image: null,
        isPlaceholder: true
      }
    ],
    activitiesSubtitle: 'Strategic planning and budgeting demonstration initiatives.',
    activities: [
      {
        id: 'plan-act-1',
        title: 'Community Development Planning',
        summary: 'Drafting a comprehensive strategic development framework for Ejigbo LCDA.',
        details: 'Synthesising ward needs assessments into phased infrastructure, health, education, and economic development plans.',
        image: '/images/departments/planning-budgeting-act-1.jpg',
        status: 'Active Framework',
        isDemo: true
      },
      {
        id: 'plan-act-2',
        title: 'Budget Consultation',
        summary: 'Transparent and people-focused participatory budget stakeholder sessions.',
        details: 'Inviting resident groups, youths, artisans, and CDAs to submit inputs prior to finalising annual capital estimates.',
        image: '/images/departments/planning-budgeting-act-2.jpg',
        status: 'Annual Cycle',
        isDemo: true
      },
      {
        id: 'plan-act-3',
        title: 'Project Monitoring Initiative',
        summary: 'Field tracking to ensure quality, budget compliance, and timely delivery.',
        details: 'Periodic on-site inspections of ongoing road, drainage, school, and healthcare projects across all wards.',
        image: '/images/departments/planning-budgeting-act-3.jpg',
        status: 'Ongoing Tracking',
        isDemo: true
      }
    ],
    contactSection: {
      heading: 'Contact the Planning & Budgeting Department',
      description: 'For budget consultation inputs, demographic data requests, or project M&E enquiries.',
      buttonLabel: 'Send a Message',
      iconName: 'PieChart',
      email: 'planning@ejigbolcda.lagos.gov.ng',
      phone: '+234 703 123 4567 (Ext 105)',
      officeLocation: 'Planning & Budget Suite, Ejigbo LCDA Secretariat'
    }
  },
  {
    id: 'primary-health-care',
    slug: 'primary-health-care',
    route: '/departments/primary-health-care',
    name: 'Primary Health Care',
    heroTitle: 'Primary Health Care Department',
    shortDesc: 'Quality healthcare for all.',
    heroDesc: 'Promoting accessible, quality and affordable healthcare for all residents of Ejigbo.',
    tagline: 'Preventative, maternal & universal healthcare',
    iconName: 'HeartPulse',
    heroImage: '/images/departments/primary-health-care-hero.jpg',
    image: '/images/departments/primary-health-care-hero.jpg',
    published: true,
    units: [
      'Clinical & General Outpatient Unit',
      'Maternal, Newborn & Child Health Unit',
      'Immunization & Disease Surveillance Unit',
      'Health Promotion & Community Outreach Unit'
    ],
    hod: {
      name: 'Dr. Netunde Ibrahim',
      role: 'Director of Health / Medical Officer of Health',
      title: 'Head of Primary Health Care',
      image: '/images/leadership/leader-netunde.jpg',
      isVerified: true,
      bio: 'Medical Officer of Health leading all Primary Health Centres (PHCs) across Ejigbo wards, routine immunization, maternal care, and disease prevention campaigns.',
      email: 'health@ejigbolcda.lagos.gov.ng',
      phone: '+234 703 123 4567 (Ext 106)'
    },
    aboutParagraphs: [
      'The Primary Health Care Department is responsible for the delivery of primary healthcare services to the people of Ejigbo LCDA, in line with Lagos State and Federal health policies.',
      'Our goal is to promote healthy living, prevent communicable and non-communicable diseases, and ensure accessible, affordable, and compassionate care across our Primary Health Centres.'
    ],
    mandate: 'To provide accessible, affordable and quality primary healthcare services to every resident of Ejigbo.',
    responsibilities: [
      'Delivery of primary healthcare services across PHCs',
      'Disease prevention and epidemiological control',
      'Maternal, antenatal and child healthcare programmes',
      'Public health education and community promotion',
      'Collaboration with state and global health partners'
    ],
    servicesSubtitle: 'We provide the following primary healthcare services:',
    services: [
      {
        id: 'phc-outpatient',
        title: 'General Outpatient Care',
        description: 'Daily medical consultations, diagnostics, and essential prescriptions.',
        iconName: 'Stethoscope'
      },
      {
        id: 'phc-maternal',
        title: 'Maternal & Child Health',
        description: 'Antenatal clinics, safe delivery care, nutrition, and family planning.',
        iconName: 'HeartHandshake'
      },
      {
        id: 'phc-immunization',
        title: 'Immunization Services',
        description: 'Routine childhood vaccines and mass immunization campaigns.',
        iconName: 'Syringe'
      },
      {
        id: 'phc-education',
        title: 'Health Education & Awareness',
        description: 'Preventive wellness campaigns, malaria control, and screenings.',
        iconName: 'BriefcaseMedical'
      },
      {
        id: 'phc-referral',
        title: 'Referral Services',
        description: 'Coordinated secondary and emergency hospital transfer support.',
        iconName: 'Ambulance'
      }
    ],
    teamIntro: 'A dedicated medical and nursing team committed to better health for our community.',
    staff: [
      {
        id: 'phc-staff-1',
        name: 'Medical Officer (Placeholder)',
        role: 'Senior Medical Officer',
        unit: 'General Outpatient Unit',
        image: null,
        isPlaceholder: true
      },
      {
        id: 'phc-staff-2',
        name: 'Nursing Officer (Placeholder)',
        role: 'Chief Nursing Officer (PHC)',
        unit: 'Maternal & Child Health Unit',
        image: null,
        isPlaceholder: true
      },
      {
        id: 'phc-staff-3',
        name: 'Health Educator (Placeholder)',
        role: 'Health Education & Surveillance Officer',
        unit: 'Immunization & Prevention Unit',
        image: null,
        isPlaceholder: true
      },
      {
        id: 'phc-staff-4',
        name: 'Community Health Officer (Placeholder)',
        role: 'Community Health Officer (CHO)',
        unit: 'Ward Outreach & Referral Unit',
        image: null,
        isPlaceholder: true
      }
    ],
    activitiesSubtitle: 'Recent public health initiatives and demonstration programmes.',
    activities: [
      {
        id: 'phc-act-1',
        title: 'Immunization Campaign',
        summary: 'Protecting infants and children against vaccine-preventable diseases.',
        details: 'House-to-house and PHC-based routine immunization drives covering polio, measles, pentavalent, and yellow fever vaccinations.',
        image: '/images/departments/primary-health-care-act-1.jpg',
        status: 'Ongoing Campaign',
        isDemo: true
      },
      {
        id: 'phc-act-2',
        title: 'Free Medical Outreach',
        summary: 'Bringing free screenings, consultations, and medication closer to residents.',
        details: 'Community health fairs offering blood pressure checks, blood glucose tests, eye care, and maternal health counselling across wards.',
        image: '/images/departments/primary-health-care-act-2.jpg',
        status: 'Periodic Outreach',
        isDemo: true
      },
      {
        id: 'phc-act-3',
        title: 'Primary Health Centre Improvement',
        summary: 'Upgrading clinical equipment, maternity wards, and waiting facilities.',
        details: 'Ongoing refurbishment of ward PHCs with cold-chain vaccine storage, solar power backup, and clean water infrastructure.',
        image: '/images/departments/primary-health-care-act-3.jpg',
        status: 'Facility Upgrade',
        isDemo: true
      }
    ],
    contactSection: {
      heading: 'Contact the Primary Health Care Department',
      description: 'For PHC locations, immunization schedules, medical outreaches, or health enquiries.',
      buttonLabel: 'Send a Message',
      iconName: 'HeartPulse',
      email: 'health@ejigbolcda.lagos.gov.ng',
      phone: '+234 703 123 4567 (Ext 106)',
      officeLocation: 'Primary Health Care Wing, Ejigbo LCDA Secretariat'
    }
  },
  {
    id: 'town-planning',
    slug: 'town-planning',
    route: '/departments/town-planning',
    name: 'Town Planning',
    heroTitle: 'Town Planning Department',
    shortDesc: 'Orderly and sustainable development.',
    heroDesc: 'Promoting organised, sustainable and well-planned community development.',
    tagline: 'Master-planned urban regeneration & spatial order',
    iconName: 'DraftingCompass',
    heroImage: '/images/departments/town-planning-hero.jpg',
    image: '/images/departments/town-planning-hero.jpg',
    published: true,
    units: [
      'Physical & Spatial Planning Unit',
      'Development Control & Setbacks Unit',
      'Building Plan Assessment Unit',
      'Land Use & Street Naming Registry'
    ],
    hod: {
      name: 'Abiodun Samuel Bayo',
      role: 'Director of Lands & Town Planning',
      title: 'Head of Town Planning',
      image: '/images/leadership/leader-abiodun.jpg',
      isVerified: true,
      bio: 'Directs physical planning, urban land use, building setback regulations, and orderly community layout development across Ejigbo LCDA.',
      email: 'townplanning@ejigbolcda.lagos.gov.ng',
      phone: '+234 703 123 4567 (Ext 107)'
    },
    aboutParagraphs: [
      'The Town Planning Department is responsible for the orderly development and physical planning of Ejigbo LCDA, ensuring planned, sustainable and well-organised growth of our community.',
      'Our goal is to maintain safe road setbacks, protect drainage corridors from encroachment, and guide property development in alignment with approved Lagos State urban master plans.'
    ],
    mandate: 'To plan, regulate and manage orderly physical development within Ejigbo LCDA.',
    responsibilities: [
      'Physical planning and development control',
      'Building approvals and plan assessment',
      'Land use management and street numbering',
      'Urban renewal and neighbourhood beautification',
      'Enforcement of town planning setbacks and regulations'
    ],
    servicesSubtitle: 'We provide the following town planning services:',
    services: [
      {
        id: 'town-physical',
        title: 'Physical Planning',
        description: 'Community layout guidance and sustainable urban growth mapping.',
        iconName: 'Compass'
      },
      {
        id: 'town-control',
        title: 'Development Control',
        description: 'Site inspections protecting drainage right-of-ways and road setbacks.',
        iconName: 'ShieldAlert'
      },
      {
        id: 'town-assessment',
        title: 'Building Plan Assessment',
        description: 'Preliminary architectural plan review and regulatory advisory.',
        iconName: 'DraftingCompass'
      },
      {
        id: 'town-landuse',
        title: 'Land Use Planning',
        description: 'Zoning compatibility, commercial hubs, and street addressing.',
        iconName: 'MapPin'
      }
    ],
    teamIntro: 'A dedicated team committed to effective urban and physical planning.',
    staff: [
      {
        id: 'town-staff-1',
        name: 'Deputy Director (Placeholder)',
        role: 'Deputy Director, Town Planning',
        unit: 'Spatial & Urban Planning',
        image: null,
        isPlaceholder: true
      },
      {
        id: 'town-staff-2',
        name: 'Senior Town Planner (Placeholder)',
        role: 'Senior Town Planner',
        unit: 'Layout & Renewal Unit',
        image: null,
        isPlaceholder: true
      },
      {
        id: 'town-staff-3',
        name: 'Planning Officer (Placeholder)',
        role: 'Development Control Officer',
        unit: 'Inspection & Compliance Unit',
        image: null,
        isPlaceholder: true
      },
      {
        id: 'town-staff-4',
        name: 'Planning Assistant (Placeholder)',
        role: 'Cadastral & Registry Officer',
        unit: 'Land Records & Addressing Unit',
        image: null,
        isPlaceholder: true
      }
    ],
    activitiesSubtitle: 'Recent physical planning initiatives and demonstration programmes.',
    activities: [
      {
        id: 'town-act-1',
        title: 'Urban Planning Initiative',
        summary: 'Enforcing structural safety standards and road corridor setbacks across wards.',
        details: 'Collaborative inspection exercises verifying approved building plans and safeguarding public utilities and pedestrian walkways.',
        image: '/images/departments/town-planning-act-1.jpg',
        status: 'Ongoing Exercise',
        isDemo: true
      },
      {
        id: 'town-act-2',
        title: 'Development Monitoring',
        summary: 'Digital spatial mapping and growth tracking for high-density corridors.',
        details: 'Updating street numbering and neighbourhood land-use maps to support emergency access and infrastructure planning.',
        image: '/images/departments/town-planning-act-2.jpg',
        status: 'Mapping Phase',
        isDemo: true
      },
      {
        id: 'town-act-3',
        title: 'Community Layout Improvement',
        summary: 'Supporting orderly estate layouts and vibrant commercial hubs.',
        details: 'Working with property owners and CDAs on setback compliance, green open spaces, and safer neighbourhood junctions.',
        image: '/images/departments/town-planning-act-3.jpg',
        status: 'Active Initiative',
        isDemo: true
      }
    ],
    contactSection: {
      heading: 'Contact the Town Planning Department',
      description: 'For building plan enquiries, setback guidance, street numbering, or planning support.',
      buttonLabel: 'Send a Message',
      iconName: 'MapPin',
      email: 'townplanning@ejigbolcda.lagos.gov.ng',
      phone: '+234 703 123 4567 (Ext 107)',
      officeLocation: 'Lands & Town Planning Office, Ejigbo Secretariat'
    }
  },
  {
    id: 'environment-sanitation',
    slug: 'environment-sanitation',
    route: '/departments/environment-sanitation',
    name: 'Environment & Sanitation',
    heroTitle: 'Environment & Sanitation Department',
    shortDesc: 'A clean and healthy Ejigbo.',
    heroDesc: 'Building a cleaner and greener Ejigbo for a healthier and more sustainable community.',
    tagline: 'Ecological hygiene, waste control & greening',
    iconName: 'Leaf',
    heroImage: '/images/departments/environment-sanitation-hero.jpg',
    image: '/images/departments/environment-sanitation-hero.jpg',
    published: true,
    units: [
      'Solid Waste & PSP Monitoring Unit',
      'Drainage Desilting & Flood Hygiene Unit',
      'Vector Control & Market Sanitation Unit',
      'Parks, Tree Planting & Greening Unit'
    ],
    hod: {
      name: 'Fanunwa Oluseye Anthony',
      role: 'Director of Environment',
      title: 'Head of Environment & Sanitation',
      image: '/images/leadership/leader-fanunwa.jpg',
      isVerified: true,
      bio: 'Leads environmental health services, PSP refuse monitoring, market sanitation inspections, drainage desilting drives, and urban tree planting across Ejigbo LCDA.',
      email: 'environment@ejigbolcda.lagos.gov.ng',
      phone: '+234 703 123 4567 (Ext 108)'
    },
    aboutParagraphs: [
      'The Environment & Sanitation Department is responsible for maintaining a clean, safe and healthy environment in Ejigbo LCDA through effective waste management, pollution control and environmental protection initiatives.',
      'Our goal is to promote hygienic markets, clear storm drains, and foster a greener Ejigbo for present and future generations.'
    ],
    mandate: 'To ensure a clean, healthy, flood-resilient and green environment in Ejigbo LCDA.',
    responsibilities: [
      'Solid waste collection monitoring and PSP oversight',
      'Monthly environmental sanitation programmes',
      'Pollution control and sanitary compliance',
      'Tree planting and median greening initiatives',
      'Public environmental health awareness campaigns'
    ],
    servicesSubtitle: 'We provide the following environment and sanitation services:',
    services: [
      {
        id: 'env-waste',
        title: 'Waste Management',
        description: 'Coordinating PSP refuse evacuation and clearing illegal dumpsites.',
        iconName: 'Trash2'
      },
      {
        id: 'env-drainage',
        title: 'Drainage Maintenance',
        description: 'Regular desilting of secondary drains to prevent seasonal flooding.',
        iconName: 'Droplets'
      },
      {
        id: 'env-protection',
        title: 'Environmental Protection',
        description: 'Market hygiene inspections, fumigation, and noise/air compliance.',
        iconName: 'Recycle'
      },
      {
        id: 'env-greening',
        title: 'Tree Planting & Greening',
        description: 'Road median beautification and urban shade canopy expansion.',
        iconName: 'Trees'
      },
      {
        id: 'env-awareness',
        title: 'Sanitation Awareness',
        description: 'Community hygiene education and weekly market sanitation drives.',
        iconName: 'ShieldCheck'
      }
    ],
    teamIntro: 'A dedicated team committed to a cleaner, greener, and healthier Ejigbo.',
    staff: [
      {
        id: 'env-staff-1',
        name: 'Deputy Director (Placeholder)',
        role: 'Deputy Director, Environment',
        unit: 'Environmental Health Policy',
        image: null,
        isPlaceholder: true
      },
      {
        id: 'env-staff-2',
        name: 'Environmental Officer (Placeholder)',
        role: 'Senior Environmental Health Officer',
        unit: 'Market & Public Hygiene Unit',
        image: null,
        isPlaceholder: true
      },
      {
        id: 'env-staff-3',
        name: 'Sanitation Officer (Placeholder)',
        role: 'Waste & Drainage Monitoring Officer',
        unit: 'PSP & Desilting Operations',
        image: null,
        isPlaceholder: true
      },
      {
        id: 'env-staff-4',
        name: 'Greening Coordinator (Placeholder)',
        role: 'Parks & Tree Planting Coordinator',
        unit: 'Urban Beautification Unit',
        image: null,
        isPlaceholder: true
      }
    ],
    activitiesSubtitle: 'Recent environmental campaigns and demonstration initiatives.',
    activities: [
      {
        id: 'env-act-1',
        title: 'Clean Ejigbo Campaign',
        summary: 'Coordinated street sweeping, refuse clearing, and market sanitation drives.',
        details: 'Mobilising council sanitation teams across major roads, bus stops, and commercial markets every Thursday and monthly.',
        image: '/images/departments/environment-sanitation-act-1.jpg',
        status: 'Continuous Campaign',
        isDemo: true
      },
      {
        id: 'env-act-2',
        title: 'Drainage Improvement',
        summary: 'Pre-rainy-season clearing of storm channels to keep neighbourhoods flood-free.',
        details: 'Manual and mechanised desilting of blocked culverts and secondary canals in flood-prone wards across Ejigbo.',
        image: '/images/departments/environment-sanitation-act-2.jpg',
        status: 'Ongoing Maintenance',
        isDemo: true
      },
      {
        id: 'env-act-3',
        title: 'Tree Planting Initiative',
        summary: 'Greening school compounds, medians, and community spaces for cleaner air.',
        details: 'Planting shade and ornamental trees alongside schools and CDAs to improve urban microclimate and streetscapes.',
        image: '/images/departments/environment-sanitation-act-3.jpg',
        status: 'Greening Drive',
        isDemo: true
      }
    ],
    contactSection: {
      heading: 'Contact the Environment & Sanitation Department',
      description: 'For waste collection reports, blocked drains, fumigation, or environmental support.',
      buttonLabel: 'Send a Message',
      iconName: 'Leaf',
      email: 'environment@ejigbolcda.lagos.gov.ng',
      phone: '+234 703 123 4567 (Ext 108)',
      officeLocation: 'Environmental Health Office, Ejigbo LCDA Secretariat'
    }
  },
  {
    id: 'works',
    slug: 'works',
    route: '/departments/works',
    name: 'Works Department',
    heroTitle: 'Works Department',
    shortDesc: 'Infrastructure and public works.',
    heroDesc: 'Developing and maintaining infrastructure for a safer, stronger and more accessible Ejigbo.',
    tagline: 'Robust civil engineering & municipal infrastructure',
    iconName: 'HardHat',
    heroImage: '/images/departments/works-hero.jpg',
    image: '/images/departments/works-hero.jpg',
    published: true,
    units: [
      'Highways, Roads & Bridges Division',
      'Drainage Engineering & Culverts Unit',
      'Public Buildings & Facility Maintenance Unit',
      'Street Lighting & Electrical Engineering Unit'
    ],
    hod: {
      name: 'Eniola Sesiolu Abiodun Bohun',
      role: 'Director of Works & Infrastructure',
      title: 'Head of Works Department',
      image: '/images/leadership/leader-eniola.jpg',
      isVerified: true,
      bio: 'Council Engineer directing road construction, asphalt resurfacing, reinforced drainage channels, public building renovations, and solar street lighting across Ejigbo LCDA.',
      email: 'works@ejigbolcda.lagos.gov.ng',
      phone: '+234 703 123 4567 (Ext 109)'
    },
    aboutParagraphs: [
      'The Works Department is responsible for the construction, maintenance and rehabilitation of roads, drainage systems, public buildings and municipal infrastructure within Ejigbo LCDA.',
      'Our goal is to deliver durable, accessible, and safe physical infrastructure that strengthens neighbourhood connectivity and improves everyday life for our residents.'
    ],
    mandate: 'To plan, engineer, execute and maintain durable public infrastructure in Ejigbo LCDA.',
    responsibilities: [
      'Construction and maintenance of council roads and bridges',
      'Drainage construction and flood mitigation engineering',
      'Public building rehabilitation and maintenance',
      'Execution of municipal infrastructure capital projects',
      'Council facility management and solar street lighting'
    ],
    servicesSubtitle: 'We provide the following works and engineering services:',
    services: [
      {
        id: 'works-roads',
        title: 'Road Maintenance',
        description: 'Pothole patching, grading, interlocking paving, and asphalt resurfacing.',
        iconName: 'Construction'
      },
      {
        id: 'works-drainage',
        title: 'Drainage Construction',
        description: 'Reinforced concrete side drains, culverts, and stormwater channels.',
        iconName: 'Waves'
      },
      {
        id: 'works-infra',
        title: 'Public Infrastructure',
        description: 'Solar street lighting, pedestrian bridges, and civic utilities.',
        iconName: 'Landmark'
      },
      {
        id: 'works-buildings',
        title: 'Building Maintenance',
        description: 'Renovation of public schools, PHCs, custom halls, and secretariats.',
        iconName: 'Wrench'
      }
    ],
    teamIntro: 'A dedicated engineering team committed to delivering quality public works.',
    staff: [
      {
        id: 'works-staff-1',
        name: 'Deputy Director (Placeholder)',
        role: 'Deputy Director, Works',
        unit: 'Civil Engineering Division',
        image: null,
        isPlaceholder: true
      },
      {
        id: 'works-staff-2',
        name: 'Civil Engineer (Placeholder)',
        role: 'Senior Civil Engineer',
        unit: 'Roads & Drainage Unit',
        image: null,
        isPlaceholder: true
      },
      {
        id: 'works-staff-3',
        name: 'Electrical Officer (Placeholder)',
        role: 'Electrical & Street Lighting Officer',
        unit: 'Street Lighting & Power Unit',
        image: null,
        isPlaceholder: true
      },
      {
        id: 'works-staff-4',
        name: 'Project Supervisor (Placeholder)',
        role: 'Facility Maintenance Supervisor',
        unit: 'Public Buildings Maintenance Unit',
        image: null,
        isPlaceholder: true
      }
    ],
    activitiesSubtitle: 'Recent civil engineering works and demonstration infrastructure items.',
    activities: [
      {
        id: 'works-act-1',
        title: 'Road Rehabilitation',
        summary: 'Upgrading priority inner roads with asphalt wearing courses and kerbs.',
        details: 'Reconstructing high-traffic link streets and installing pedestrian walkways to ease commuting across Ejigbo wards.',
        image: '/images/departments/works-act-1.jpg',
        status: 'Ongoing Works',
        isDemo: true
      },
      {
        id: 'works-act-2',
        title: 'Drainage Construction',
        summary: 'Constructing concrete storm channels to safeguard neighbourhoods from flooding.',
        details: 'Engineering reinforced box culverts and deep perimeter drains tied into primary Lagos State outfall canals.',
        image: '/images/departments/works-act-2.jpg',
        status: 'In Progress',
        isDemo: true
      },
      {
        id: 'works-act-3',
        title: 'Public Building Renovation',
        summary: 'Upgrading community halls, school blocks, and secretariat amenities.',
        details: 'Structural rehabilitation, roofing replacement, and solar power retrofits across public council facilities.',
        image: '/images/departments/works-act-3.jpg',
        status: 'Completed Phase',
        isDemo: true
      }
    ],
    contactSection: {
      heading: 'Contact the Works Department',
      description: 'For road repairs, drainage construction reports, street lights, or engineering enquiries.',
      buttonLabel: 'Send a Message',
      iconName: 'HardHat',
      email: 'works@ejigbolcda.lagos.gov.ng',
      phone: '+234 703 123 4567 (Ext 109)',
      officeLocation: 'Works & Engineering Yard, Ejigbo LCDA Secretariat'
    }
  }
];

export const getDepartmentBySlug = (slug) =>
  departmentsPortalData.find(
    (d) => d.slug === slug || d.id === slug || (slug === 'works-department' && d.slug === 'works')
  );
