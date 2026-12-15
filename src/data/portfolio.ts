export interface Project {
  id: string
  number: string
  name: string
  category: string
  tech: string[]
  description: string
  visual: 'anab' | 'nabd-web' | 'nabd-mobile' | 'femora' | 'smartmeet'
  image: string
  imageAlt: string
  imageWidth: number
  imageHeight: number
  availability: string
}

export const projects: Project[] = [
  {
    id: 'anab',
    number: '01',
    name: 'Anab Website',
    category: 'Frontend Development',
    tech: ['React', 'TypeScript', 'Sass'],
    description:
      'Worked on the frontend implementation of the Anab website, translating the provided UI design into a responsive web interface.',
    visual: 'anab',
    image: '/images/projects/anab.webp',
    imageAlt: 'Preview of the Anab website interface',
    imageWidth: 1280,
    imageHeight: 570,
    availability: 'No public demo or source code',
  },
  {
    id: 'nabd-web',
    number: '02',
    name: 'Nabd Website',
    category: 'Web Development',
    tech: ['HTML', 'CSS', 'JavaScript'],
    description:
      'Implemented the frontend of the Nabd website based on an existing UI design, with a responsive layout built in HTML, CSS and JavaScript.',
    visual: 'nabd-web',
    image: '/images/projects/nabd-web.webp',
    imageAlt: 'Preview of the Nabd website interface',
    imageWidth: 1257,
    imageHeight: 607,
    availability: 'No public demo or source code',
  },
  {
    id: 'nabd-mobile',
    number: '03',
    name: 'Nabd Mobile Application',
    category: 'Mobile Development',
    tech: ['Flutter'],
    description:
      'Worked on the mobile version of Nabd using Flutter as part of the project team.',
    visual: 'nabd-mobile',
    image: '/images/projects/nabd-mobile.webp',
    imageAlt: 'Preview of the Nabd mobile application interface',
    imageWidth: 576,
    imageHeight: 1280,
    availability: 'No public demo or source code',
  },
  {
    id: 'femora',
    number: '04',
    name: 'Femora',
    category: 'Mobile Development',
    tech: ['Flutter'],
    description:
      'Contributed to the Femora mobile application during my time with EZ TECH, working alongside the team on the Flutter project.',
    visual: 'femora',
    image: '/images/projects/femora.webp',
    imageAlt: 'Preview of the Femora mobile application interface',
    imageWidth: 576,
    imageHeight: 1280,
    availability: 'No public demo or source code',
  },
  {
    id: 'smartmeet',
    number: '05',
    name: 'SmartMeet',
    category: 'Graduation Project',
    tech: ['ITI graduation project'],
    description:
      'My graduation project during the six-month ITI program. I worked in a team of five, contributed to different parts of the project and had involvement in the RAG-related part. The project went through changes during development.',
    visual: 'smartmeet',
    image: '/images/projects/smartmeet.webp',
    imageAlt: 'Preview of the SmartMeet graduation project',
    imageWidth: 1268,
    imageHeight: 596,
    availability: 'No public demo or source code',
  },
]

export const navItems = [
  { label: 'About', href: '#about', number: '01' },
  { label: 'Work', href: '#work', number: '02' },
  { label: 'Experience', href: '#experience', number: '03' },
  { label: 'Contact', href: '#contact', number: '04' },
]

export const certifications = [
  { title: '.NET Training', date: 'Aug – Sep 2023' },
  { title: 'Frontend Training', date: 'Jan – Feb 2025' },
  { title: 'Flutter Course — Udemy', date: 'Completed 2025' },
  { title: 'Full-Stack Development Course', date: 'Completed 2025' },
  { title: 'Problem Solving Course', date: '2023' },
  { title: 'ITI Six-Month Program', date: 'Completed 2026' },
]
