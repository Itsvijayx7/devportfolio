/**
 * Editable Projects Showcase Data
 *
 * IMPORTANT:
 * - Only mark a project status as "Completed" and attach liveUrl / githubUrl after it is built and tested.
 * - Sample project entries below are marked "In Progress" until implemented and deployed.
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
    status: 'In Progress',
    shortDescription:
      'A modern responsive e-commerce platform featuring product browsing, search, filtering, shopping cart, wishlist, and checkout interface.',
    fullDescription:
      'ShopSphere is an e-commerce frontend application currently in active development. It focuses on modular product cards, responsive multi-column grids, client-side search and category filtering, persistent cart & wishlist state, and an intuitive checkout UI flow.',
    thumbnail: '/images/project-shopsphere.jpg',
    thumbnailAlt: 'ShopSphere e-commerce storefront UI preview mockup',
    technologies: ['React.js', 'JavaScript', 'Tailwind CSS'],
    liveUrl: null,
    githubUrl: null,
    plannedFeatures: [
      'Product catalog browsing with responsive grid and quick view',
      'Real-time search bar and multi-facet category/price filtering',
      'Slide-over shopping cart drawer with quantity controls and subtotal summary',
      'Saved wishlist management and streamlined checkout interface',
    ],
    architectureNotes:
      'Structured around reusable ProductCard, FilterSidebar, CartDrawer, and CheckoutSummary components with centralized cart state.',
  },
  {
    id: 'nexus-admin',
    slug: 'nexus-admin',
    title: 'Nexus Admin',
    category: 'Admin Dashboard',
    filterCategories: ['React', 'UI/UX', 'Web Applications'],
    status: 'In Progress',
    shortDescription:
      'A modern administration dashboard featuring business analytics, interactive charts, data tables, user management, product management, and responsive layouts.',
    fullDescription:
      'Nexus Admin is a SaaS-style operational dashboard being built to showcase structured data visualization, responsive collapsible navigation, clean KPI cards, filterable data tables, and CRUD-ready management views.',
    thumbnail: '/images/project-nexus-admin.jpg',
    thumbnailAlt: 'Nexus Admin dark analytics dashboard UI preview mockup',
    technologies: ['React.js', 'Tailwind CSS', 'Recharts'],
    liveUrl: null,
    githubUrl: null,
    plannedFeatures: [
      'KPI metric cards with clear trend indicators and date-range selection',
      'Interactive area and breakdown visualizations built with Recharts',
      'Searchable, sortable data tables for user and product management',
      'Adaptive sidebar and mobile drawer layout across all screen sizes',
    ],
    architectureNotes:
      'Designed with a composable DashboardShell layout, accessible table primitives, and decoupled chart wrapper components.',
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
