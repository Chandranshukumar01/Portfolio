import React, { useState, useRef, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Mail, Code2, Briefcase, Layers } from 'lucide-react';
import { Button } from './ui/button';
import { personalInfo } from '../data/mock';
import ThemeToggle from './ThemeToggle';

// Helper to detect active path in Astro (SSR-friendly)
const isActive = (path, currentPath = '/') => {
  if (typeof window !== 'undefined') {
    return window.location.pathname === path;
  }
  return currentPath === path;
};

const Layout = ({ children, currentPath = '/' }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const toggleRef = useRef(null);
  const [currentYear] = useState(() => new Date().getFullYear());

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/technical', label: 'Technical', icon: Code2 },
    { path: '/business', label: 'Business', icon: Briefcase },
    { path: '/integrated', label: 'Integrated', icon: Layers },
    { path: '/about', label: 'About' },
  ];

  // Body scroll lock for mobile menu
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Focus Trap for Mobile Menu
  useEffect(() => {
    if (!mobileMenuOpen || !menuRef.current) return;

    const focusable = menuRef.current.querySelectorAll(
      'a, button, input, textarea, select, [tabindex]:not([tabindex="-1"])'
    );

    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    first.focus();

    function handleKeyDown(e) {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        toggleRef.current?.focus();
      }

      if (e.key !== "Tab") return;

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col">
      {/* Skip to main content link for accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-teal-700 focus:text-white focus:rounded-lg focus:outline-none"
      >
        Skip to main content
      </a>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <a href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-teal-700 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-md group-hover:shadow-lg transition-shadow">
                {personalInfo.name.split(' ').map(n => n[0]).join('')}
              </div>
              <span className="font-semibold text-slate-800 dark:text-slate-100 hidden sm:block">{personalInfo.name}</span>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map(({ path, label, icon: Icon }) => (
                <a
                  key={path}
                  href={path}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${isActive(path, currentPath)
                    ? 'bg-teal-50 dark:bg-teal-900/30 text-teal-700 dark:text-teal-400'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                    }`}
                >
                  {Icon && <Icon className="w-4 h-4" />}
                  {label}
                </a>
              ))}
            </nav>

            {/* CTA Button & Theme Toggle */}
            <div className="hidden md:flex items-center gap-3">
              <ThemeToggle />
              <a href="/contact">
                <Button className="bg-teal-700 hover:bg-teal-800 text-white">
                  Get in Touch
                </Button>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              ref={toggleRef}
              className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={mobileMenuOpen ? "Close menu" : "Open main navigation"}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-slate-600" />
              ) : (
                <Menu className="w-6 h-6 text-slate-600" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div
            className="md:hidden bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 py-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="mobile-menu-heading"
          >
            <h2 id="mobile-menu-heading" className="sr-only">Navigation Menu</h2>
            <nav
              id="mobile-menu"
              ref={menuRef}
              role="navigation"
              className="flex flex-col px-4 gap-1"
            >
              {navLinks.map(({ path, label, icon: Icon }) => (
                <a
                  key={path}
                  href={path}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    toggleRef.current?.focus();
                  }}
                  className={`px-4 py-3 rounded-lg text-sm font-medium transition-all flex items-center gap-3 ${isActive(path, currentPath)
                    ? 'bg-teal-50 dark:bg-teal-900/30 text-teal-700 dark:text-teal-400'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                >
                  {Icon && <Icon className="w-5 h-5" />}
                  {label}
                </a>
              ))}
              <a
                href="/contact"
                onClick={() => {
                  setMobileMenuOpen(false);
                  toggleRef.current?.focus();
                }}
                className="mt-2"
              >
                <Button className="w-full bg-teal-700 hover:bg-teal-800 text-white">
                  Get in Touch
                </Button>
              </a>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main id="main-content" className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-teal-700 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                  {personalInfo.name.split(' ').map(n => n[0]).join('')}
                </div>
                <span className="font-semibold text-white">{personalInfo.name}</span>
              </div>
              <p className="text-slate-400 text-sm max-w-md mb-4">
                {personalInfo.tagline}. Combining technical expertise with business acumen to build solutions that drive real impact.
              </p>
              <div className="flex gap-4">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit GitHub Profile"
                  className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-teal-600 transition-colors focus:ring-2 focus:ring-teal-500 focus:outline-none"
                >
                  <Github className="w-5 h-5" aria-hidden="true" />
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit LinkedIn Profile"
                  className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-teal-600 transition-colors focus:ring-2 focus:ring-teal-500 focus:outline-none"
                >
                  <Linkedin className="w-5 h-5" aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${personalInfo.email}`}
                  aria-label="Send Email"
                  className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-teal-600 transition-colors focus:ring-2 focus:ring-teal-500 focus:outline-none"
                >
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h2 className="text-white font-semibold mb-4 text-lg">Portfolio</h2>
              <ul className="space-y-2 text-sm">
                <li><a href="/technical" className="text-slate-400 hover:text-teal-400 transition-colors">Technical Work</a></li>
                <li><a href="/business" className="text-slate-400 hover:text-teal-400 transition-colors">Business Strategy</a></li>
                <li><a href="/integrated" className="text-slate-400 hover:text-teal-400 transition-colors">Integrated Projects</a></li>
                <li><a href="/about" className="text-slate-400 hover:text-teal-400 transition-colors">About Me</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h2 className="text-white font-semibold mb-4 text-lg">Contact</h2>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-teal-500" />
                  <a href={`mailto:${personalInfo.email}`} className="text-slate-400 hover:text-teal-400 transition-colors">
                    {personalInfo.email}
                  </a>
                </li>
                <li className="text-slate-400">{personalInfo.location}</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 mt-8 pt-8 text-center text-sm text-slate-500">
            <p suppressHydrationWarning>&copy; {currentYear} {personalInfo.name}. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
