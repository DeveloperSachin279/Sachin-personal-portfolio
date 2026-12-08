export type ProjectCategory = 'all' | 'ai' | 'fullstack' | 'automation' | 'client';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  description: string;
  highlights: string[];
  tags: string[];
  language: string;
  liveUrl?: string;
  githubUrl: string;
  featured: boolean;
  year: string;
  accent: 'cyan' | 'gold' | 'emerald' | 'violet';
  status: 'Live' | 'Production' | 'Open Source';
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  type: 'experience' | 'achievement' | 'education' | 'certification';
  summary: string;
  badge: string;
}

export interface SkillGroup {
  id: 'all' | 'frontend' | 'backend' | 'ai' | 'creative';
  label: string;
}

export interface SkillItem {
  name: string;
  category: Exclude<SkillGroup['id'], 'all'>;
  level: number;
  tag: string;
  description: string;
  tools: string[];
}

export const PROFILE = {
  name: 'Sachin Lodhi',
  brand: 'Auraforge',
  studioName: 'What The Studio',
  studioUrl: 'https://auraforge.site',
  tagline: 'AI & Full-Stack Engineer · Founder @ What The Studio',
  location: 'Bhopal, Madhya Pradesh, India',
  availability: 'Open for AI/Full-Stack Roles & High-Impact Freelance Builds',
  email: 'sachinlodhi76023@gmail.com',
  phone: '+91 88396 68828',
  phoneHref: 'tel:+918839668828',
  resumePath: '/Sachin_Lodhi_Resume.pdf',
  github: 'https://github.com/DeveloperSachin279',
  githubRepos: 'https://github.com/DeveloperSachin279?tab=repositories',
  linkedin: 'https://www.linkedin.com/in/sachinlodhi-ai-devloper',
  instagram: 'https://www.instagram.com/sachin.dev_studio',
  publicRepoCount: '21+',
};

export const TECH_TICKER = [
  'React.js',
  'TypeScript',
  'Python',
  'FastAPI',
  'Django',
  'Google Gemini API',
  'Three.js / WebGL',
  'Tailwind CSS v4',
  'Scikit-learn',
  'Pandas & NumPy',
  'MySQL',
  'Docker',
  'Vercel & Render',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'what-the-studio',
    title: 'What The Studio (Auraforge)',
    subtitle: 'Digital Product, AI Automation & Brand Growth Studio',
    category: 'client',
    description:
      'Official digital agency & product studio platform (auraforge.site) delivering websites, mobile apps, AI chatbots/automation, brand identity, and performance marketing with direct founder collaboration.',
    highlights: [
      'Full-stack web, mobile app, and custom AI automation delivery',
      'Direct communication model with transparent scoping and post-launch support',
      'Live studio showcase hosted at auraforge.site',
    ],
    tags: ['TypeScript', 'React', 'Brand & UI/UX', 'AI & Growth'],
    language: 'React, TypeScript, Tailwind & Motion',
    liveUrl: 'https://auraforge.site',
    githubUrl: 'https://github.com/DeveloperSachin279',
    featured: true,
    year: '2026',
    accent: 'gold',
    status: 'Live',
  },
  {
    id: 'no-dues-system',
    title: 'No-Dues Management System',
    subtitle: 'Automated Institutional Clearance Portal',
    category: 'fullstack',
    description:
      'Digital campus clearance system digitizing multi-department No-Dues approvals, student status tracking, and administrative sign-offs.',
    highlights: [
      'Eliminates manual paper sign-off queues across departments',
      'Role-based approval tracking with React, Express & PostgreSQL',
    ],
    tags: ['React.js', 'Node.js', 'TypeScript', 'PostgreSQL'],
    language: 'React.js, Node.js & TypeScript',
    liveUrl: 'https://no-dues-management-system.onrender.com/',
    githubUrl: 'https://github.com/DeveloperSachin279/No_Dues_Management_System',
    featured: true,
    year: '2026',
    accent: 'cyan',
    status: 'Live',
  },
  {
    id: 'voultroute-ev',
    title: 'VoultRoute — EV Smart Charging',
    subtitle: 'Route Planning & Station Monitoring Platform',
    category: 'fullstack',
    description:
      'Smart EV charging solution engineered for intelligent route planning, live charging station accessibility, and scalable EV ecosystem monitoring.',
    highlights: [
      'Route-aware EV station discovery and accessibility tracking',
      'Clean TypeScript architecture deployed on Vercel',
      'Built for real-world EV commuter convenience and scale',
    ],
    tags: ['TypeScript', 'React', 'Python', 'SQL', 'EV Tech'],
    language: 'TypeScript, React, Python & SQL',
    liveUrl: 'https://ev-smart-charging.vercel.app',
    githubUrl: 'https://github.com/DeveloperSachin279/EV_Smart-charging',
    featured: true,
    year: '2026',
    accent: 'cyan',
    status: 'Live',
  },
  {
    id: 'gymflow',
    title: 'GymFlow — Gym Management Hub',
    subtitle: 'Renewals, Follow-Ups & WhatsApp Automation',
    category: 'fullstack',
    description:
      'Full-featured gym membership management system that helps gym owners track renewals, manage member follow-ups, and automate WhatsApp reminders.',
    highlights: [
      'Automated member renewal tracking and follow-up pipeline',
      'Integrated WhatsApp reminder workflows for zero-friction outreach',
      'Tailored for small and mid-size fitness studios',
    ],
    tags: ['JavaScript', 'React', 'Python', 'HTML/CSS', 'WhatsApp'],
    language: 'JavaScript, React, Python & CSS',
    liveUrl: 'https://gymflowhub.vercel.app',
    githubUrl: 'https://github.com/DeveloperSachin279/Gym_Flow',
    featured: true,
    year: '2026',
    accent: 'gold',
    status: 'Live',
  },
  {
    id: 'rgpv-campus-connect',
    title: 'RGPV Campus Connect',
    subtitle: 'Engineering Student Ecosystem & Mentorship',
    category: 'fullstack',
    description:
      'Modern student collaboration ecosystem built for RGPV engineering colleges featuring study resources, campus notifications, and peer mentorship.',
    highlights: [
      'Centralized academic notes, circulars, and study hub',
      'Peer mentorship & campus collaboration workflows',
      'Mobile-first responsive TypeScript frontend',
    ],
    tags: ['TypeScript', 'React', 'JavaScript', 'SQL', 'CSS'],
    language: 'TypeScript, React, JS & SQL',
    liveUrl: 'https://rgpv-campus-connect-frontend.vercel.app',
    githubUrl: 'https://github.com/DeveloperSachin279/RGPV-Campus-Connect',
    featured: true,
    year: '2026',
    accent: 'cyan',
    status: 'Live',
  },
  {
    id: 'ai-smart-education',
    title: 'AI Smart Education System',
    subtitle: 'Gemini-Powered Video Summarizer & AI Tutor',
    category: 'ai',
    description:
      'AI-powered education platform featuring YouTube Video Summarizer, AI Tutor, Website Analyzer, and Mock Interview preparation via the Google Gemini API.',
    highlights: [
      'Condenses lengthy lectures & YouTube videos into structured notes',
      'Interactive AI Tutor, Website Analyzer & Mock Interview modules',
      'Powered by Python, Streamlit, and Google Gemini API',
    ],
    tags: ['Python', 'Google Gemini API', 'Streamlit', 'Jupyter'],
    language: 'Python, Streamlit & Gemini AI',
    liveUrl: 'https://aismarteducation.streamlit.app/',
    githubUrl: 'https://github.com/DeveloperSachin279/AI-Smart-Education-System',
    featured: true,
    year: '2026',
    accent: 'violet',
    status: 'Live',
  },
  {
    id: 'scam-detector-ai',
    title: 'Scam Detector AI',
    subtitle: 'Internship & Offer Letter Fraud Analyzer',
    category: 'ai',
    description:
      'AI-driven verification tool built to analyze internship offer letters and detect red flags, predatory clauses, or fraudulent recruitment patterns.',
    highlights: [
      'Instant offer-letter risk analysis for students & job seekers',
      'Flags suspicious sender patterns, fees, and unverifiable claims',
      'Fast TypeScript web interface hosted on Vercel',
    ],
    tags: ['TypeScript', 'React', 'Gemini AI', 'HTML/CSS'],
    language: 'TypeScript, React & Gemini AI',
    liveUrl: 'https://scam-detector-rose.vercel.app/',
    githubUrl: 'https://github.com/DeveloperSachin279/Scam_detector_AI-Project',
    featured: true,
    year: '2026',
    accent: 'emerald',
    status: 'Live',
  },
  {
    id: 'learnwell-ai',
    title: 'LearnWell.AI (Cognita.AI)',
    subtitle: 'Autonomous Personalized Learning Agent',
    category: 'ai',
    description:
      'AI-powered personalized study companion designed to improve academic mastery, active recall, and student well-being through adaptive learning flows.',
    highlights: [
      'Synthesized revision workflows and adaptive Q&A guidance',
      'Student-first UX balancing productivity and learning clarity',
      'Live deployment on Netlify',
    ],
    tags: ['HTML5', 'CSS3', 'JavaScript', 'AI Agent'],
    language: 'HTML5, CSS3 & JavaScript',
    liveUrl: 'https://learnwellai-studybuddy.netlify.app/',
    githubUrl: 'https://github.com/DeveloperSachin279/learnwell.ai',
    featured: true,
    year: '2025',
    accent: 'gold',
    status: 'Live',
  },
  {
    id: 'testflow-django',
    title: 'TestFlow / QuizForge Platform',
    subtitle: 'Django Online Exam & Assessment Engine',
    category: 'fullstack',
    description:
      'Django-based online assessment platform engineered for conducting timed exams, managing question banks, tracking student performance, and generating reports.',
    highlights: [
      'Subject & question bank management with automated grading',
      'Detailed student analytics and admin control panel',
    ],
    tags: ['Python', 'Django', 'HTML/CSS', 'MySQL'],
    language: 'Python, Django, HTML & CSS',
    githubUrl: 'https://github.com/DeveloperSachin279/Online-Testing-Platform-Django-',
    featured: false,
    year: '2026',
    accent: 'emerald',
    status: 'Open Source',
  },
  {
    id: 'bookachela-whatsapp',
    title: 'Bookachela WhatsApp Automation',
    subtitle: 'Automated Messaging & Notification Pipeline',
    category: 'automation',
    description:
      'JavaScript-powered WhatsApp automation workflow built for Bookachela to streamline customer communication, alerts, and operational outreach.',
    highlights: [
      'Automated message triggers and customer follow-up flows',
      'Built for reliability and fast operational execution',
    ],
    tags: ['JavaScript', 'Node.js', 'Express', 'Google APIs'],
    language: 'JavaScript, Node.js & Express',
    githubUrl: 'https://github.com/DeveloperSachin279/Bookachela-Whatsapp-Aotumation',
    featured: false,
    year: '2026',
    accent: 'emerald',
    status: 'Open Source',
  },
  {
    id: 'book-recommendation-ml',
    title: 'Book Recommendation Engine',
    subtitle: 'Collaborative Filtering ML Mini-Project',
    category: 'ai',
    description:
      'Machine learning recommendation engine built with Python, Pandas, and Scikit-learn to surface personalized reading matches from user preference patterns.',
    highlights: [
      'Data preprocessing and similarity scoring with NumPy & Pandas',
      'Clean recommendation pipeline using Scikit-learn',
    ],
    tags: ['Python', 'Scikit-learn', 'Pandas', 'NumPy'],
    language: 'Python, Scikit-learn & Pandas',
    githubUrl: 'https://github.com/DeveloperSachin279/Book_Recommendation_System_Mini_Project',
    featured: false,
    year: '2026',
    accent: 'violet',
    status: 'Open Source',
  },
  {
    id: 'volt-ai',
    title: 'Volt AI',
    subtitle: 'Interactive AI Assistant Interface',
    category: 'ai',
    description:
      'Lightweight JavaScript AI web experiment focused on responsive conversational UX and rapid prompt-to-response feedback.',
    highlights: [
      'Fast client-side prompt orchestration',
      'Minimalist dark-mode conversational interface',
    ],
    tags: ['JavaScript', 'Python', 'HTML5', 'CSS3'],
    language: 'JavaScript, Python, HTML & CSS',
    githubUrl: 'https://github.com/DeveloperSachin279/Volt_ai',
    featured: false,
    year: '2026',
    accent: 'cyan',
    status: 'Open Source',
  },
  {
    id: 'ecommerce-storefront',
    title: 'Modern E-Commerce Storefront',
    subtitle: 'High-Conversion Retail & Cart Experience',
    category: 'client',
    description:
      'Conversion-engineered e-commerce storefront featuring responsive product grids, interactive cart management, and streamlined mobile checkout.',
    highlights: [
      'Fluid product filtering and cart state transitions',
      'Production-deployed on Vercel',
    ],
    tags: ['TypeScript', 'React', 'Gemini AI', 'HTML/CSS'],
    language: 'TypeScript, React & HTML/CSS',
    liveUrl: 'https://akash-e-commerce-2wbk.vercel.app/',
    githubUrl: 'https://github.com/DeveloperSachin279/E-Commerce-Projects',
    featured: false,
    year: '2025',
    accent: 'gold',
    status: 'Live',
  },
  {
    id: 'client-business-platform',
    title: 'Client Business Web Platform',
    subtitle: 'Bespoke Brand & Lead Conversion Site',
    category: 'client',
    description:
      'Custom-designed business website crafted around client requirements with fast load times, clear service funnels, and responsive visual hierarchy.',
    highlights: [
      'Tailored layout architecture for client brand credibility',
      'SEO-ready markup and mobile-first responsiveness',
    ],
    tags: ['TypeScript', 'React', 'Recharts', 'HTML/CSS'],
    language: 'TypeScript, React & Recharts',
    liveUrl: 'https://bussiness-website-client-based.vercel.app',
    githubUrl: 'https://github.com/DeveloperSachin279/Bussiness_Website_Client_Based',
    featured: false,
    year: '2025',
    accent: 'gold',
    status: 'Live',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  { id: 'all', label: 'All Stack' },
  { id: 'frontend', label: 'Frontend & Systems' },
  { id: 'ai', label: 'AI & Data Science' },
  { id: 'backend', label: 'Backend & DevOps' },
  { id: 'creative', label: '3D & UI Engineering' },
];

export const SKILLS: SkillItem[] = [
  {
    name: 'React.js & TypeScript',
    category: 'frontend',
    level: 92,
    tag: 'Frontend Core',
    description: 'Component architecture, strict typing, state workflows, and high-speed SPAs.',
    tools: ['React 18', 'TypeScript', 'Vite', 'Hooks'],
  },
  {
    name: 'Tailwind CSS & Design Systems',
    category: 'frontend',
    level: 95,
    tag: 'UI Systems',
    description: 'Responsive mobile-first layouts, custom design tokens, and dark-mode interfaces.',
    tools: ['Tailwind v4', 'CSS Grid', 'Responsive UI', 'A11y'],
  },
  {
    name: 'Python & FastAPI / Django',
    category: 'backend',
    level: 86,
    tag: 'Backend Engineering',
    description: 'REST APIs, Django web platforms, Flask services, and automation scripting.',
    tools: ['Python', 'FastAPI', 'Django', 'Flask'],
  },
  {
    name: 'AI & Google Gemini APIs',
    category: 'ai',
    level: 88,
    tag: 'Applied GenAI',
    description: 'LLM-powered education tools, video summarization, offer verification, and AI tutors.',
    tools: ['Gemini API', 'Prompt Eng', 'Streamlit', 'NLP'],
  },
  {
    name: 'Machine Learning & Data',
    category: 'ai',
    level: 82,
    tag: 'AI / DS Stack',
    description: 'Data pipelines, recommendation systems, feature engineering, and visualization.',
    tools: ['Scikit-learn', 'Pandas', 'NumPy', 'Seaborn'],
  },
  {
    name: 'Three.js & Motion Physics',
    category: 'creative',
    level: 84,
    tag: '3D Interactive',
    description: 'WebGL particle systems, 3D geometries, spring physics, and micro-interactions.',
    tools: ['Three.js', 'WebGL', 'Motion', 'GSAP-style'],
  },
  {
    name: 'Databases & Core CS',
    category: 'backend',
    level: 84,
    tag: 'Foundations',
    description: 'Relational modeling, OOP, data structures, and algorithmic problem solving.',
    tools: ['MySQL', 'DBMS', 'C / C++', 'OOP'],
  },
  {
    name: 'Git, Docker & Cloud Deploy',
    category: 'backend',
    level: 87,
    tag: 'DevOps & Shipping',
    description: 'Version control, containerized workflows, and zero-downtime cloud deployments.',
    tools: ['Git & GitHub', 'Docker', 'Vercel', 'Render'],
  },
];

export const EXPERIENCE_AND_ACHIEVEMENTS: ExperienceItem[] = [
  {
    id: 'nit-nagpur',
    role: '2nd Runner-Up — Rising India Hackathon 1.0',
    organization: 'Nagpur Institute of Technology (NIT), Nagpur',
    period: 'Hackathon Award',
    type: 'achievement',
    badge: 'Podium Finish',
    summary:
      'Competed against engineering teams nationwide and secured 2nd Runner-Up by shipping a working, high-impact technical prototype under hackathon time pressure.',
  },
  {
    id: 'cognifyz',
    role: 'Frontend Developer',
    organization: 'Cognifyz Technologies',
    period: 'Industry Experience',
    type: 'experience',
    badge: 'Internship',
    summary:
      'Engineered responsive, user-focused web interfaces and interactive frontend components with clean layout precision across mobile and desktop viewports.',
  },
  {
    id: 'auraforge',
    role: 'Founder & Creative Developer — What The Studio',
    organization: 'Auraforge · auraforge.site',
    period: 'Studio & Agency',
    type: 'experience',
    badge: 'Studio Lead',
    summary:
      'Leading What The Studio (auraforge.site) — shipping custom websites, mobile apps, AI automation, brand identities, and digital growth campaigns for founders and businesses.',
  },
  {
    id: 'ideathon',
    role: '2nd Runner-Up — College Ideathon',
    organization: 'Sagar Group of Institutions, Bhopal',
    period: 'Innovation Award',
    type: 'achievement',
    badge: 'Top 3',
    summary:
      'Recognized for innovative problem-solving, product architecture clarity, and technical pitch presentation.',
  },
  {
    id: 'mycaptain',
    role: 'Campus Manager & Digital Marketing Specialist',
    organization: 'MyCaptain & Brand Growth',
    period: 'Leadership',
    type: 'experience',
    badge: 'Leadership',
    summary:
      'Drove student engagement, digital activation, and online brand outreach campaigns while mentoring peers on career and skill development.',
  },
  {
    id: 'btech-aids',
    role: 'B.Tech CSE — Artificial Intelligence & Data Science',
    organization: 'Sagar Group of Institutions, Bhopal',
    period: '2024 – 2028',
    type: 'education',
    badge: 'Degree & Certs',
    summary:
      'Pursuing Computer Science specializing in AI & DS alongside certifications in Generative AI (Board Infinity / Coursera) and Cisco C Essentials 1.',
  },
];

