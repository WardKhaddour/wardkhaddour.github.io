import { FaGraduationCap, FaLanguage } from 'react-icons/fa'
import { FiBriefcase } from 'react-icons/fi'
import { RiOpenSourceLine } from 'react-icons/ri'

export const about = {
  name: 'Ward Khaddour',
  email: 'wardkhaddout@gmail.com',
  phoneNumber: '+963 933141787',
  githubLink: 'https://github.com/WardKhaddour/',
  linkedinLink: 'https://www.linkedin.com/in/ward-khaddour/',
  mediumLink: 'https://medium.com/@wardkhaddour',
  role: 'Frontend Engineer ',
  summary:
    'Frontend Engineer engineer with 3+ years of experience building production-ready systems in Next.js, Node.js, and TypeScript. I ship fast, own features end-to-end, improve code quality, and deliver MVPs at startup pace. Experienced in real-time systems (WebSockets, WebRTC), GraphQL/REST APIs, and scalable architectures used by 20K+ users. Passionate about creative, user-focused technology.',

  stats: [
    { label: 'Years of Experience', value: 3, icon: FiBriefcase },
    { label: 'Degree', value: 1, icon: FaGraduationCap },
    { label: 'Open Source Contributions', value: 2, icon: RiOpenSourceLine },
    { label: 'Languages', value: 3, icon: FaLanguage },
  ],
  meta: {
    title: 'Ward Khaddour | Frontend Engineer - Next.js, React,TypeScript',
    description:
      'Ward Khaddour is a full stack JavaScript developer specializing in React, Next.js, Nest.js, and modern web technologies. Portfolio, projects, and contact info.',
    keywords: [
      'Ward Khaddour',
      'Frontend Engineer',
      'Next.js',
      'React',
      'Nest.js',
      'TypeScript',
      'JavaScript',
      'Portfolio',
      'Web Development',
    ],
  },
  openGraph: {
    title: 'Ward Khaddour | Frontend Engineer',
    description: 'Explore projects and skills in React, Next.js, and Nest.js.',
    siteName: 'Ward Khaddour Portfolio',
    imageAlt: 'Ward Khaddour Portfolio',
  },
  twitter: {
    title: 'Ward Khaddour | Frontend Engineer',
    description: 'Explore my work in modern web development.',
    creator: '@WardKhaddour',
  },
  ld: {
    jobTitle: 'Frontend Engineer',
    worksFor: 'Code Horizon',
    knowsAbout: [
      'JavaScript',
      'TypeScript',
      'React',
      'Next.js',
      'Nest.js',
      'Node.js',
      'PostgreSQL',
      'Tailwind CSS',
    ],
    alumniOf: 'Latakia University',
    addressLocality: 'Latakia',
  },
} as const
