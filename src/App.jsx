import { lazy, Suspense } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { HelmetProvider } from 'react-helmet-async';
import { useTheme } from './hooks/useTheme';
import { useActiveSection } from './hooks/useActiveSection';
import Navbar, { NAV_ITEMS } from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ScrollProgress from './components/common/ScrollProgress';
import BackToTop from './components/common/BackToTop';
import CustomCursor from './components/common/CustomCursor';
import HomePage from './pages/HomePage';

const ProjectDetailsPage = lazy(() => import('./pages/ProjectDetailsPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

function RouteFallback() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-24 text-center font-mono text-sm text-[var(--text-muted)]">
      Loading view...
    </div>
  );
}

function AppShell() {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [activeSection] = useActiveSection(SECTION_IDS, isHome);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <CustomCursor />
      <ScrollProgress />
      <Navbar theme={theme} toggleTheme={toggleTheme} activeSection={activeSection} />

      <div className="flex-1">
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/projects/:slug" element={<ProjectDetailsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </div>

      <Footer />
      <BackToTop />
    </div>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <MotionConfig reducedMotion="user">
        <AppShell />
      </MotionConfig>
    </HelmetProvider>
  );
}
