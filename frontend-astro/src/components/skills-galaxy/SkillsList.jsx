import React from 'react';

const SkillsList = ({ className = '' }) => {
    return (
        <div className={`relative w-full h-full bg-slate-950 overflow-y-auto ${className}`}>
            <div className="flex items-center justify-center p-8 min-h-full">
                <div className="text-center max-w-4xl mx-auto">
                    <div className="mb-8">
                        <div className="w-16 h-16 bg-slate-800 rounded-full mx-auto mb-4 flex items-center justify-center">
                            <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                            </svg>
                        </div>
                        <h2 className="text-3xl font-bold text-white mb-2">Skills Overview</h2>
                        <p className="text-slate-400 mb-8 max-w-2xl mx-auto">
                            A comprehensive view of my technical and business capabilities.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-8">
                        {/* Technical Skills */}
                        <div className="bg-slate-900/50 backdrop-blur-sm p-8 rounded-2xl border border-teal-500/20 text-left hover:border-teal-500/40 transition-colors">
                            <h3 className="text-xl font-bold text-teal-400 mb-6 flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-teal-400"></span>
                                Technical Skills
                            </h3>
                            <div className="space-y-6">
                                <div>
                                    <h4 className="text-white font-semibold mb-2">Frontend Development</h4>
                                    <ul className="text-slate-300 space-y-1 text-sm pl-4 border-l-2 border-teal-500/20">
                                        <li>React & Next.js Ecosystem</li>
                                        <li>TypeScript & JavaScript (ES6+)</li>
                                        <li>Tailwind CSS & Framer Motion</li>
                                        <li>Three.js & WebGL</li>
                                    </ul>
                                </div>
                                <div>
                                    <h4 className="text-white font-semibold mb-2">Backend & Cloud</h4>
                                    <ul className="text-slate-300 space-y-1 text-sm pl-4 border-l-2 border-teal-500/20">
                                        <li>Node.js & Python</li>
                                        <li>AWS Infrastructure</li>
                                        <li>PostgreSQL & Database Design</li>
                                        <li>Docker & CI/CD Pipelines</li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {/* Business Skills */}
                        <div className="bg-slate-900/50 backdrop-blur-sm p-8 rounded-2xl border border-amber-500/20 text-left hover:border-amber-500/40 transition-colors">
                            <h3 className="text-xl font-bold text-amber-400 mb-6 flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                                Business Skills
                            </h3>
                            <div className="space-y-6">
                                <div>
                                    <h4 className="text-white font-semibold mb-2">Strategy & Leadership</h4>
                                    <ul className="text-slate-300 space-y-1 text-sm pl-4 border-l-2 border-amber-500/20">
                                        <li>Digital Transformation</li>
                                        <li>Product Strategy</li>
                                        <li>Team Leadership</li>
                                        <li>Agile Methodologies</li>
                                    </ul>
                                </div>
                                <div>
                                    <h4 className="text-white font-semibold mb-2">Analysis & Communication</h4>
                                    <ul className="text-slate-300 space-y-1 text-sm pl-4 border-l-2 border-amber-500/20">
                                        <li>Data-Driven Decision Making</li>
                                        <li>Stakeholder Management</li>
                                        <li>Technical Communication</li>
                                        <li>Market Analysis</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SkillsList;
