import React, { useState, Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layers, Github, ExternalLink, FileText, Filter, X, ChevronDown } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { personalInfo, projects } from '../data/mock';
import OptimizedImage from '../components/OptimizedImage';
import ProjectMetrics from '../components/ProjectMetrics';

// Lazy load ScrollytellingSection for performance
const ScrollytellingSection = lazy(() => import('../components/ScrollytellingSection'));

const IntegratedProjects = () => {
  const [filter, setFilter] = useState('all');
  const [showScrollytelling, setShowScrollytelling] = useState(true);

  // Get the featured project for scrollytelling deep-dive
  const featuredProject = projects.find(p => p.featured && p.type === 'hybrid');

  const filteredProjects = filter === 'all'
    ? projects
    : projects.filter(p => p.type === filter);

  const filters = [
    { key: 'all', label: 'All Projects' },
    { key: 'hybrid', label: 'Integrated' },
    { key: 'technical', label: 'Technical' },
    { key: 'business', label: 'Business' },
  ];

  return (
    <div>
      {/* Featured Project Deep Dive - Scrollytelling Experience */}
      {showScrollytelling && featuredProject && (
        <Suspense fallback={
          <div className="min-h-screen flex items-center justify-center bg-slate-900">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-400"></div>
          </div>
        }>
          <div className="relative">
            <ScrollytellingSection project={featuredProject} />

            {/* Skip to projects button */}
            <button
              onClick={() => setShowScrollytelling(false)}
              className="fixed bottom-8 right-8 z-50 bg-white/90 backdrop-blur-sm shadow-lg rounded-full px-4 py-2 flex items-center gap-2 text-sm font-medium text-slate-700 hover:bg-white transition-all group"
            >
              <span>Skip to all projects</span>
              <ChevronDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
            </button>
          </div>
        </Suspense>
      )}

      {/* Hero */}
      <section className="bg-gradient-to-b from-slate-900 to-slate-800 py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge className="bg-indigo-500/20 text-indigo-300 border-indigo-500/30 mb-4">
              Integrated Portfolio
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Where Technology Meets Business Impact
            </h1>
            <p className="text-xl text-slate-300 mb-8">
              {personalInfo.bios.integrator}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/contact">
                <Button className="bg-indigo-600 hover:bg-indigo-700 text-white gap-2">
                  <Layers className="w-4 h-4" />
                  Let&apos;s Collaborate
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="py-6 bg-white border-b border-slate-200 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 overflow-x-auto pb-2">
            <div className="flex items-center gap-2 text-slate-500">
              <Filter className="w-4 h-4" />
              <span className="text-sm font-medium">Filter:</span>
            </div>
            {filters.map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setFilter(key)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${filter === key
                  ? 'bg-indigo-100 text-indigo-700'
                  : 'bg-slate-100 text-slate-300 hover:bg-slate-200'
                  }`}
              >
                {label}
              </button>
            ))}
            {filter !== 'all' && (
              <button
                onClick={() => setFilter('all')}
                className="p-2 rounded-full text-slate-300 hover:bg-slate-100 hover:text-slate-500"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-12 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm text-slate-500 mb-6">
            Showing {filteredProjects.length} project{filteredProjects.length !== 1 ? 's' : ''}
          </p>

          <div className="space-y-10">
            {filteredProjects.map((project) => (
              <Card key={project.id} className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-shadow">
                <div className="grid lg:grid-cols-5">
                  <div className="lg:col-span-2 relative h-64 lg:h-auto">
                    <OptimizedImage
                      src={project.image}
                      alt={project.name}
                      width={500}
                      height={350}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    {project.featured && (
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-indigo-600 text-white">Signature Project</Badge>
                      </div>
                    )}
                  </div>
                  <CardContent className="lg:col-span-3 p-6 lg:p-8">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex gap-2 mb-2">
                          <Badge
                            variant="outline"
                            className={`${project.type === 'hybrid'
                              ? 'border-indigo-500 text-indigo-700'
                              : project.type === 'technical'
                                ? 'border-teal-500 text-teal-700'
                                : 'border-amber-500 text-amber-700'
                              }`}
                          >
                            {project.type === 'hybrid' ? 'Tech + Business' : project.type === 'technical' ? 'Technical' : 'Business'}
                          </Badge>
                        </div>
                        <h3 className="text-2xl font-bold text-slate-900">{project.name}</h3>
                        <p className="text-sm text-slate-500 mt-1">{project.role}</p>
                      </div>
                    </div>

                    {/* Problem Statement */}
                    <div className="mb-6">
                      <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">The Challenge</h4>
                      <p className="text-slate-300">{project.problem}</p>
                    </div>

                    {/* Integrator Narrative */}
                    <div className="bg-gradient-to-r from-indigo-50 to-teal-50 rounded-lg p-4 mb-6">
                      <h4 className="text-sm font-semibold text-slate-700 mb-2">The Solution Journey</h4>
                      <p className="text-slate-300 text-sm">{project.integratorNarrative}</p>
                    </div>

                    {/* Project Metrics */}
                    {project.metrics && (
                      <div className="mb-6">
                        <ProjectMetrics metrics={project.metrics} />
                      </div>
                    )}

                    {/* Two Column: Technical & Business */}
                    <div className="grid md:grid-cols-2 gap-4 mb-6">
                      <div className="bg-teal-50 rounded-lg p-4">
                        <h4 className="text-xs font-semibold text-teal-700 uppercase tracking-wider mb-2">Technical Actions</h4>
                        <ul className="space-y-1">
                          {project.technicalActions.slice(0, 3).map((action, idx) => (
                            <li key={idx} className="text-xs text-slate-300 flex items-start gap-2">
                              <span className="text-teal-500 mt-0.5">▸</span>
                              {action}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="bg-amber-50 rounded-lg p-4">
                        <h4 className="text-xs font-semibold text-amber-700 uppercase tracking-wider mb-2">Business Impact</h4>
                        <ul className="space-y-1">
                          {project.businessImpact.slice(0, 3).map((impact, idx) => (
                            <li key={idx} className="text-xs text-slate-300 flex items-start gap-2">
                              <span className="text-amber-500 mt-0.5">▸</span>
                              {impact}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Tech Stack & Frameworks */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.techStack.map(tech => (
                        <Badge key={tech} variant="secondary" className="bg-teal-50 text-teal-700 text-xs">
                          {tech}
                        </Badge>
                      ))}
                      {project.businessFrameworks.slice(0, 2).map(framework => (
                        <Badge key={framework} variant="secondary" className="bg-amber-50 text-amber-700 text-xs">
                          {framework}
                        </Badge>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="flex flex-wrap gap-3">
                      {project.links.github && (
                        <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                          <Button size="sm" variant="outline" className="gap-2">
                            <Github className="w-4 h-4" />
                            Code
                          </Button>
                        </a>
                      )}
                      {project.links.demo && (
                        <a href={project.links.demo} target="_blank" rel="noopener noreferrer">
                          <Button size="sm" className="bg-indigo-600 hover:bg-indigo-700 text-white gap-2">
                            <ExternalLink className="w-4 h-4" />
                            Live Demo
                          </Button>
                        </a>
                      )}
                      {project.links.deck && (
                        <a href={project.links.deck} target="_blank" rel="noopener noreferrer">
                          <Button size="sm" variant="outline" className="gap-2">
                            <FileText className="w-4 h-4" />
                            Slides
                          </Button>
                        </a>
                      )}
                    </div>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-indigo-600 to-teal-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Looking for a Hybrid Talent?
          </h2>
          <p className="text-indigo-100 mb-8">
            I bring the rare combination of technical depth and business acumen to every challenge.
          </p>
          <Link to="/contact">
            <Button size="lg" className="bg-white text-indigo-700 hover:bg-indigo-50 gap-2">
              Let&apos;s Connect
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default IntegratedProjects;