import React, { Suspense, lazy, useEffect, useState } from "react";
import "./App.css";
import "./styles/premium.css"; // OKLCH colors & effects
import "./styles/accessibility.css"; // Global accessibility overrides
import { createBrowserRouter, RouterProvider, Outlet, ScrollRestoration } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import TechnicalPortfolio from "./pages/TechnicalPortfolio";
import BusinessPortfolio from "./pages/BusinessPortfolio";
import IntegratedProjects from "./pages/IntegratedProjects";
import About from "./pages/About";
import Contact from "./pages/Contact";
import { ThemeProvider } from "./context/ThemeContext";
import { useLenis } from "./hooks/useLenis";
import SuspenseFallback from "./components/SuspenseFallback";
import ReactErrorBoundary from "./components/ReactErrorBoundary";
import { usePerformanceMonitoring } from "./hooks/usePerformanceMonitoring";

// Lazy load secondary routes/components for performance isolation
const CustomCursor = lazy(() => import("./components/CustomCursor"));
const GateTest = lazy(() => import("./components/GateTest"));
const MetaphorGallery = lazy(() => import("./pages/MetaphorGallery"));
const SkillsGalaxyPage = lazy(() => import("./pages/SkillsGalaxyPage"));
const CaseStudy = lazy(() => import("./pages/CaseStudy"));

// Root Layout Component for Data Router
const RootLayout = () => {
  useLenis(); // Initialize Lenis smooth scroll at root level

  const [showEnhancements, setShowEnhancements] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    // Detect touch device after hydration
    setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
  }, []);

  useEffect(() => {
    const enable = () => setShowEnhancements(true);

    const userEvents = ['mousedown', 'keydown', 'touchstart'];
    userEvents.forEach((event) => {
      window.addEventListener(event, enable, { once: true, passive: true });
    });

    return () => {
      userEvents.forEach((event) => {
        window.removeEventListener(event, enable);
      });
    };
  }, []);

  // Track Core Web Vitals (LCP, INP, CLS, etc.) - 2026 Standards
  usePerformanceMonitoring({
    reportLongTasks: true,
    logToConsole: process.env.NODE_ENV === 'development',
  });

  return (
    <ReactErrorBoundary>
      <div className={`App ${showEnhancements ? 'grain-overlay' : ''}`}>
        <Layout>
          <Suspense fallback={null}>
            {showEnhancements && !isTouchDevice && <CustomCursor />}
            {showEnhancements && <GateTest />}
          </Suspense>
          <Suspense fallback={<SuspenseFallback variant="page" message="Loading page..." />}>
            <Outlet />
          </Suspense>
        </Layout>
        <ScrollRestoration />
      </div>
    </ReactErrorBoundary>
  );
};

const NotFound = lazy(() => import("./pages/NotFound"));
import ErrorBoundary from "./components/ErrorBoundary";

// Define routes using Data Router configuration
const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <ErrorBoundary />,
    children: [
      { index: true, element: <Home /> },
      { path: "technical", element: <TechnicalPortfolio /> },
      { path: "business", element: <BusinessPortfolio /> },
      { path: "integrated", element: <IntegratedProjects /> },
      { path: "about", element: <About /> },
      { path: "contact", element: <Contact /> },
      { path: "gallery", element: <MetaphorGallery /> },
      { path: "skills-galaxy", element: <SkillsGalaxyPage /> },
      { path: "case-study/:projectId", element: <CaseStudy /> },
      { path: "*", element: <NotFound /> },
    ],
  },
], {
  future: {
    v7_startTransition: true, // Enable native View Transitions for v7
  }
});

function App() {
  return (
    <ThemeProvider>
      <RouterProvider router={router} />
    </ThemeProvider>
  );
}

export default App;