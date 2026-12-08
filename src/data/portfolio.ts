export type Project = {
  title: string;
  category: string;
  description: string;
  features: string[];
  technologies: string[];
  icon: 'brain' | 'pill' | 'messages' | 'file' | 'scan' | 'book' | 'layers';
  featured?: boolean;
  accent: string;
};

export type Experience = {
  role: string;
  company: string;
  period: string;
  description: string[];
  current?: boolean;
};

export const navigation = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export const experiences: Experience[] = [
  {
    role: 'AI Agent Development Intern',
    company: 'IVIS Labs · Mysuru',
    period: 'Aug 2025 — Present',
    current: true,
    description: [
      'Developing AI agents and intelligent automation workflows with LLMs, agentic AI frameworks, and modern AI tools.',
      'Building AI-powered applications with RAG, prompt engineering, external APIs, and the MEVN stack.',
      'Working with Llama, Hugging Face, and OpenAI-based APIs while testing and optimizing agent performance.',
      'Conducting technical workshops on AI, agentic systems, prompt engineering, and emerging AI technologies.',
    ],
  },
  {
    role: 'Data Analyst Intern',
    company: 'IVIS Labs · Mysuru',
    period: 'Jun 2024 — Jul 2025',
    description: [
      'Created data visualizations and analysis using Power BI and Tableau to generate insights from large datasets.',
      'Translated business requirements into meaningful analytical solutions with cross-functional teams.',
    ],
  },
  {
    role: 'Flutter Mobile App Development Intern',
    company: 'IVIS Labs · Mysuru',
    period: 'Jan 2024 — May 2024',
    description: [
      'Developed cross-platform Android and iOS applications using Flutter and Dart.',
      'Integrated REST APIs and backend services for dynamic data exchange between mobile applications and servers.',
    ],
  },
];

export const projects: Project[] = [
  {
    title: 'MockMentorAI',
    category: 'AI-powered interview platform',
    description: 'An AI-powered mock interview platform that helps candidates practice technical interviews and receive structured feedback.',
    features: [
      'AI-generated technical interview questions',
      'Computer vision with OpenCV and dlib for facial landmark detection',
      'AI-assisted code analysis and improvement suggestions',
      'Flask backend for interview workflows and API services',
    ],
    technologies: ['Python', 'Flask', 'Vue', 'OpenCV', 'Ollama'],
    icon: 'brain',
    featured: true,
    accent: 'cyan',
  },
  {
    title: 'VIA',
    category: 'Medicine reminder app',
    description: 'A thoughtful mobile application that helps people manage prescribed medicines and receive reminders at the right time.',
    features: [
      'Scheduled medicine reminders and notifications',
      'Dosage details and multiple medicine management',
      'Simple interface for managing reminder schedules',
      'Local storage for personal medication data',
    ],
    technologies: ['Flutter', 'Dart', 'Notifications', 'Local Storage'],
    icon: 'pill',
    featured: true,
    accent: 'blue',
  },
  {
    title: 'Sereno',
    category: 'Business communication platform',
    description: 'A mobile-first business communication and collaboration platform designed for professional team interactions.',
    features: [
      'Team communication and collaboration',
      'Real-time communication capabilities',
      'Mobile-first experience built with Flutter',
    ],
    technologies: ['Flutter', 'Dart'],
    icon: 'messages',
    featured: true,
    accent: 'violet',
  },
  {
    title: 'OCR Project with RAG',
    category: 'Applied AI exploration',
    description: 'An exploration at the intersection of optical character recognition and retrieval-augmented generation.',
    features: [],
    technologies: ['OCR', 'RAG'],
    icon: 'scan',
    accent: 'cyan',
  },
  {
    title: 'Scribd Downloader',
    category: 'Utility project',
    description: 'A utility project included in a wider set of practical freelance and independent work.',
    features: [],
    technologies: ['Python'],
    icon: 'file',
    accent: 'blue',
  },
  {
    title: 'Learning Management System',
    category: 'Education technology',
    description: 'A learning management system project developed as part of a broader portfolio of practical products.',
    features: [],
    technologies: ['Web technologies'],
    icon: 'book',
    accent: 'violet',
  },
];

export const skillGroups = [
  {
    label: 'Programming languages',
    shortLabel: '01 / Build',
    skills: ['C', 'Python', 'JavaScript', 'Dart'],
    accent: 'blue',
  },
  {
    label: 'AI & machine learning',
    shortLabel: '02 / Intelligence',
    skills: ['Agentic AI', 'Generative AI', 'LLMs', 'RAG', 'AI/ML Frameworks', 'Machine Learning', 'Computer Vision', 'Prompt Engineering'],
    accent: 'cyan',
  },
  {
    label: 'Frontend & mobile',
    shortLabel: '03 / Interfaces',
    skills: ['React', 'Vue.js', 'Flutter', 'HTML', 'CSS', 'Tailwind CSS'],
    accent: 'violet',
  },
  {
    label: 'Backend & infrastructure',
    shortLabel: '04 / Systems',
    skills: ['Node.js', 'Express.js', 'Flask', 'REST APIs', 'MongoDB', 'Databases', 'Cloud & Deployment'],
    accent: 'blue',
  },
  {
    label: 'Data analytics',
    shortLabel: '05 / Insight',
    skills: ['Power BI', 'Tableau', 'Pandas'],
    accent: 'cyan',
  },
];

export const involvements = [
  {
    organization: 'Startup Ignition Team',
    role: 'AI Automation Enabler',
    place: 'Business Consulting & Services · Bangalore',
    description: 'Proposed and showcased an AI-powered industrial automation solution to identify and sort products based on quality, representing IVIS Labs as a technology enabler.',
    icon: 'scan' as const,
  },
  {
    organization: 'GK Unique',
    role: 'Technical Lead',
    place: 'Wellness & Probiotic Products · Mysore',
    description: 'Designed and implemented the brand website, managed ongoing improvements, and supported digital growth following its recognition as an Elevate 2025 winner.',
    icon: 'layers' as const,
  },
  {
    organization: 'PULSE Academy',
    role: 'Content Creator & Digital Media',
    place: 'Software training institute · Mysore',
    description: 'Trained 15+ professionals on robotics fundamentals and automation systems through practical sessions connected to industry applications.',
    icon: 'book' as const,
  },
];

export const contactDetails = {
  email: 'prajwal00528@gmail.com',
  linkedin: 'https://www.linkedin.com/in/prajwal-s-684b912a/',
  github: 'https://github.com/prajwal0528',
};
