import React, { useTransition, useDeferredValue, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase, TrendingUp, Target, Users, PieChart, ChevronRight, FileText, Lightbulb, AlertCircle } from 'lucide-react';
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

const BusinessPortfolio = () => {
  const { activeRole, setActiveRole, filterProjects } = useRoleFilter('business');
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
    { key: 'analysis', label: 'Analysis', icon: PieChart, description: 'Data-driven decision making' },
    { key: 'strategy', label: 'Strategy', icon: Target, description: 'Market and competitive analysis' },
    { key: 'frameworks', label: 'Frameworks', icon: TrendingUp, description: 'Business model evaluation' },
    { key: 'communication', label: 'Leadership', icon: Users, description: 'Cross-functional collaboration' },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-b from-slate-900 to-slate-800 py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <Badge className="bg-amber-500/20 text-amber-300 border-amber-500/30">
                Business Strategy Portfolio
              </Badge>
              <div className="h-px bg-slate-700 flex-1 opacity-50"></div>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Strategy, Finance & <span className="text-amber-400">Analytics</span>
            </h1>

            <div className="prose prose-invert max-w-none mb-8">
              <p className="text-xl text-slate-300 leading-relaxed">
                {personalInfo.bios.strategist}
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer">
                <Button className="bg-amber-600 hover:bg-amber-700 text-white gap-2 shadow-lg shadow-amber-900/20">
                  <Briefcase className="w-4 h-4" />
                  View LinkedIn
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
              <h2 className="text-2xl font-bold text-slate-900">Business Acumen</h2>
              <p className="text-slate-500 mt-1">Strategic frameworks and leadership skills</p>
            </div>
            <div className="hidden md:block">
              <Badge variant="outline" className="text-slate-400">
                <Lightbulb className="w-3 h-3 mr-1" /> MBA Certified
              </Badge>
            </div>
          </div>

          <BentoGrid columns={4} gap="1.5rem">
            {skillCategories.map(({ key, label, icon: Icon, description }, index) => {
              // Make strategy item larger for visual hierarchy
              const size = index === 1 ? 'wide' : 'standard';

              return (
                <BentoTile key={key} size={size} className="bg-slate-50 border-slate-100">
                  <BentoContent>
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center text-amber-700">
                        <Icon className="w-5 h-5" />
                      </div>
                      {index === 1 && <Badge className="bg-amber-100 text-amber-700">Core Strength</Badge>}
                    </div>

                    <h3 className="font-bold text-slate-900 text-lg mb-1">{label}</h3>
                    <p className="text-sm text-slate-500 mb-4">{description}</p>

                    <div className="flex flex-wrap gap-2 mt-auto">
                      {skills.business[key]?.map(skill => (
                        <Badge key={skill} variant="secondary" className="bg-white border border-slate-200 text-slate-700 hover:border-amber-300 transition-colors">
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
              <h2 className="text-2xl font-bold text-slate-900">Strategy & Analysis Work</h2>
              <p className="text-slate-500 mt-1">Business impact through data-driven insights</p>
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
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-amber-500"></div>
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
                  spotlightColor="rgba(245, 158, 11, 0.1)"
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
                        <Badge className={`${project.type === 'hybrid' ? 'bg-indigo-500' : 'bg-amber-600'} text-white border-0`}>
                          {project.type === 'hybrid' ? 'Hybrid' : 'Business'}
                        </Badge>
                      </div>
                    </div>

                    {/* Content Side */}
                    <CardContent className="lg:col-span-8 p-6 lg:p-8 flex flex-col h-full">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-2xl font-bold text-slate-900 mb-1 group-hover:text-amber-600 transition-colors">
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
                            Applied <span className="font-semibold text-amber-600">{project.businessFrameworks.slice(0, 2).join(' and ')}</span>
                            {' '}to {project.problem.split('.')[0].toLowerCase()}.
                          </span>
                        }
                        className="mb-6"
                      >
                        <div className="grid md:grid-cols-2 gap-6">
                          {/* Business Impact */}
                          <div className="bg-amber-50 rounded-lg p-4 border border-amber-100">
                            <h4 className="flex items-center gap-2 font-semibold text-slate-900 mb-3">
                              <Target className="w-4 h-4 text-amber-500" /> Strategic Outcomes
                            </h4>
                            <ul className="space-y-2">
                              {project.businessImpact.map((impact, idx) => (
                                <li key={idx} className="text-sm text-slate-600 pl-3 border-l-2 border-amber-200">
                                  {impact}
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Technical Execution */}
                          <div className="bg-slate-50/50 rounded-lg p-4 border border-slate-100/50">
                            <h4 className="flex items-center gap-2 font-semibold text-slate-900 mb-3">
                              <TrendingUp className="w-4 h-4 text-teal-500" /> Technical Approach
                            </h4>
                            <ul className="space-y-2">
                              {project.technicalActions.map((action, idx) => (
                                <li key={idx} className="text-sm text-slate-600 pl-3 border-l-2 border-teal-200">
                                  {action}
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
                        {/* Frameworks with Tooltips */}
                        <div className="flex flex-wrap gap-2">
                          {project.businessFrameworks.map(framework => (
                            <BusinessTooltip
                              key={framework}
                              technicalTerm={framework}
                              businessMeaning={`Strategic framework for ${framework.includes('Porter') ? 'competitive analysis' : framework.includes('TAM') ? 'market sizing' : 'business evaluation'}`}
                            >
                              <Badge variant="secondary" className="bg-white border border-slate-200 text-slate-600 hover:text-amber-600 hover:border-amber-200 cursor-help transition-colors">
                                {framework}
                              </Badge>
                            </BusinessTooltip>
                          ))}
                        </div>

                        {/* Actions */}
                        <div className="flex gap-3">
                          {project.links.deck && (
                            <a href={project.links.deck} target="_blank" rel="noopener noreferrer">
                              <Button size="sm" className="bg-amber-600 hover:bg-amber-700 text-white gap-2">
                                <FileText className="w-4 h-4" />
                                Presentation
                              </Button>
                            </a>
                          )}
                          {project.links.demo && (
                            <a href={project.links.demo} target="_blank" rel="noopener noreferrer">
                              <Button size="sm" variant="outline" className="gap-2">
                                View Demo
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
          <h2 className="text-3xl font-bold text-white mb-6">Drive Strategic Value</h2>
          <p className="text-slate-400 mb-8 text-lg">
            Whether it's market entry or product strategy, I bring the analytical rigor to turn insights into action.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/contact">
              <Button size="lg" className="bg-amber-600 hover:bg-amber-700 text-white">
                Start a Conversation <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link to="/technical">
              <Button size="lg" variant="outline" className="border-slate-700 text-slate-300 hover:bg-slate-800">
                See Technical Work
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BusinessPortfolio;