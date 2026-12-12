/**
 * Editable Personal Information & Portfolio Copy
 * Update the fields below to personalize your portfolio without touching components.
 */

export const personalInfo = {
  brandName: 'DevPortfolio',
  name: '[Your Name]',
  greeting: "HELLO, I'M A DEVELOPER",
  headline: 'Building Digital Experiences That Make an Impact.',
  role: 'Frontend Developer | React.js Developer | UI Enthusiast',
  description:
    'I build modern, responsive, and user-friendly web experiences using modern frontend technologies. I enjoy transforming ideas and designs into functional digital products.',
  email: 'your.email@example.com',
  location: 'Your City, Country (Remote Friendly)',
  availabilityLabel: 'Open to Frontend & React Opportunities',
  githubUsername: '', // Add your GitHub username (e.g., "octocat") to auto-load your public repos
  githubUrl: 'https://github.com/your-username',
  linkedinUrl: 'https://linkedin.com/in/your-profile',
  profileImage: '/images/profile-placeholder.jpg',
  profileImageAlt: 'Minimalist dark geometric developer illustration placeholder',
  resume: {
    url: '/resume/DevPortfolio-Resume-Template.pdf',
    fileName: 'DevPortfolio-Resume-Template.pdf',
    label: 'Download Resume',
  },
  siteMeta: {
    title: 'DevPortfolio | Frontend Developer & React.js Developer',
    description:
      'Personal portfolio showcasing frontend development skills, React projects, technical capabilities, education, and contact details.',
    siteUrl: import.meta.env?.VITE_SITE_URL || 'https://devportfolio.vercel.app',
  },
  about: {
    subtitle: 'Crafting clean interfaces with engineering discipline.',
    introduction:
      'I am a frontend-focused developer passionate about creating clean, responsive, and intuitive web applications. I bridge visual design and structured React architecture to turn ideas into reliable user experiences.',
    goals:
      'My goal is to contribute to engineering teams building high-impact web products while mastering modern React patterns, web accessibility, and frontend performance optimization.',
    interests:
      'Component architecture, design systems, interactive motion design, REST API integration, and accessible user interfaces.',
    problemSolving:
      'I approach problems by breaking complex interfaces into composable, predictable components, validating edge cases early, and iterating through real browser testing.',
    learningMindset:
      'Committed to continuous learning through hands-on project building, reading documentation thoroughly, and refining code clarity with every build.',
    careerObjective:
      'Seeking Frontend Developer, React Developer, or UI Engineering opportunities where I can ship thoughtful digital products and grow alongside experienced engineers.',
    highlights: [
      {
        id: 'passionate-developer',
        title: 'Passionate Developer',
        description:
          'Dedicated to writing clean, modular JavaScript and React code that scales gracefully.',
        icon: 'Code2',
      },
      {
        id: 'continuous-learner',
        title: 'Continuous Learner',
        description:
          'Actively deepening skills across modern React ecosystems, tooling, and web standards.',
        icon: 'BookOpen',
      },
      {
        id: 'problem-solver',
        title: 'Problem Solver',
        description:
          'Structured debugging mindset focused on reliable state flow, edge cases, and responsiveness.',
        icon: 'Cpu',
      },
      {
        id: 'ui-ux-enthusiast',
        title: 'UI/UX Enthusiast',
        description:
          'Attentive to typography, visual hierarchy, spacing, accessibility, and subtle micro-interactions.',
        icon: 'Sparkles',
      },
    ],
  },
  heroCodeTabs: [
    {
      id: 'developer',
      filename: 'Developer.jsx',
      language: 'jsx',
      lines: [
        'const developer = {',
        '  name: "[Your Name]",',
        '  role: "Frontend Developer",',
        '  focus: ["React.js", "Tailwind CSS", "UI/UX"],',
        '  mindset: "Build, test, refine, ship",',
        '  availableForWork: true,',
        '};',
        '',
        'export default function craftExperience() {',
        '  return "Responsive & Accessible Web UI";',
        '}',
      ],
    },
    {
      id: 'architecture',
      filename: 'Architecture.js',
      language: 'js',
      lines: [
        'export const engineeringStandards = {',
        '  components: "Modular & Reusable",',
        '  styling: "Design Tokens + Tailwind",',
        '  motion: "Reduced-Motion Aware",',
        '  accessibility: "Semantic HTML & Keyboard Nav",',
        '  responsive: ["320px", "768px", "1024px", "1440px"],',
        '};',
      ],
    },
    {
      id: 'workflow',
      filename: 'Workflow.json',
      language: 'json',
      lines: [
        '{',
        '  "design": "Figma -> Component Hierarchy",',
        '  "build": "Vite + React + ES6+",',
        '  "apis": "REST + Async State Handling",',
        '  "quality": "Cross-Viewport Browser QA",',
        '  "deploy": "GitHub -> Vercel Production"',
        '}',
      ],
    },
  ],
};
