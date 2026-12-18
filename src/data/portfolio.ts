export type SkillCategory = 'all' | 'databases' | 'networking' | 'programming';

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location: string;
  status: string;
  highlights: string[];
}

export interface SkillItem {
  id: string;
  name: string;
  category: Exclude<SkillCategory, 'all'>;
  categoryLabel: string;
  evidence: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  categoryLabel: string;
  year: string;
  summary: string;
  architecture: string;
  stack: string[];
  outcomes: string[];
  repoUrl: string;
  diagramType: 'gym-db' | 'noon-ecom' | 'dna-lcs';
}

export type CertCategory = 'all' | 'cybersecurity' | 'networking-linux' | 'databases-se';

export interface CertificationItem {
  id: string;
  title: string;
  provider: string;
  track: string;
  category: Exclude<CertCategory, 'all'>;
  credentialType: string;
  date?: string;
  skillsApplied: string[];
  summary: string;
  pdfUrl?: string;
  verifyUrl?: string;
}

export interface FocusPillar {
  id: string;
  index: string;
  label: string;
  shortLabel: string;
  shortDesc: string;
  tools: string[];
  evidence: string;
  targetSection: 'education' | 'skills' | 'projects' | 'certifications';
}

export const PROFILE = {
  fullName: 'Ravaha-tul-Hasan',
  role: 'BS Computer Science Student',
  university: 'Muhammad Ali Jinnah University',
  expectedGrad: 'Expected 2028',
  location: 'Karachi, Pakistan',
  linkedinUrl: 'https://www.linkedin.com/in/ravaha-tul-hasan-66a3b5424',
  linkedinHandle: 'linkedin.com/in/ravaha-tul-hasan-66a3b5424',
  githubUrl: 'https://github.com/ravahatulhasan-afk',
  githubHandle: 'github.com/ravahatulhasan-afk',
  cvUrl: './assets/aistudio/RAVAHA-TUL-HASAN_CV__1__6a1b570e.pdf',
  languages: ['English', 'Urdu'],
  skillHeadline: 'Database Systems, Networking, Cybersecurity & Software Engineering',
  summary:
    'I am a Computer Science undergraduate at Muhammad Ali Jinnah University focused on building structured database applications, dependable software in C++ and .NET, and resilient, well-secured networks. From designing normalized schemas in Microsoft SQL Server and implementing dynamic programming algorithms to applying cybersecurity risk frameworks, I enjoy turning technical fundamentals into clean, practical systems and am seeking an internship to contribute to real engineering teams.',
  availability: 'Open to Software, Database, Networking & Cybersecurity Internships',
};

export const HERO_METRICS: {
  value: string;
  label: string;
  detail: string;
  targetSection: 'education' | 'skills' | 'projects' | 'certifications';
}[] = [
  {
    value: '2024–2028',
    label: 'BS Computer Science',
    detail: 'Muhammad Ali Jinnah University',
    targetSection: 'education',
  },
  {
    value: '17',
    label: 'Verified Technical Skills',
    detail: 'SQL Server, C++, .NET, Linux, Networking & Security',
    targetSection: 'skills',
  },
  {
    value: '5',
    label: 'Core Focus Domains',
    detail: 'Databases, Networking, Cybersecurity, Systems & IoT',
    targetSection: 'projects',
  },
  {
    value: '7',
    label: 'Verified Certifications',
    detail: 'Cisco, Google, IBM, Coursera & Saylor.org',
    targetSection: 'certifications',
  },
];

export const FOCUS_PILLARS: FocusPillar[] = [
  {
    id: 'databases',
    index: '01',
    label: 'Database Systems & SQL',
    shortLabel: 'DBMS & SQL',
    shortDesc:
      'Relational schema design, normalization, indexing, and Microsoft SQL Server query optimization.',
    tools: ['Microsoft SQL Server', 'SQL', 'Database Design', 'Query Optimization'],
    evidence: 'Saylor.org Modern Database Systems (CS403) & Gym Management System',
    targetSection: 'projects',
  },
  {
    id: 'networking',
    index: '02',
    label: 'Networking & Infrastructure',
    shortLabel: 'Networking',
    shortDesc:
      'Industrial and enterprise network topologies, TCP/IP addressing, switching, routing, and diagnostics.',
    tools: ['Network Design', 'TCP/IP', 'Industrial Networking', 'Diagnostics'],
    evidence: 'Cisco Networking Academy (Networking & Industrial Networking Essentials)',
    targetSection: 'certifications',
  },
  {
    id: 'cybersecurity',
    index: '03',
    label: 'Cybersecurity & Risk',
    shortLabel: 'Cybersecurity',
    shortDesc:
      'Security risk identification, CIA triad defense-in-depth models, frameworks, and operational controls.',
    tools: ['Risk Management', 'Security Frameworks', 'Network Security', 'Threat Controls'],
    evidence: 'Google Play It Safe & Coursera Cybersecurity Fundamentals',
    targetSection: 'certifications',
  },
  {
    id: 'systems',
    index: '04',
    label: 'Software & C++ / .NET',
    shortLabel: 'C++ & .NET',
    shortDesc:
      'Object-oriented architecture, structured SDLC practices, and Windows desktop applications.',
    tools: ['C++', 'Visual Studio', 'WinForms', '.NET Framework'],
    evidence: 'Gym Management System & IBM Software Engineering',
    targetSection: 'projects',
  },
  {
    id: 'algorithms',
    index: '05',
    label: 'Algorithms & DSA',
    shortLabel: 'DSA & LCS',
    shortDesc:
      'Dynamic programming, sequence alignment, backtracking reconstruction, and time/space complexity analysis.',
    tools: ['Dynamic Programming', 'LCS Algorithm', 'JavaScript', 'Complexity O(m×n)'],
    evidence: 'DNA Sequence Analysis by LCS & BSCS Core Curriculum',
    targetSection: 'projects',
  },
  {
    id: 'web-iot',
    index: '06',
    label: 'Web, Linux & IoT',
    shortLabel: 'Web · Linux',
    shortDesc:
      'Responsive front-end engineering, Linux CLI and permissions, and connected Internet of Things systems.',
    tools: ['HTML5 & CSS3', 'Bootstrap 5', 'Linux Essentials', 'IoT Systems'],
    evidence: 'Noon.com E-Commerce Storefront & Cisco NDG Linux Essentials',
    targetSection: 'skills',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'maju',
    institution: 'Muhammad Ali Jinnah University',
    degree: 'Bachelor of Science in Computer Science (BSCS)',
    period: '2024 – Present',
    location: 'Karachi, Pakistan',
    status: 'Expected Graduation 2028',
    highlights: [
      'Core coursework in Data Structures & Algorithms, Object-Oriented Programming, Database Fundamentals, and Operating Systems Lab.',
      'Hands-on desktop and database development using Microsoft SQL Server, Visual Studio, .NET WinForms, and C++.',
      'Exploring intersections of computer systems, network security, and the Internet of Things (IoT).',
    ],
  },
  {
    id: 'aps',
    institution: 'Army Public School',
    degree: 'Higher Secondary School Certificate (Intermediate)',
    period: '2023 – 2024',
    location: 'Karachi, Pakistan',
    status: 'Completed',
    highlights: [
      'Built analytical foundations in mathematics, computing logic, and scientific problem-solving.',
    ],
  },
  {
    id: 'aba',
    institution: 'Aisha Bawany Academy',
    degree: 'Secondary School Certificate (Matriculation)',
    period: '2022 – 2023',
    location: 'Karachi, Pakistan',
    status: 'Completed',
    highlights: [
      'Developed disciplined academic foundations in STEM subjects leading into undergraduate computer science.',
    ],
  },
];

export const SKILLS: SkillItem[] = [
  {
    id: 'sql-server',
    name: 'Microsoft SQL Server',
    category: 'databases',
    categoryLabel: 'Databases',
    evidence: 'Gym Management System',
  },
  {
    id: 'dbms',
    name: 'Database Management Systems',
    category: 'databases',
    categoryLabel: 'Databases',
    evidence: 'Saylor.org CS403',
  },
  {
    id: 'db-design',
    name: 'Database Design',
    category: 'databases',
    categoryLabel: 'Databases',
    evidence: 'Saylor.org CS403',
  },
  {
    id: 'query-opt',
    name: 'Query Optimization',
    category: 'databases',
    categoryLabel: 'Databases',
    evidence: 'Saylor.org CS403',
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'databases',
    categoryLabel: 'Databases',
    evidence: 'Coursework & SQL Server Projects',
  },
  {
    id: 'networking',
    name: 'Networking',
    category: 'networking',
    categoryLabel: 'Networking & Security',
    evidence: 'Cisco Networking Academy',
  },
  {
    id: 'net-security',
    name: 'Network Security',
    category: 'networking',
    categoryLabel: 'Networking & Security',
    evidence: 'Cisco Networking Academy',
  },
  {
    id: 'net-design',
    name: 'Network Design',
    category: 'networking',
    categoryLabel: 'Networking & Security',
    evidence: 'Cisco Networking Academy',
  },
  {
    id: 'cybersecurity',
    name: 'Cybersecurity & Risk Management',
    category: 'networking',
    categoryLabel: 'Networking & Security',
    evidence: 'Google & Coursera',
  },
  {
    id: 'linux',
    name: 'Linux Essentials',
    category: 'programming',
    categoryLabel: 'Programming & Tools',
    evidence: 'Cisco Networking Academy · NDG',
  },
  {
    id: 'cpp',
    name: 'C++ & Visual Studio C++',
    category: 'programming',
    categoryLabel: 'Programming & Tools',
    evidence: 'Systems & Algorithmic Coursework',
  },
  {
    id: 'oop',
    name: 'Object-Oriented Programming',
    category: 'programming',
    categoryLabel: 'Programming & Tools',
    evidence: 'BSCS Core Curriculum',
  },
  {
    id: 'dsa',
    name: 'Data Structures & Algorithms',
    category: 'programming',
    categoryLabel: 'Programming & Tools',
    evidence: 'BSCS Core Curriculum',
  },
  {
    id: 'dotnet-winforms',
    name: '.NET Framework & WinForms',
    category: 'programming',
    categoryLabel: 'Programming & Tools',
    evidence: 'Gym Management System',
  },
  {
    id: 'html-css-js',
    name: 'HTML, CSS & JavaScript',
    category: 'programming',
    categoryLabel: 'Programming & Tools',
    evidence: 'Web Engineering & Portfolio',
  },
  {
    id: 'tools',
    name: 'Visual Studio & VS Code',
    category: 'programming',
    categoryLabel: 'Programming & Tools',
    evidence: 'Primary Development IDEs',
  },
  {
    id: 'se-basics',
    name: 'Software Engineering',
    category: 'programming',
    categoryLabel: 'Programming & Tools',
    evidence: 'IBM · Coursera',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'gym-management-system',
    title: 'Gym Management System',
    subtitle: 'Windows desktop management suite backed by Microsoft SQL Server',
    categoryLabel: 'Desktop Application · Relational Database',
    year: '2025',
    summary:
      'Designed and built an end-to-end desktop management system using Visual Studio, .NET Framework, WinForms, and Microsoft SQL Server to centralize gym memberships, subscription plans, trainer assignments, and billing records.',
    architecture:
      'Engineered around a normalized relational database schema in Microsoft SQL Server communicating with a modular WinForms presentation layer. Implements strict form validation, parameterized SQL queries, and clean operational screens for reliable daily front-desk workflows.',
    stack: ['.NET Framework', 'WinForms', 'Microsoft SQL Server', 'Visual Studio', 'Relational Databases'],
    outcomes: [
      'Normalized relational tables covering members, plans, trainers, attendance, and payment logs.',
      'Event-driven WinForms interface supporting instant search, record updates, and structured CRUD operations.',
      'Parameterized SQL queries designed to preserve referential integrity and consistent billing records.',
    ],
    repoUrl: 'https://github.com/ravahatulhasan-afk',
    diagramType: 'gym-db',
  },
  {
    id: 'noon-ecommerce-clone',
    title: 'Noon.com E-Commerce Storefront',
    subtitle: 'Responsive multi-department online marketplace interface built with HTML, CSS & Bootstrap',
    categoryLabel: 'Frontend Web Engineering · Collaborative Project',
    year: '2024',
    summary:
      'Co-developed a full-scale responsive front-end recreation of the Noon.com UAE marketplace alongside Muhammad Arsalan and Bilal Abdullah Gopang, replicating multi-tier navigation, promotional carousels, mega-deal shelves, and interactive product cards.',
    architecture:
      'Structured using semantic HTML5, Bootstrap 5 grid and carousel components, Font Awesome iconography, and a custom responsive CSS stylesheet with progressive breakpoints scaling smoothly from wide desktop viewports down to 350px mobile screens.',
    stack: ['HTML5', 'CSS3', 'Bootstrap 5', 'Font Awesome', 'Responsive Design'],
    outcomes: [
      'Built dual-tier marketplace navigation with location dropdown, search bar, category strip, and account/cart actions.',
      'Implemented multi-column deal grids and product cards with star ratings, discount percentages, wishlist icons, and quick add-to-cart hover transitions.',
      'Engineered granular responsive media queries (1400px down to 350px) ensuring readable typography and intact layouts across desktop and mobile screens.',
    ],
    repoUrl: 'https://github.com/ravahatulhasan-afk',
    diagramType: 'noon-ecom',
  },
  {
    id: 'dna-sequences-lcs',
    title: 'DNA Sequence Analysis by LCS',
    subtitle: 'Dynamic programming analyzer for nucleotide validation, alignment, and similarity scoring',
    categoryLabel: 'Algorithms & Data Structures · Bioinformatics',
    year: '2025',
    summary:
      'Implemented a JavaScript algorithmic tool using the Longest Common Subsequence (LCS) dynamic programming approach to validate DNA nucleotide strands, extract conserved subsequences, and compute percentage genetic similarity.',
    architecture:
      'Built as a structured algorithmic pipeline combining regex-based nucleotide sanitization (/^[ATGCatgc]+$/), bottom-up 2D dynamic programming table construction, deterministic backtracking to reconstruct the optimal subsequence, and complexity-tracked similarity reporting in O(m×n) time and space.',
    stack: ['JavaScript', 'Dynamic Programming', 'LCS Algorithm', 'Regex Validation', 'Complexity Analysis'],
    outcomes: [
      'Enforced strict base-pair validation (A, T, G, C) via regular expressions to detect corrupted or non-nucleotide inputs before processing.',
      'Constructed an O(m×n) 2D dynamic programming matrix with full backtracking reconstruction to output the exact Longest Common Subsequence.',
      'Calculated normalized sequence similarity percentages alongside explicit time and space complexity diagnostics.',
    ],
    repoUrl: 'https://github.com/ravahatulhasan-afk',
    diagramType: 'dna-lcs',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'google-security-risks',
    title: 'Play It Safe: Manage Security Risks',
    provider: 'Google · Coursera',
    track: 'Cybersecurity',
    category: 'cybersecurity',
    credentialType: 'Course Certificate',
    date: 'Sep 2025',
    skillsApplied: ['Risk Management', 'Security Frameworks', 'Security Controls'],
    summary:
      'Authorized by Google through Coursera, covering security domains, risk identification, security frameworks and controls, and practical threat mitigation.',
    pdfUrl: './assets/aistudio/cyber-sec_risks_ravaha_tul_hasan_b34534c4.pdf',
    verifyUrl: 'https://coursera.org/verify/MQDNIVE8NRMY',
  },
  {
    id: 'ibm-software-engineering',
    title: 'Introduction to Software Engineering',
    provider: 'IBM · Coursera',
    track: 'Software Engineering',
    category: 'databases-se',
    credentialType: 'Course Certificate',
    date: 'Sep 2025',
    skillsApplied: ['SDLC', 'Software Architecture', 'Engineering Practices'],
    summary:
      'Authorized by IBM through Coursera, covering the software development lifecycle, application architecture, development tooling, and structured engineering practices.',
    pdfUrl: './assets/aistudio/Ravaha_tul_hasan_SoftE_e5670bc5.pdf',
    verifyUrl: 'https://coursera.org/verify/NDXKDK14437D',
  },
  {
    id: 'linux-essentials',
    title: 'Linux Essentials',
    provider: 'Cisco Networking Academy · NDG',
    track: 'Operating Systems & Linux',
    category: 'networking-linux',
    credentialType: 'Verified Certificate',
    date: 'Dec 2026',
    skillsApplied: ['Linux CLI', 'File Permissions', 'Shell Scripting', 'OS Concepts'],
    summary:
      'Completed through Cisco Networking Academy and NDG, covering Linux command-line navigation, user and file permissions, process management, and open-source fundamentals.',
    pdfUrl:
      './assets/aistudio/Linux_Essentials_certificate_ravahatulhasan-gmail-com_d5307786-330d-4b4e-b2ee-5e66e9e7a11d_b684e32c.pdf',
  },
  {
    id: 'cybersecurity-fundamentals',
    title: 'Introduction to Cybersecurity Fundamentals',
    provider: 'Coursera Instructor Network · Coursera',
    track: 'Cybersecurity',
    category: 'cybersecurity',
    credentialType: 'Course Certificate',
    date: 'Jul 2025',
    skillsApplied: ['Cybersecurity', 'Information Security', 'Threat Awareness'],
    summary:
      'Foundational cybersecurity certification exploring threat vectors, defense-in-depth models, confidentiality/integrity/availability, and defensive security fundamentals.',
    pdfUrl: './assets/aistudio/cyber-sec_certificate_ravaha-tul-hasan_fcc28df1.pdf',
    verifyUrl: 'https://coursera.org/verify/2XT4OGF2DSEV',
  },
  {
    id: 'industrial-networking',
    title: 'Industrial Networking Essentials',
    provider: 'Cisco Networking Academy · NANOTECHX',
    track: 'Networking & Security',
    category: 'networking-linux',
    credentialType: 'Verified Certificate',
    date: 'Dec 2025',
    skillsApplied: ['Networking', 'Network Security', 'Network Design'],
    summary:
      'Completed through Cisco Networking Academy (NANOTECHX), focusing on industrial network protocols, resilient topology design, and security best practices for operational environments.',
    pdfUrl:
      './assets/aistudio/Industrial_Networking_Essentials_certificate_ravahatulhasan-gmail-com_9234f2c4-72a8-47ec-8007-7b4bccd6d44b_cfaf41df.pdf',
  },
  {
    id: 'networking-essentials',
    title: 'Networking Essentials',
    provider: 'Cisco Networking Academy · NANOTECHX',
    track: 'Computer Networks',
    category: 'networking-linux',
    credentialType: 'Verified Certificate',
    date: 'Dec 2025',
    skillsApplied: ['Networking', 'TCP/IP Fundamentals', 'Network Diagnostics'],
    summary:
      'Completed through Cisco Networking Academy (NANOTECHX), covering core IPv4/IPv6 addressing, Ethernet switching, routing principles, wireless basics, and network troubleshooting.',
    pdfUrl:
      './assets/aistudio/Network_Technician_Career_Path_certificate_ravahatulhasan-gmail-com_369dc774-1762-4e77-8179-86f575fa2524_6889e3b5.pdf',
  },
  {
    id: 'cs403-dbms',
    title: 'CS403: Introduction to Modern Database Systems',
    provider: 'Saylor.org University',
    track: 'Database Engineering',
    category: 'databases-se',
    credentialType: 'Certificate of Achievement',
    date: 'Jun 2026',
    skillsApplied: ['DBMS', 'Database Design', 'Query Optimization', 'SQL'],
    summary:
      'Completed 29-hour accredited database systems course offered by Saylor.org University with a 92.00% grade, covering conceptual modeling, normalization, SQL, indexing, and query optimization.',
    pdfUrl: './assets/aistudio/Database_management_9722a409.pdf',
  },
];

export const MARQUEE_ITEMS = [
  'Database Systems',
  'Microsoft SQL Server',
  'Industrial Networking',
  'Cybersecurity',
  'C++ & OOP',
  '.NET WinForms',
  'Query Optimization',
  'Operating Systems',
  'Internet of Things',
];
