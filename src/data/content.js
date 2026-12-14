import {
  Atom,
  BookOpen,
  Bot,
  Braces,
  Code,
  Coffee,
  Database,
  Facebook,
  FileCode,
  Github,
  GraduationCap,
  Layers,
  Lightbulb,
  Mail,
  MessageCircle,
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
  email: 'diacamosjoehra5@gmail.com',
  location: 'Davao City, Philippines',
  university: 'Davao del Sur State College',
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
    handle: '@diacamosjoehra5-coder',
    href: 'https://github.com/diacamosjoehra5-coder',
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
    handle: 'diacamosjoehra5@gmail.com',
    href: 'mailto:diacamosjoehra5@gmail.com',
    icon: Mail,
  },
]

export const heroFacts = [
  { label: 'Focus', value: 'Web & Software' },
  { label: 'Currently learning', value: 'React & Python' },
  { label: 'Based in', value: 'Davao City, PH' },
]

export const aboutFacts = [
  {
    icon: MapPin,
    label: 'Location',
    value: 'Davao City, Philippines',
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

const githubRepositories = [
  {
    name: 'Local-Development-Intelligence-and-Inter-Government-Coordination-System',
    language: null,
    icon: Network,
    visual: 'from-[#F5ECE1] via-[#EFE3D5] to-[#E6D4C0]',
    image: 'https://opengraph.githubassets.com/1/diacamosjoehra5-coder/Local-Development-Intelligence-and-Inter-Government-Coordination-System',
  },
  {
    name: 'chatbott',
    language: 'JavaScript',
    icon: MessageCircle,
    visual: 'from-[#F2EADF] via-[#E9DCCB] to-[#DFCBB5]',
    image: 'https://opengraph.githubassets.com/1/diacamosjoehra5-coder/chatbott',
  },
]

export const projects = githubRepositories.map(({ name, language, icon, visual, image }) => {
  const languageLabel = language ?? 'Language not detected'
  return {
    id: name,
    title: name,
    category: 'GitHub Repository',
    year: '2026',
    status: `Public repository · ${languageLabel}`,
    icon,
    visual,
    image,
    summary: language
      ? `Public GitHub repository written primarily in ${language}.`
      : 'Public GitHub repository; no primary language is listed.',
    description: 'Open the repository on GitHub to explore its source code, files, and README.',
    highlights: [
      `Repository: ${name}`,
      `Primary language: ${languageLabel}`,
      'Browse source and README on GitHub',
    ],
    tech: [languageLabel],
    source: `https://github.com/diacamosjoehra5-coder/${name}`,
  }
})

export const education = [
  {
    period: '20XX — Present',
    title: 'Bachelor of Science in Information Technology',
    place: 'Davao del Sur State College · Matti, Digos City, PH',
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
