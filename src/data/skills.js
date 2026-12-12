/**
 * Editable Technical Skills Data
 *
 * Guidelines:
 * - Do NOT use fabricated numeric percentages.
 * - Use editable proficiency labels: "Beginner" | "Intermediate" | "Advanced"
 * - Easily add, remove, or update skills and proficiency levels here.
 */

export const PROFICIENCY_LEVELS = {
  Beginner: { label: 'Beginner', segments: 1, colorClass: 'bg-sky-400' },
  Intermediate: { label: 'Intermediate', segments: 2, colorClass: 'bg-indigo-400' },
  Advanced: { label: 'Advanced', segments: 3, colorClass: 'bg-emerald-400' },
};

export const skillCategories = [
  { id: 'all', label: 'All Skills' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'programming', label: 'Programming' },
  { id: 'tools', label: 'Tools' },
  { id: 'concepts', label: 'Concepts' },
];

export const skillsData = [
  // FRONTEND
  {
    id: 'html5',
    name: 'HTML5',
    category: 'frontend',
    proficiency: 'Intermediate',
    iconKey: 'html5',
    summary: 'Semantic markup, accessible document structure, forms, and SEO metadata.',
  },
  {
    id: 'css3',
    name: 'CSS3',
    category: 'frontend',
    proficiency: 'Intermediate',
    iconKey: 'css3',
    summary: 'Modern Grid, Flexbox, custom properties, fluid typography, and responsive layouts.',
  },
  {
    id: 'javascript-fe',
    name: 'JavaScript',
    category: 'frontend',
    proficiency: 'Intermediate',
    iconKey: 'javascript',
    summary: 'ES6+ syntax, async/await, Fetch API, array transformations, and modular logic.',
  },
  {
    id: 'reactjs',
    name: 'React.js',
    category: 'frontend',
    proficiency: 'Intermediate',
    iconKey: 'react',
    summary: 'Hooks, reusable component design, routing, state lifting, and conditional rendering.',
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'frontend',
    proficiency: 'Intermediate',
    iconKey: 'tailwind',
    summary: 'Utility-first design systems, dark/light theming, and responsive breakpoint workflows.',
  },
  {
    id: 'bootstrap',
    name: 'Bootstrap',
    category: 'frontend',
    proficiency: 'Intermediate',
    iconKey: 'bootstrap',
    summary: 'Rapid layout prototyping, responsive grids, and structured UI components.',
  },

  // PROGRAMMING
  {
    id: 'javascript-prog',
    name: 'JavaScript',
    category: 'programming',
    proficiency: 'Intermediate',
    iconKey: 'javascript',
    summary: 'Functional programming patterns, closures, promises, and event-driven architecture.',
  },
  {
    id: 'c-lang',
    name: 'C',
    category: 'programming',
    proficiency: 'Intermediate',
    iconKey: 'c',
    summary: 'Core programming fundamentals, pointers, memory awareness, and algorithmic logic.',
  },
  {
    id: 'cpp',
    name: 'C++',
    category: 'programming',
    proficiency: 'Intermediate',
    iconKey: 'cpp',
    summary: 'Object-oriented programming, STL containers, and data structures problem-solving.',
  },
  {
    id: 'python',
    name: 'Python',
    category: 'programming',
    proficiency: 'Beginner',
    iconKey: 'python',
    summary: 'Clean scripting, automation utilities, and structured algorithmic exercises.',
  },

  // TOOLS
  {
    id: 'git',
    name: 'Git',
    category: 'tools',
    proficiency: 'Intermediate',
    iconKey: 'git',
    summary: 'Branching workflows, clean commit history, conflict resolution, and version tracking.',
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'tools',
    proficiency: 'Intermediate',
    iconKey: 'github',
    summary: 'Repository management, pull requests, documentation, and issue organization.',
  },
  {
    id: 'vscode',
    name: 'VS Code',
    category: 'tools',
    proficiency: 'Advanced',
    iconKey: 'vscode',
    summary: 'Productive editor workflows, extensions, refactoring tools, and integrated terminal.',
  },
  {
    id: 'figma',
    name: 'Figma',
    category: 'tools',
    proficiency: 'Beginner',
    iconKey: 'figma',
    summary: 'Inspecting spacing tokens, reading component specs, and translating layouts to code.',
  },
  {
    id: 'devtools',
    name: 'Chrome DevTools',
    category: 'tools',
    proficiency: 'Intermediate',
    iconKey: 'chrome',
    summary: 'Layout debugging, network inspection, console profiling, and mobile viewport testing.',
  },
  {
    id: 'vercel',
    name: 'Vercel',
    category: 'tools',
    proficiency: 'Intermediate',
    iconKey: 'vercel',
    summary: 'Frontend deployment pipelines, preview environments, and environment configuration.',
  },

  // CONCEPTS
  {
    id: 'responsive-design',
    name: 'Responsive Design',
    category: 'concepts',
    proficiency: 'Intermediate',
    iconKey: 'responsive',
    summary: 'Mobile-first layouts engineered cleanly from 320px viewports to large desktop displays.',
  },
  {
    id: 'rest-api',
    name: 'REST API Integration',
    category: 'concepts',
    proficiency: 'Intermediate',
    iconKey: 'api',
    summary: 'Asynchronous data fetching, loading states, error fallbacks, and clean data mapping.',
  },
  {
    id: 'component-arch',
    name: 'Component Architecture',
    category: 'concepts',
    proficiency: 'Intermediate',
    iconKey: 'architecture',
    summary: 'Separation of data and UI, composable primitives, and maintainable folder structures.',
  },
  {
    id: 'dom-manipulation',
    name: 'DOM Manipulation',
    category: 'concepts',
    proficiency: 'Intermediate',
    iconKey: 'dom',
    summary: 'Event delegation, intersection observers, scroll tracking, and browser API control.',
  },
  {
    id: 'state-management',
    name: 'State Management',
    category: 'concepts',
    proficiency: 'Intermediate',
    iconKey: 'state',
    summary: 'Predictable React state hooks, context providers, URL/filter synchronization, and persistence.',
  },
  {
    id: 'accessibility',
    name: 'Web Accessibility',
    category: 'concepts',
    proficiency: 'Intermediate',
    iconKey: 'accessibility',
    summary: 'Keyboard navigation, focus states, ARIA semantics, contrast hygiene, and reduced motion.',
  },
  {
    id: 'ui-ux',
    name: 'UI/UX Principles',
    category: 'concepts',
    proficiency: 'Intermediate',
    iconKey: 'design',
    summary: 'Visual hierarchy, spacing rhythm, interactive feedback, and clear information architecture.',
  },
];
