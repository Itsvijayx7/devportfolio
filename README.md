# DevPortfolio

A modern, responsive personal portfolio website built for a Frontend Developer using **React.js**, **Vite**, **Tailwind CSS**, and **Framer Motion**. Designed with a minimal dark-first aesthetic, optional light mode, modular editable data files, accessible keyboard navigation, live GitHub REST API integration, and EmailJS/Formspree contact support.

---

## Features

- **Dark & Light Theme**: Dark-first design system with persisted `localStorage` switching and zero-flicker initial paint.
- **Sticky Navigation & Active Section Tracking**: Smooth scrolling across all portfolio sections, `IntersectionObserver`-driven active indicator, mobile drawer menu, and resume download button.
- **Interactive Hero Section**: Greeting badge, role title, dual primary CTAs, resume download, social links, profile illustration placeholder, and interactive multi-tab code window with copy-to-clipboard.
- **Editable Data Layer**: All personal info, skills, projects, experience, education, and achievements are separated from UI components inside `src/data/`.
- **Skills Showcase**: Category tabs (`Frontend`, `Programming`, `Tools`, `Concepts`) with icons and editable 3-tier proficiency indicators (`Beginner`, `Intermediate`, `Advanced`)—without fabricated skill percentages.
- **Projects Gallery & Dedicated Routes**: Category filtering (`All Projects`, `React`, `JavaScript`, `UI/UX`, `Web Applications`), interactive quick-details modal, dedicated `/projects/:slug` pages, and custom 404 page (`*`). Sample entries stay honestly marked `In Progress` until completed and deployed.
- **Honest Experience, Education & Optional Achievements**: Displays the focus statement when no work history is added, supports Freelance/Internships/Personal/Open-Source tracks, keeps Education fields editable without fabricated credentials, and reveals Achievements only when verified entries exist.
- **GitHub Public API Integration**: Fetches public repositories, star/fork totals, language distribution, and recent public events with loading, error, and direct profile fallback states.
- **Validated Contact Form**: Required/email/length validation, loading/success/error states, Formspree & EmailJS environment variable integration, plus a working `mailto:` fallback when unconfigured.
- **SEO & Accessibility**: `react-helmet-async` metadata, Open Graph tags, `robots.txt`, `sitemap.xml`, custom SVG + ICO favicon, semantic landmarks, and `prefers-reduced-motion` support.

---

## Technology Stack

- **Framework**: React 19 + Vite
- **Styling**: Tailwind CSS v4 + CSS custom properties design tokens
- **Animations**: Framer Motion (`MotionConfig reducedMotion="user"`)
- **Routing & SEO**: React Router DOM v7 + React Helmet Async
- **Icons**: Lucide React + React Icons
- **Contact Delivery**: Formspree / EmailJS (`@emailjs/browser`)

---

## Folder Structure

```text
├── public/
│   ├── images/
│   │   ├── profile-placeholder.jpg
│   │   ├── project-shopsphere.jpg
│   │   ├── project-nexus-admin.jpg
│   │   └── project-weather-app.jpg
│   ├── resume/
│   │   └── DevPortfolio-Resume-Template.pdf
│   ├── favicon.ico
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── about/AboutSection.jsx
│   │   ├── achievements/AchievementsSection.jsx
│   │   ├── common/
│   │   │   ├── BackToTop.jsx
│   │   │   ├── ResumeButton.jsx
│   │   │   ├── ScrollProgress.jsx
│   │   │   ├── SectionHeader.jsx
│   │   │   └── SkillIcon.jsx
│   │   ├── contact/ContactSection.jsx
│   │   ├── education/EducationSection.jsx
│   │   ├── experience/ExperienceSection.jsx
│   │   ├── github/GitHubSection.jsx
│   │   ├── hero/
│   │   │   ├── HeroSection.jsx
│   │   │   └── InteractiveCodeWindow.jsx
│   │   ├── layout/
│   │   │   ├── Footer.jsx
│   │   │   └── Navbar.jsx
│   │   ├── projects/
│   │   │   ├── ProjectModal.jsx
│   │   │   └── ProjectsSection.jsx
│   │   └── skills/SkillsSection.jsx
│   ├── data/
│   │   ├── achievements.js
│   │   ├── education.js
│   │   ├── experience.js
│   │   ├── personalInfo.js
│   │   ├── projects.js
│   │   └── skills.js
│   ├── hooks/
│   │   ├── useActiveSection.js
│   │   ├── useGitHubData.js
│   │   └── useTheme.js
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── NotFoundPage.jsx
│   │   └── ProjectDetailsPage.jsx
│   ├── styles/
│   │   ├── designTokens.js
│   │   └── index.css
│   ├── utils/
│   │   ├── contactService.js
│   │   └── motionVariants.js
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── index.html
├── package.json
├── vercel.json
└── vite.config.js
```

---

## Local Development

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure environment variables (optional for contact form)**

   ```bash
   cp .env.example .env.local
   ```

   Set either `VITE_FORMSPREE_ENDPOINT` or the `VITE_EMAILJS_*` variables in `.env.local` (never commit `.env.local` or secret credentials).

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Create a production build**

   ```bash
   npm run build
   npm run preview
   ```

---

## Customization Guide

Edit only the files inside `src/data/` and `public/`:

1. **Personal Info & Socials**: Update `src/data/personalInfo.js` (`name`, `email`, `location`, `githubUsername`, `githubUrl`, `linkedinUrl`, `about`, and `heroCodeTabs`).
2. **Resume PDF**: Replace `public/resume/DevPortfolio-Resume-Template.pdf` with your actual resume PDF and update `personalInfo.resume` in `src/data/personalInfo.js`.
3. **Profile & Project Images**: Replace files in `public/images/` or point paths to your own optimized `.jpg`/`.webp` assets.
4. **Skills**: Edit `skillsData` in `src/data/skills.js` and choose `Beginner`, `Intermediate`, or `Advanced`.
5. **Projects**: Edit `src/data/projects.js`. Keep `status: "In Progress"` for unfinished builds; change to `"Completed"` and add `liveUrl` + `githubUrl` once tested and deployed.
6. **Experience & Education**: Update `src/data/experience.js` and `src/data/education.js` with verified roles, coursework, and earned certifications.
7. **Achievements**: Add verified items (`verified: true`) in `src/data/achievements.js` to automatically enable the Achievements section.
8. **SEO URLs**: Update `VITE_SITE_URL` in `.env` plus `public/robots.txt` and `public/sitemap.xml` with your production domain.

---

## Deployment

### GitHub

```bash
git init
git add .
git commit -m "Initial commit: DevPortfolio React website"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

### Vercel

1. Import your GitHub repository in the [Vercel Dashboard](https://vercel.com/new) (Framework Preset: **Vite**, Build Command: `npm run build`, Output Directory: `dist`).
2. Add your `VITE_*` contact form environment variables under **Project Settings → Environment Variables**.
3. Deploy — `vercel.json` automatically configures SPA route rewrites for `/projects/:slug` and custom 404 handling.
4. Alternatively, deploy via Vercel CLI:

   ```bash
   npm i -g vercel
   vercel
   vercel --prod
   ```
