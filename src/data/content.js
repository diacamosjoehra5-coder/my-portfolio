import {
  Atom,
  BookOpen,
  Bot,
  Braces,
  Car,
  ClipboardCheck,
  Code,
  Coffee,
  Database,
  Facebook,
  FileCode,
  Github,
  GraduationCap,
  HeartPulse,
  Layers,
  Lightbulb,
  Mail,
  MapPin,
  Network,
  PenTool,
  Sparkles,
  Terminal,
} from 'lucide-react'

export const profile = {
  name: 'Joehra',
  firstName: 'Joehra',
  role: 'Future IT Professional & Aspiring Developer',
  email: 'joehra@example.com',
  location: '[Your City, Philippines]',
  university: '[University Name]',
}

export const navLinks = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'contact', label: 'Contact', href: '#contact' },
]

export const socials = [
  {
    label: 'GitHub',
    handle: '@yourusername',
    href: 'https://github.com/yourusername',
    icon: Github,
  },
  {
    label: 'Facebook',
    handle: '/yourusername',
    href: 'https://facebook.com/yourusername',
    icon: Facebook,
  },
  {
    label: 'Email',
    handle: 'joehra@example.com',
    href: 'mailto:joehra@example.com',
    icon: Mail,
  },
]

export const heroFacts = [
  { label: 'Focus', value: 'Web & Software' },
  { label: 'Currently learning', value: 'React & Python' },
  { label: 'Based in', value: '[Your City, PH]' },
]

export const aboutFacts = [
  {
    icon: MapPin,
    label: 'Location',
    value: '[Your City, Philippines]',
  },
  {
    icon: GraduationCap,
    label: 'Studying',
    value: 'Information Technology',
  },
  {
    icon: Code,
    label: 'Focus',
    value: 'Web development & databases',
  },
  {
    icon: Sparkles,
    label: 'Open to',
    value: 'Internships & collaborations',
  },
]

export const values = [
  {
    icon: BookOpen,
    title: 'Always learning',
    description: 'Curiosity first — every project is a chance to understand something new.',
  },
  {
    icon: Layers,
    title: 'Building step by step',
    description: 'Small, deliberate improvements add up to interfaces that feel considered.',
  },
  {
    icon: Lightbulb,
    title: 'Solving real problems',
    description: 'The goal is not just to write code, but to make someone\u2019s day easier.',
  },
]

export const skills = [
  {
    name: 'HTML & CSS',
    icon: Code,
    level: 'Comfortable',
    note: 'Semantic structure, responsive layouts, and clean styling fundamentals.',
  },
  {
    name: 'JavaScript',
    icon: Braces,
    level: 'Learning',
    note: 'DOM interaction, events, and modern language features.',
  },
  {
    name: 'React',
    icon: Atom,
    level: 'Learning',
    note: 'Component-based interfaces and reusable UI patterns.',
  },
  {
    name: 'Java',
    icon: Coffee,
    level: 'Foundational',
    note: 'Object-oriented programming built through coursework.',
  },
  {
    name: 'Python',
    icon: Terminal,
    level: 'Foundational',
    note: 'Scripting, logic building, and problem-solving basics.',
  },
  {
    name: 'PHP',
    icon: FileCode,
    level: 'Foundational',
    note: 'Server-side fundamentals used in academic system projects.',
  },
  {
    name: 'MySQL',
    icon: Database,
    level: 'Foundational',
    note: 'Relational schema design and practical query writing.',
  },
  {
    name: 'Networking',
    icon: Network,
    level: 'Coursework',
    note: 'Core concepts, addressing, and basic configurations.',
  },
  {
    name: 'UI/UX Design',
    icon: PenTool,
    level: 'Exploring',
    note: 'Layout, hierarchy, and accessible interface decisions.',
  },
]

export const projects = [
  {
    id: 'car-monitoring',
    title: 'Car Monitoring Management System',
    category: 'Academic Project',
    year: '2024',
    status: 'Academic project · Completed',
    icon: Car,
    visual: 'from-[#F5ECE1] via-[#EFE3D5] to-[#E6D4C0]',
    summary:
      'A records-driven system for tracking vehicles, maintenance schedules, and service history.',
    description:
      'Built as an academic project, this system centralizes vehicle records, owner information, maintenance schedules, and service logs so staff can monitor fleet condition and reduce manual paperwork.',
    highlights: [
      'Vehicle and owner record management',
      'Maintenance scheduling with service history',
      'Simple dashboard for status monitoring',
      'Organized data entry and reporting workflows',
    ],
    tech: ['PHP', 'MySQL', 'HTML & CSS', 'JavaScript'],
    source: 'https://github.com/yourusername',
  },
  {
    id: 'faculty-clearance',
    title: 'Faculty Clearance Management System',
    category: 'Academic Project',
    year: '2024',
    status: 'Academic project · Completed',
    icon: ClipboardCheck,
    visual: 'from-[#F2EADF] via-[#E9DCCB] to-[#DFCBB5]',
    summary:
      'A structured workflow for submitting, reviewing, and approving faculty clearance requests.',
    description:
      'An academic project designed to replace paper-based clearance processing with a clear digital workflow. Requests move through defined stages, giving faculty and administrators a shared view of status and requirements.',
    highlights: [
      'Digital clearance request submission',
      'Multi-step review and approval flow',
      'Status tracking for faculty and staff',
      'Centralized records for completed clearances',
    ],
    tech: ['PHP', 'MySQL', 'JavaScript'],
    source: 'https://github.com/yourusername',
  },
  {
    id: 'clinic-information-system',
    title: 'Small Clinic Information System',
    category: 'Academic Project',
    year: '2023',
    status: 'Academic project · Completed',
    icon: HeartPulse,
    visual: 'from-[#F6EEE5] via-[#EDE0D1] to-[#E3D0BB]',
    summary:
      'A lightweight information system for patient records, appointments, and clinic inventory.',
    description:
      'Created for a small clinic setting, this project focuses on keeping patient information, appointment schedules, and basic inventory organized in one place. The interface prioritizes quick entry and easy retrieval of records.',
    highlights: [
      'Patient profile and visit records',
      'Appointment scheduling overview',
      'Basic medicine and supply inventory',
      'Search-friendly, organized data views',
    ],
    tech: ['Java', 'MySQL', 'UI Design'],
    source: 'https://github.com/yourusername',
  },
  {
    id: 'campus-guide-ai',
    title: 'Campus Guide AI',
    category: 'Development Project',
    year: '2025',
    status: 'Development project · In progress',
    icon: Bot,
    visual: 'from-[#F3EAE1] via-[#EBDCCA] to-[#E0CBB4]',
    summary:
      'An AI-assisted campus companion for finding offices, schedules, and everyday student information.',
    description:
      'An ongoing personal project exploring how conversational interfaces can make campus information easier to find. The goal is a friendly assistant that answers common student questions and points people to the right place or office.',
    highlights: [
      'Conversational campus information assistant',
      'Guided answers for common student questions',
      'Responsive React chat interface',
      'Python service layer for AI experiments',
    ],
    tech: ['React', 'Python', 'REST APIs'],
    source: 'https://github.com/yourusername',
  },
]

export const education = [
  {
    period: '20XX — Present',
    title: 'Bachelor of Science in Information Technology',
    place: '[University Name] · [City, Philippines]',
    description:
      'Building foundations in programming, database management, networking, and web development through coursework and hands-on academic projects.',
    tags: ['Web Development', 'Databases', 'Networking'],
  },
  {
    period: '20XX — 20XX',
    title: 'Senior High School — ICT Strand',
    place: '[School Name] · [City, Philippines]',
    description:
      'Introduced to computer programming and ICT fundamentals, and where my interest in building software began.',
    tags: ['Computer Programming', 'ICT Fundamentals'],
  },
  {
    period: 'Ongoing',
    title: 'Self-Directed Learning',
    place: 'Online courses, documentation & practice',
    description:
      'Continuing to learn by building. Currently exploring React, Tailwind CSS, Python, APIs, and thoughtful interface design at my own pace.',
    tags: ['React', 'Tailwind CSS', 'Python'],
  },
]
