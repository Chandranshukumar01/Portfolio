import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '../data/mock';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300">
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
                            <li><a href="/systems" className="text-slate-400 hover:text-teal-400 transition-colors font-medium border-t border-slate-800 pt-2 mt-2 inline-block w-full">Systems Audit</a></li>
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

                <div className="border-t border-slate-200 dark:border-slate-800 mt-8 pt-8 text-center text-sm text-slate-600 dark:text-slate-500">
                    <p>&copy; <span suppressHydrationWarning>{currentYear}</span> {personalInfo.name}. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
