import React, { useTransition, useDeferredValue, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Github, ExternalLink, Code2, Database, Server, Cloud, Activity, AlertCircle, Lightbulb, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { personalInfo, projects, skills } from '../data/mock';

// Premium Components
import BentoGrid, { BentoTile, BentoContent } from '../components/BentoGrid';
import TiltCard from '../components/TiltCard';
import RoleFilter, { useRoleFilter } from '../components/RoleFilter';
import TLDRToggle from '../components/TLDRToggle';
import { BusinessTooltip } from '../components/AnimatedTooltip';
import OptimizedImage from '../components/OptimizedImage';
import ProjectMetrics from '../components/ProjectMetrics';

const TechnicalPortfolio = () => {
  const { activeRole, setActiveRole, filterProjects } = useRoleFilter('technical');
  const [isPending, startTransition] = useTransition();

  // Filter projects based on active role toggle
  // filterProjects already depends on activeRole internally, so we only need filterProjects in deps
  const filteredProjects = useMemo(() => filterProjects(projects), [filterProjects]);

  // Use deferred value for smooth transitions during role changes
  const displayedProjects = useDeferredValue(filteredProjects);

  // Handle role change with transition
  const handleRoleChange = (role) => {
    startTransition(() => {
      setActiveRole(role);
    });
  };

  const skillCategories = [
    { key: 'programming', label: 'Programming', icon: Code2, description: 'Core languages for system development' },
    { key: 'frameworks', label: 'Frameworks', icon: Server, description: 'Tools for scalable architecture' },
    { key: 'databases', label: 'Databases', icon: Database, description: 'Data persistence and management' },
    { key: 'cloud', label: 'Cloud & DevOps', icon: Cloud, description: 'Infrastructure and deployment' },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-b from-slate-900 to-slate-800 py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <Badge className="bg-teal-500/20 text-teal-300 border-teal-500/30">
                Technical Portfolio
              </Badge>
              <div className="h-px bg-slate-700 flex-1 opacity-50"></div>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Software Engineering & <span className="text-teal-400">Data Science</span>
            </h1>

            <div className="prose prose-invert max-w-none mb-8">
              <p className="text-xl text-slate-300 leading-relaxed">
                {personalInfo.bios.technologist}
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <a href={personalInfo.github} target="_blank" rel="noopener noreferrer">
                <Button className="bg-teal-700 hover:bg-teal-800 text-white gap-2 shadow-lg shadow-teal-900/20">
                  <Github className="w-4 h-4" />
                  View GitHub
                </Button>
              </a>
              <Link to="/contact">
                <Button variant="outline" className="border-slate-500 text-slate-300 hover:bg-slate-700 hover:text-white">
                  Contact Me
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Bento Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Technical Expertise</h2>
              <p className="text-slate-300 mt-1">Core competencies in engineering and data</p>
            </div>
            <div className="hidden md:block">
              <Badge variant="outline" className="text-slate-400">
                <Activity className="w-3 h-3 mr-1" /> Verified Skills
              </Badge>
            </div>
          </div>

          <BentoGrid columns={4} gap="1.5rem">
            {skillCategories.map(({ key, label, icon: Icon, description }, index) => {
              // Make the first item larger for visual hierarchy
              const size = index === 0 ? 'wide' : 'standard';

              return (
                <BentoTile key={key} size={size} className="bg-slate-50 border-slate-100">
                  <BentoContent>
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-10 h-10 rounded-lg bg-teal-100 flex items-center justify-center text-teal-700">
                        <Icon className="w-5 h-5" />
                      </div>
                      {index === 0 && <Badge className="bg-teal-100 text-teal-700">Primary Focus</Badge>}
                    </div>

                    <h3 className="font-bold text-slate-900 text-lg mb-1">{label}</h3>
                    <p className="text-sm text-slate-300 mb-4">{description}</p>

                    <div className="flex flex-wrap gap-2 mt-auto">
                      {skills.technical[key]?.map(skill => (
                        <Badge key={skill} variant="secondary" className="bg-white border border-slate-200 text-slate-700 hover:border-teal-300 transition-colors">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </BentoContent>
                </BentoTile>
              );
            })}
          </BentoGrid>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Featured Projects</h2>
              <p className="text-slate-300 mt-1"> Engineering solutions with business impact</p>
            </div>

            {/* Role Filter */}
            <RoleFilter
              activeRole={activeRole}
              onRoleChange={handleRoleChange}
              showAll={true}
            />
          </div>

          {/* Loading indicator during transitions */}
          {isPending && (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-500"></div>
            </div>
          )}

          <div className={`space-y-12 transition-opacity duration-300 ${isPending ? 'opacity-50' : 'opacity-100'}`}>
            {displayedProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.1,
                  ease: [0.22, 1, 0.36, 1]
                }}
              >
                <TiltCard
                  tiltAmount={5}
                  spotlightColor="rgba(20, 184, 166, 0.1)"
                  className="rounded-2xl"
                >
                  <Card className="overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all duration-300">
                    <div className="grid lg:grid-cols-12 gap-0">
                      {/* Image Side */}
                      <div className="lg:col-span-4 relative h-64 lg:h-auto overflow-hidden group">
                        <OptimizedImage
                          src={project.image}
                          alt={project.name}
                          width={600}
                          height={400}
                          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent lg:bg-gradient-to-r" />

                        <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                          <Badge className={`${project.type === 'hybrid' ? 'bg-indigo-600' : 'bg-teal-700'} text-white border-0`}>
                            {project.type === 'hybrid' ? 'Hybrid' : 'Technical'}
                          </Badge>
                        </div>
                      </div>

                      {/* Content Side */}
                      <CardContent className="lg:col-span-8 p-6 lg:p-8 flex flex-col h-full">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-1 group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                              {project.name}
                            </h3>
                            <p className="text-sm font-medium text-slate-500">{project.role}</p>
                          </div>
                        </div>

                        <p className="text-slate-600 mb-6 text-lg">{project.shortDescription}</p>

                        {/* Problem → Solution → Outcome Structure */}
                        {project.problem && project.solution && project.outcome && (
                          <div className="mb-6 space-y-4">
                            <div className="grid md:grid-cols-3 gap-4">
                              {/* Problem */}
                              <div className="bg-red-50/50 rounded-lg p-4 border border-red-100/50">
                                <div className="flex items-center gap-2 mb-2">
                                  <AlertCircle className="w-4 h-4 text-red-500" />
                                  <h4 className="font-semibold text-sm text-slate-900">Problem</h4>
                                </div>
                                <p className="text-sm text-slate-600">{project.problem}</p>
                              </div>

                              {/* Solution */}
                              <div className="bg-blue-50/50 rounded-lg p-4 border border-blue-100/50">
                                <div className="flex items-center gap-2 mb-2">
                                  <Lightbulb className="w-4 h-4 text-blue-500" />
                                  <h4 className="font-semibold text-sm text-slate-900">Solution</h4>
                                </div>
                                <p className="text-sm text-slate-600">{project.solution}</p>
                              </div>

                              {/* Outcome */}
                              <div className="bg-green-50/50 rounded-lg p-4 border border-green-100/50">
                                <div className="flex items-center gap-2 mb-2">
                                  <TrendingUp className="w-4 h-4 text-green-500" />
                                  <h4 className="font-semibold text-sm text-slate-900">Outcome</h4>
                                </div>
                                <p className="text-sm text-slate-600">{project.outcome}</p>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Expanding Content */}
                        <TLDRToggle
                          summary={
                            <span>
                              Built using <span className="font-semibold text-teal-600 dark:text-teal-400">{project.techStack.slice(0, 3).join(', ')}</span>
                              {' '}to solve {project.problem.toLowerCase().includes('solve') ? '' : 'a problem: '}
                              {project.problem.split('.')[0].toLowerCase()}.
                            </span>
                          }
                          className="mb-6"
                        >
                          <div className="grid md:grid-cols-2 gap-6">
                            {/* Technical Details */}
                            <div className="bg-slate-50 rounded-lg p-4 border border-slate-100">
                              <h4 className="flex items-center gap-2 font-semibold text-slate-900 mb-3">
                                <Code2 className="w-4 h-4 text-teal-500" /> Technical Implementation
                              </h4>
                              <ul className="space-y-2">
                                {project.technicalActions.map((action, idx) => (
                                  <li key={idx} className="text-sm text-slate-600 pl-3 border-l-2 border-teal-200">
                                    {action}
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Business Context (Why it matters) */}
                            <div className="bg-amber-50/50 rounded-lg p-4 border border-amber-100/50">
                              <h4 className="flex items-center gap-2 font-semibold text-slate-900 mb-3">
                                <Activity className="w-4 h-4 text-amber-500" /> Business Impact
                              </h4>
                              <ul className="space-y-2">
                                {project.businessImpact.map((impact, idx) => (
                                  <li key={idx} className="text-sm text-slate-600 pl-3 border-l-2 border-amber-200">
                                    {impact}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </TLDRToggle>

                        {/* Project Metrics */}
                        {project.metrics && (
                          <div className="my-6">
                            <ProjectMetrics metrics={project.metrics} />
                          </div>
                        )}

                        <div className="mt-auto pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                          {/* Tech Stack with Tooltips */}
                          <div className="flex flex-wrap gap-2">
                            {project.techStack.map(tech => (
                              <BusinessTooltip
                                key={tech}
                                technicalTerm={tech}
                                businessMeaning={`Enables ${tech === 'Python' ? 'data analysis' : tech === 'React' ? 'interactive UI' : 'scalable infrastructure'}`}
                              >
                                <Badge variant="secondary" className="bg-white border border-slate-200 text-slate-600 hover:text-teal-600 hover:border-teal-200 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-300 dark:hover:text-teal-400 cursor-help transition-colors">
                                  {tech}
                                </Badge>
                              </BusinessTooltip>
                            ))}
                          </div>

                          {/* Actions */}
                          <div className="flex gap-3">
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
                                <Button size="sm" className="bg-teal-700 hover:bg-teal-800 text-white gap-2">
                                  <ExternalLink className="w-4 h-4" />
                                  Live Demo
                                </Button>
                              </a>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </div>
                  </Card>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-slate-900 text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-white mb-6">Ready to Scale?</h2>
          <p className="text-slate-400 mb-8 text-lg">
            Whether it&apos;s optimizing algorithms or optimizing revenue, I bring the engineering rigor to make it happen.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/contact">
              <Button size="lg" className="bg-teal-700 hover:bg-teal-800 text-white">
                Contact Me <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link to="/business">
              <Button size="lg" variant="outline" className="border-slate-700 text-slate-300 hover:bg-slate-800">
                See Business Portfolio
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TechnicalPortfolio;