// ===== CATEGORIES DATA =====

export const examCategories = [
  { name: "UPSC CSE", icon: "🏛️", desc: "IAS, IPS", color: "#f59e0b" },
  { name: "State PSC", icon: "📜", desc: "UPPSC, BPSC, MPPSC", color: "#3b82f6" },
  { name: "SSC CGL", icon: "🏢", desc: "Inspector, AAO", color: "#10b981" },
  { name: "Railways", icon: "🚆", desc: "NTPC, Group D", color: "#ef4444" },
  { name: "Banking", icon: "💰", desc: "SBI PO, IBPS", color: "#8b5cf6" },
  { name: "Defense", icon: "🛡️", desc: "NDA, CDS, AFCAT", color: "#14b8a6" },
  { name: "Teaching", icon: "👨‍🏫", desc: "CTET, TGT, PGT", color: "#ec4899" },
  { name: "Police", icon: "👮", desc: "SI, Constable", color: "#64748b" }
];

export const gkCategories = [
  {
    id: "history",
    title: "History",
    titleEn: "इतिहास",
    icon: "🏛️",
    color: "#eab308",
    description: "Ancient, Medieval, and Modern Indian History",
    chapters: [
      { id: "hist-1", title: "Ancient India", description: "Indus Valley to Guptas", topics: ["Indus Valley", "Vedic Age", "Mauryas", "Guptas", "Buddhism & Jainism"] },
      { id: "hist-2", title: "Medieval India", description: "Delhi Sultanate to Mughals", topics: ["Delhi Sultanate", "Mughal Empire", "Vijayanagara", "Marathas"] },
      { id: "hist-3", title: "Modern India", description: "British Rule & Freedom Struggle", topics: ["British Conquest", "Revolt of 1857", "Indian National Congress", "Gandhian Era", "Partition & Independence"] }
    ]
  },
  {
    id: "polity",
    title: "Indian Polity",
    titleEn: "भारतीय राजव्यवस्था",
    icon: "⚖️",
    color: "#3b82f6",
    description: "Constitution, Governance, and Political System",
    chapters: [
      { id: "pol-1", title: "The Constitution", description: "Making and Salient Features", topics: ["Making of Constitution", "Preamble", "Schedules", "Sources"] },
      { id: "pol-2", title: "Fundamental Rights & Duties", description: "Core constitutional protections", topics: ["Fundamental Rights", "Directive Principles", "Fundamental Duties"] },
      { id: "pol-3", title: "Union Government", description: "Executive, Legislature & Judiciary", topics: ["President", "Parliament", "Supreme Court", "Prime Minister & Cabinet"] },
      { id: "pol-4", title: "State Government & Local Govt", description: "States and Panchayats", topics: ["Governor", "State Legislature", "Panchayati Raj", "Municipalities"] }
    ]
  },
  {
    id: "geography",
    title: "Geography",
    titleEn: "भूगोल",
    icon: "🌍",
    color: "#10b981",
    description: "Physical, Economic, and Social Geography of India and World",
    chapters: [
      { id: "geo-1", title: "Physical Geography of India", description: "Mountains, Rivers, Climate", topics: ["Himalayas", "Peninsular Plateau", "River Systems", "Monsoon"] },
      { id: "geo-2", title: "World Geography", description: "Continents, Oceans, Landforms", topics: ["Solar System", "Geomorphology", "Oceanography", "Climatology"] },
      { id: "geo-3", title: "Human & Economic Geography", description: "Agriculture, Minerals, Population", topics: ["Minerals of India", "Agriculture & Crops", "Demographics", "Transportation"] }
    ]
  },
  {
    id: "economy",
    title: "Indian Economy",
    titleEn: "अर्थव्यवस्था",
    icon: "📈",
    color: "#a855f7",
    description: "Economic Growth, Planning, and Current Trends",
    chapters: [
      { id: "eco-1", title: "Basics of Economy", description: "GDP, Inflation, Banking", topics: ["National Income", "Inflation", "RBI & Monetary Policy", "Banking System"] },
      { id: "eco-2", title: "Planning & Development", description: "Five Year Plans to NITI Aayog", topics: ["Five Year Plans", "Poverty & Unemployment", "NITI Aayog"] },
      { id: "eco-3", title: "Fiscal Framework", description: "Taxation and Budget", topics: ["Union Budget", "Taxation (GST)", "Fiscal Policy", "Finance Commission"] }
    ]
  },
  {
    id: "science",
    title: "General Science",
    titleEn: "सामान्य विज्ञान",
    icon: "🔬",
    color: "#ec4899",
    description: "Physics, Chemistry, Biology, and Space Technology",
    chapters: [
      { id: "sci-1", title: "Physics & Chemistry Basics", description: "Laws, Elements, Compounds", topics: ["Motion & Force", "Light & Sound", "Acids & Bases", "Metals & Non-metals"] },
      { id: "sci-2", title: "Biology & Human Body", description: "Life processes and diseases", topics: ["Cell Biology", "Human Systems", "Diseases", "Vitamins & Nutrition"] },
      { id: "sci-3", title: "Science & Technology", description: "Space, IT, Defense", topics: ["ISRO Missions", "Defense Missiles", "Biotechnology", "Nuclear Energy"] }
    ]
  }
];

export const gsCategories = [
  {
    id: "gs1",
    title: "GS Paper I",
    titleEn: "Indian Heritage, History & Geography",
    icon: "🏛️",
    color: "#f59e0b",
    description: "Indian Heritage and Culture, History and Geography of the World and Society.",
    chapters: [
      { id: "gs1-1", title: "Art & Culture", description: "Architecture, Literature from ancient to modern", topics: ["Architecture", "Literature", "Dance & Music"] },
      { id: "gs1-2", title: "Modern Indian History", description: "From about middle of 18th century", topics: ["Freedom Struggle", "Important Personalities", "Post-independence Consolidation"] },
      { id: "gs1-3", title: "World History", description: "18th century events", topics: ["Industrial Revolution", "World Wars", "Cold War"] },
      { id: "gs1-4", title: "Indian Society", description: "Features of society, diversity", topics: ["Women's Issues", "Poverty", "Globalization"] },
      { id: "gs1-5", title: "Physical Geography", description: "Salient features of world's physical geography", topics: ["Earthquakes", "Tsunami", "Volcanoes", "Cyclones"] }
    ]
  },
  {
    id: "gs2",
    title: "GS Paper II",
    titleEn: "Governance, Constitution, Polity",
    icon: "⚖️",
    color: "#3b82f6",
    description: "Governance, Constitution, Polity, Social Justice and International relations.",
    chapters: [
      { id: "gs2-1", title: "Constitution & Polity", description: "Indian Constitution structure", topics: ["Basic Structure", "Amendments", "Separation of Powers"] },
      { id: "gs2-2", title: "Functions of Parliament/States", description: "Structure, functioning, conduct of business", topics: ["Parliament", "State Legislatures", "Devolution of Powers"] },
      { id: "gs2-3", title: "Statutory & Executive Bodies", description: "Ministries and Departments", topics: ["ECI", "CAG", "Quasi-judicial bodies"] },
      { id: "gs2-4", title: "Social Justice", description: "Welfare schemes for vulnerable sections", topics: ["Health", "Education", "Human Resources"] },
      { id: "gs2-5", title: "International Relations", description: "India and its neighborhood", topics: ["Bilateral Agreements", "Global Groupings", "International Institutions"] }
    ]
  },
  {
    id: "gs3",
    title: "GS Paper III",
    titleEn: "Tech, Econ Dev, Bio, Environment",
    icon: "🌱",
    color: "#10b981",
    description: "Technology, Economic Development, Bio-diversity, Environment, Security and Disaster Management.",
    chapters: [
      { id: "gs3-1", title: "Economic Development", description: "Indian Economy and planning", topics: ["Planning", "Mobilization of Resources", "Growth & Development"] },
      { id: "gs3-2", title: "Agriculture", description: "Cropping patterns and irrigation", topics: ["Major Crops", "Irrigation", "E-technology for farmers", "Subsidies"] },
      { id: "gs3-3", title: "Science & Tech", description: "Developments and everyday applications", topics: ["Indigenization of Tech", "IT & Space", "Robotics & Nano-tech"] },
      { id: "gs3-4", title: "Environment & Ecology", description: "Conservation and pollution", topics: ["Conservation", "Environmental Pollution", "EIA"] },
      { id: "gs3-5", title: "Internal Security", description: "Linkages between development and extremism", topics: ["Border Management", "Cyber Security", "Money Laundering"] }
    ]
  },
  {
    id: "gs4",
    title: "GS Paper IV",
    titleEn: "Ethics, Integrity & Aptitude",
    icon: "🤝",
    color: "#8b5cf6",
    description: "Ethics, Integrity and Aptitude. Attitude towards civil service.",
    chapters: [
      { id: "gs4-1", title: "Ethics and Human Interface", description: "Essence, determinants and consequences of Ethics", topics: ["Human Values", "Role of Family", "Role of Society"] },
      { id: "gs4-2", title: "Attitude & Aptitude", description: "Content, structure, function", topics: ["Moral Attitude", "Political Attitude", "Foundational Values"] },
      { id: "gs4-3", title: "Emotional Intelligence", description: "Concepts, utilities and application", topics: ["Concept of EI", "Application in Admin"] },
      { id: "gs4-4", title: "Public/Civil Service Values", description: "Ethics in Public administration", topics: ["Status and problems", "Ethical Guidance", "Corporate Governance"] },
      { id: "gs4-5", title: "Probity in Governance", description: "Concept of public service", topics: ["RTI", "Codes of Ethics", "Corruption"] }
    ]
  }
];
