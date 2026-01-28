import React from 'react';
import MetaphorIcon from '@/components/icons/MetaphorIcon';
import BusinessTooltip from '@/components/ui/BusinessTooltip';

const MetaphorGallery = () => {
    return (
        <div className="container mx-auto py-12 px-4">
            <h1 className="text-3xl font-bold mb-8 text-primary border-b border-gray-800 pb-4">
                Phase 2: Visual Metaphor System
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Section 1: Metaphor Icons */}
                <section className="space-y-6">
                    <h2 className="text-xl font-semibold text-white">1. Metaphor Icons</h2>
                    <div className="grid grid-cols-2 gap-4">
                        {[
                            { type: 'scale', label: 'Scalability' },
                            { type: 'speed', label: 'Performance' },
                            { type: 'security', label: 'Security' },
                            { type: 'collaboration', label: 'Teamwork' },
                            { type: 'architecture', label: 'System Design' },
                            { type: 'global', label: 'Global Reach' },
                        ].map(icon => (
                            <div key={icon.type} className="flex items-center gap-3 p-4 bg-slate-900 rounded-lg border border-slate-800">
                                <MetaphorIcon metaphor={icon.type} className="w-8 h-8 text-blue-400" />
                                <span className="text-gray-300">{icon.label}</span>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Section 2: Business Tooltips */}
                <section className="space-y-6">
                    <h2 className="text-xl font-semibold text-white">2. Business Tooltips</h2>
                    <div className="space-y-4 text-gray-400 leading-relaxed">
                        <p>
                            We use <BusinessTooltip term="React" definition="A library for building user interfaces, ensuring consistent and reusable design patterns.">React</BusinessTooltip> to build the frontend.
                        </p>
                        <p>
                            The backend is powered by <BusinessTooltip term="FastAPI" definition="A modern, high-performance web framework for building APIs with Python.">FastAPI</BusinessTooltip> for high-speed data processing.
                        </p>
                        <p>
                            We ensure <BusinessTooltip term="Type Safety" definition="Preventing errors by strictly defining what kind of data is expected.">Type Safety</BusinessTooltip> across the codebase.
                        </p>
                        <p>
                            This architecture supports <BusinessTooltip term="Horizontal Scaling" definition="Adding more machines to the resource pool to handle increased traffic.">Horizontal Scaling</BusinessTooltip>.
                        </p>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default MetaphorGallery;
