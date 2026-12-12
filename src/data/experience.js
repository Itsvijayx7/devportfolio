/**
 * Editable Experience Data
 *
 * IMPORTANT:
 * - Never fabricate employment history, client names, or duration.
 * - When `workExperience` is empty, the UI displays the official focus statement.
 * - Add real experience entries in the format shown in the commented template below.
 */

export const experienceEmptyStateMessage =
  'Currently focused on building practical projects, strengthening frontend engineering skills, and developing real-world applications.';

/**
 * Example entry structure for `workExperience`:
 * {
 *   id: 'exp-1',
 *   position: 'Frontend Developer Intern',
 *   company: 'Company Name',
 *   employmentType: 'Internship', // Full-time | Part-time | Internship | Contract
 *   duration: 'Month Year - Month Year',
 *   responsibilities: [
 *     'Built responsive UI components using React.js and Tailwind CSS.',
 *     'Integrated REST APIs and improved mobile layout compatibility.',
 *   ],
 *   technologies: ['React.js', 'JavaScript', 'Tailwind CSS'],
 * }
 */
export const workExperience = [];

/**
 * Separate tracks for Freelance, Internships, Personal Projects, and Open-Source.
 * Keep entries factual and accurate to your real activity.
 */
export const experienceTracks = [
  {
    id: 'personal',
    label: 'Personal Projects',
    emptyMessage: 'Practical frontend applications are documented in the Projects Showcase.',
    items: [
      {
        id: 'track-devportfolio',
        title: 'DevPortfolio Architecture',
        subtitle: 'Personal Build • React.js, Vite, Tailwind CSS, Framer Motion',
        status: 'Active',
        description:
          'Engineered a modular, accessible developer portfolio with theme switching, dynamic project filtering, GitHub REST API integration, and SEO metadata.',
        technologies: ['React.js', 'Tailwind CSS', 'Framer Motion', 'Vite'],
      },
      {
        id: 'track-core-apps',
        title: 'ShopSphere & Nexus Admin',
        subtitle: 'Completed & Deployed on Vercel • React.js, Redux Toolkit, Tailwind CSS, Recharts',
        status: 'Completed',
        description:
          'Built and deployed production-style React storefront and SaaS admin dashboard applications featuring Redux Toolkit state, Recharts analytics, Zod validation, and Vitest specs.',
        technologies: ['React.js', 'Redux Toolkit', 'Tailwind CSS', 'Recharts'],
      },
      {
        id: 'track-weather-app',
        title: 'Weather Application',
        subtitle: 'Practical Frontend Build • In Progress',
        status: 'In Progress',
        description:
          'Developing an API-driven weather forecast interface focused on clean async state handling, loading states, and responsive visual layouts.',
        technologies: ['JavaScript', 'React.js', 'REST API'],
      },
    ],
  },
  {
    id: 'freelance',
    label: 'Freelance Work',
    emptyMessage:
      'No freelance client engagements listed yet. Available for frontend landing pages, React interfaces, and responsive UI builds.',
    items: [],
  },
  {
    id: 'internships',
    label: 'Internships',
    emptyMessage:
      'No internship roles listed yet. Currently seeking frontend developer internship opportunities to apply React and UI engineering skills.',
    items: [],
  },
  {
    id: 'opensource',
    label: 'Open-Source',
    emptyMessage:
      'No merged open-source contributions added yet. Update `src/data/experience.js` as you contribute to repositories.',
    items: [],
  },
];
