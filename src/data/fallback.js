export const fallbackProfile = {
  name: 'Thamilchselvan Kethareswaran',
  role: 'Full Stack Student Developer',
  about:
    'I enjoy pairing thoughtful UI work with dependable Express APIs. Right now I am focused on building polished student projects that feel production ready.',
  location: 'Scarborough, Ontario',
  headshot:
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=500&q=80',
  resumeUrl: 'https://www.canva.com/design/thamil-resume',
  contact: {
    email: 'hello@thamil.codes',
    phone: '(647) 555-2121',
    socials: [
      { label: 'GitHub', url: 'https://github.com/thamil-dev' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/thamilkselvan' },
      { label: 'Portfolio', url: 'https://thamil.codes' },
    ],
  },
  stats: [
    { label: 'Projects Built', value: '6' },
    { label: 'Hackathons', value: '3' },
    { label: 'Favourite Stack', value: 'React · Express · MongoDB' },
  ],
  highlights: [
    'I ship front-end features with React Router and component libraries my classmates can maintain.',
    'I prototype APIs with Express + Mongo Atlas, then layer in validation and deployment scripts.',
    'I document everything in plain language so anyone on the project can jump in quickly.',
  ],
};

export const fallbackProjects = [
  {
    id: 'campuscue',
    name: 'CampusCue',
    cover:
      'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=900&q=80',
    url: 'https://campuscue.vercel.app',
    description:
      'Student resource portal that reads news, events, and tutoring schedules from an Express API. Includes auth-protected admin tools.',
    tags: ['React', 'Express', 'MongoDB'],
  },
  {
    id: 'budgetbuddy',
    name: 'BudgetBuddy',
    cover:
      'https://images.unsplash.com/photo-1483478550801-ceba5fe50e8e?auto=format&fit=crop&w=900&q=80',
    url: 'https://budgetbuddy.app',
    description:
      'Personal finance dashboard with charting widgets, recurring reminders, and sync to a Mongo collection for recurring expenses.',
    tags: ['Vite', 'Node', 'Chart.js'],
  },
  {
    id: 'pulsewatch',
    name: 'PulseWatch',
    cover:
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80',
    url: 'https://pulsewatch.dev',
    description:
      'Status monitor for small clubs that ingests uptime webhooks and streams metrics to the React UI using WebSockets.',
    tags: ['React', 'WebSockets', 'Redis'],
  },
];

export const fallbackExperience = [
  {
    id: 'centennial',
    company: 'Centennial Innovation Lab',
    title: 'Full Stack Student Developer',
    start: 'Jan 2024',
    end: 'Present',
    summary:
      'Lead developer on a campus project tracker. Shipped Express endpoints, Mongo schemas, and the React admin interface.',
    stack: ['React', 'Express', 'MongoDB'],
  },
  {
    id: 'parkdale',
    company: 'Parkdale Digital',
    title: 'Web Developer Intern',
    start: 'May 2023',
    end: 'Aug 2023',
    summary:
      'Implemented marketing sites, optimized Lighthouse scores, and helped migrate legacy pages to React.',
    stack: ['Next.js', 'SCSS', 'Sanity'],
  },
  {
    id: 'freelance',
    company: 'Freelance Projects',
    title: 'Front-End Developer',
    start: 'Sep 2022',
    end: 'Apr 2023',
    summary:
      'Designed and coded one-page sites for local businesses, wiring contact forms to Express APIs and Mongo collections.',
    stack: ['Figma', 'Express', 'Netlify'],
  },
];

export const fallbackTestimonials = [
  {
    id: 'lina',
    name: 'Lina Kapoor',
    role: 'Project Lead, Centennial Lab',
    text:
      'Thamilchselvan can turn vague requirements into reliable components fast. He owns the API contract and follows through with great UI polish.',
  },
  {
    id: 'sanjay',
    name: 'Sanjay Devi',
    role: 'Founder, Parkdale Digital',
    text:
      'He scoped a rebuild of our launch pages, improved accessibility, and left behind useful docs so our non-technical team could edit content.',
  },
];
