import React, { useState, useRef, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/button';
import { personalInfo } from '../data/mock';
import ThemeToggle from './ThemeToggle';


const Header = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const menuRef = useRef(null);
    const toggleRef = useRef(null);

    const navLinks = [
        { path: '/', label: 'Home' },
        { path: '/work', label: 'Work' },
        { path: '/about', label: 'About' },
        { path: '/contact', label: 'Contact' },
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

    const [currentPath, setCurrentPath] = useState('');

    useEffect(() => {
        setCurrentPath(window.location.pathname);
    }, []);

    const isActive = (path) => currentPath === path;

    return (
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
                        {navLinks.map(({ path, label }) => (
                            <a
                                key={path}
                                href={path}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${isActive(path)
                                    ? 'bg-teal-50 dark:bg-teal-900/30 text-teal-700 dark:text-teal-400'
                                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                                    }`}
                            >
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
                        {navLinks.map(({ path, label }) => (
                            <a
                                key={path}
                                href={path}
                                onClick={() => {
                                    setMobileMenuOpen(false);
                                    toggleRef.current?.focus();
                                }}
                                className={`px-4 py-3 rounded-lg text-sm font-medium transition-all ${isActive(path)
                                    ? 'bg-teal-50 dark:bg-teal-900/30 text-teal-700 dark:text-teal-400'
                                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                                    }`}
                            >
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
                        <div className="flex items-center justify-between px-4 py-2 mt-2 bg-slate-50 dark:bg-slate-900/50 rounded-lg">
                            <span className="text-sm font-medium text-slate-600 dark:text-slate-400">Appearance</span>
                            <ThemeToggle />
                        </div>
                    </nav>
                </div>
            )}
        </header>
    );
};

export default Header;
