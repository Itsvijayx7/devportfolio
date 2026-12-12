/**
 * Editable Projects Showcase Data
 *
 * IMPORTANT:
 * - Only mark a project status as "Completed" and attach liveUrl / githubUrl after it is built and tested.
 * - Completed projects below link directly to their live Vercel deployments and GitHub repositories.
 * - To add a new project, append a new object to `projectsData` following the structure below.
 */

export const projectCategories = [
  'All Projects',
  'React',
  'JavaScript',
  'UI/UX',
  'Web Applications',
];

export const projectsData = [
  {
    id: 'shopsphere',
    slug: 'shopsphere',
    title: 'ShopSphere',
    category: 'E-commerce Website',
    filterCategories: ['React', 'JavaScript', 'UI/UX', 'Web Applications'],
    status: 'Completed',
    shortDescription:
      'Production-quality React e-commerce storefront featuring product browsing, search, filtering, Redux shopping cart, wishlist, and validated checkout interface.',
    fullDescription:
      'ShopSphere is a completed, Vercel-deployed e-commerce storefront built with React, Vite, Tailwind CSS, Redux Toolkit, React Router, Framer Motion, React Hook Form, Zod, and Recharts.',
    thumbnail: '/images/project-shopsphere.jpg',
    thumbnailAlt: 'ShopSphere e-commerce storefront UI preview mockup',
    technologies: [
      'React.js',
      'Redux Toolkit',
      'Tailwind CSS',
      'React Router',
      'Framer Motion',
      'Zod',
    ],
    liveUrl: 'https://shop-sphere-five-bay.vercel.app',
    githubUrl: 'https://github.com/Itsvijayx7/ShopSphere',
    plannedFeatures: [
      'Product catalog browsing with responsive grid, search, and multi-facet filtering',
      'Centralized Redux Toolkit cart drawer with quantity updates and wishlist state',
      'Schema-validated checkout flow built with React Hook Form and Zod',
      'Smooth Framer Motion UI transitions and automated Vitest component specs',
    ],
    architectureNotes:
      'Built with Vite, Redux Toolkit state slices, React Router v7 routes, Tailwind CSS v4 utilities, React Hook Form + Zod validation, and Vitest + Testing Library.',
  },
  {
    id: 'nexus-admin',
    slug: 'nexus-admin',
    title: 'Nexus Admin',
    category: 'Admin Dashboard',
    filterCategories: ['React', 'UI/UX', 'Web Applications'],
    status: 'Completed',
    shortDescription:
      'Production-quality React SaaS admin dashboard featuring business analytics, interactive Recharts visualizations, data tables, user & product management, and responsive layouts.',
    fullDescription:
      'Nexus Admin is a completed, Vercel-deployed SaaS administration dashboard built with React, Vite, Tailwind CSS, Redux Toolkit, React Router, Recharts, Framer Motion, React Hook Form, and Zod.',
    thumbnail: '/images/project-nexus-admin.jpg',
    thumbnailAlt: 'Nexus Admin dark analytics dashboard UI preview mockup',
    technologies: [
      'React.js',
      'Redux Toolkit',
      'Tailwind CSS',
      'Recharts',
      'React Router',
      'Framer Motion',
    ],
    liveUrl: 'https://nexus-admin-dashboard-lime.vercel.app',
    githubUrl: 'https://github.com/Itsvijayx7/nexus-admin-dashboard',
    plannedFeatures: [
      'Executive KPI overview with interactive Recharts revenue and traffic visualizations',
      'Searchable, sortable data management views for users and products',
      'Form-validated management workflows powered by React Hook Form and Zod',
      'Responsive collapsible sidebar layout and automated Vitest test coverage',
    ],
    architectureNotes:
      'Engineered with Redux Toolkit state management, Recharts analytics panels, React Router multi-view navigation, and Vitest + Testing Library.',
  },
  {
    id: 'weather-application',
    slug: 'weather-application',
    title: 'Weather Application',
    category: 'API-Based Web Application',
    filterCategories: ['React', 'JavaScript', 'Web Applications'],
    status: 'In Progress',
    shortDescription:
      'A responsive weather application that displays current weather information and forecasts using a weather API.',
    fullDescription:
      'A sleek weather intelligence app focused on clean REST API integration, graceful loading and error states, city search with autocomplete/recent queries, hourly temperature progression, and multi-day forecast cards.',
    thumbnail: '/images/project-weather-app.jpg',
    thumbnailAlt: 'Weather Application forecast dashboard UI preview mockup',
    technologies: ['JavaScript', 'React.js', 'REST API'],
    liveUrl: null,
    githubUrl: null,
    plannedFeatures: [
      'Location search displaying live temperature, humidity, wind, and conditions',
      'Hourly temperature trajectory and 5-day weather forecast breakdown',
      'Graceful loading skeletons, invalid-city error handling, and unit toggles (°C / °F)',
      'Responsive glassmorphic interface optimized for mobile and desktop viewports',
    ],
    architectureNotes:
      'Built around a custom useWeatherData fetch hook with abortable requests, error boundaries, and normalized forecast adapters.',
  },
];
