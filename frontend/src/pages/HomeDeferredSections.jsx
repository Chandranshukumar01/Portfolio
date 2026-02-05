import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Code2, Briefcase, Download, ChevronRight, Quote } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import OptimizedImage from '../components/OptimizedImage';
import { projects, skills, testimonials } from '../data/mock';

const HomeDeferredSections = () => {
  const featuredProject = projects.find((project) => project.featured);

  return (
    <>
      {/* Featured Project */}
      {featuredProject && (
        <section className="py-20 bg-slate-50 dark:bg-slate-900/50 content-visibility-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <Badge className="bg-teal-100 text-teal-700 dark:bg-teal-900 dark:text-teal-300 mb-2">Featured Project</Badge>
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Signature Work</h2>
              </div>
              <Link
                to="/integrated"
                className="text-teal-700 hover:text-teal-800 dark:text-teal-400 dark:hover:text-teal-300 font-medium flex items-center gap-1"
              >
                View All <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <Card className="overflow-hidden border-0 shadow-xl dark:bg-slate-800">
              <div className="grid lg:grid-cols-2">
                <div className="relative h-64 lg:h-auto overflow-hidden">
                  <OptimizedImage
                    src={featuredProject.image}
                    alt={featuredProject.name}
                    width={800}
                    height={600}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-8 lg:p-10">
                  <div className="flex gap-2 mb-4">
                    <Badge variant="outline" className="border-teal-500 text-teal-700 dark:text-teal-400">Tech</Badge>
                    <Badge variant="outline" className="border-amber-500 text-amber-700 dark:text-amber-400">Business</Badge>
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-3">{featuredProject.name}</h3>
                  <p className="text-slate-600 dark:text-slate-300 mb-6">{featuredProject.integratorNarrative}</p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {featuredProject.techStack.slice(0, 5).map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className="bg-slate-100 dark:bg-slate-700 dark:text-slate-200"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <Link to="/integrated">
                    <Button className="bg-teal-700 hover:bg-teal-800 text-white gap-2">
                      View Case Study
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </CardContent>
              </div>
            </Card>
          </div>
        </section>
      )}

      {/* Skills Overview */}
      <section className="py-20 bg-white dark:bg-slate-900 content-visibility-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 scroll-reveal">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Skills & Expertise
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              A unique combination of technical depth and business acumen
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Technical Skills */}
            <Card className="border-2 border-teal-100 dark:border-teal-900/30 dark:bg-slate-800">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-teal-100 dark:bg-teal-900/50 flex items-center justify-center">
                    <Code2 className="w-6 h-6 text-teal-700 dark:text-teal-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">Technical Skills</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Engineering & Development</p>
                  </div>
                </div>
                <div className="space-y-4">
                  {Object.entries(skills.technical).slice(0, 3).map(([category, items]) => (
                    <div key={category}>
                      <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-2 capitalize">{category}</p>
                      <div className="flex flex-wrap gap-2">
                        {items.map((skill) => (
                          <Badge
                            key={skill}
                            variant="secondary"
                            className="bg-teal-50 text-teal-700 dark:bg-teal-900/30 dark:text-teal-300"
                          >
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Business Skills */}
            <Card className="border-2 border-amber-100 dark:border-amber-900/30 dark:bg-slate-800">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-amber-100 dark:bg-amber-900/50 flex items-center justify-center">
                    <Briefcase className="w-6 h-6 text-amber-700 dark:text-amber-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">Business Skills</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Strategy & Analysis</p>
                  </div>
                </div>
                <div className="space-y-4">
                  {Object.entries(skills.business).slice(0, 3).map(([category, items]) => (
                    <div key={category}>
                      <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-2 capitalize">{category}</p>
                      <div className="flex flex-wrap gap-2">
                        {items.map((skill) => (
                          <Badge
                            key={skill}
                            variant="secondary"
                            className="bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300"
                          >
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-slate-900 content-visibility-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 scroll-reveal">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              What People Say
            </h2>
            <p className="text-lg text-slate-400 max-w-2xl mx-auto">
              Testimonials from professors and mentors
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="bg-slate-800 border-slate-700">
                <CardContent className="p-6">
                  <Quote className="w-8 h-8 text-teal-500 mb-4" />
                  <p className="text-slate-300 text-sm mb-6 leading-relaxed">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-3">
                    <OptimizedImage
                      src={testimonial.image}
                      alt={testimonial.author}
                      width={48}
                      height={48}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-semibold text-white">{testimonial.author}</p>
                      <p className="text-sm text-slate-400">{testimonial.title}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-teal-600 to-teal-700 content-visibility-auto">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Let&apos;s Build Something Together
          </h2>
          <p className="text-lg text-teal-100 mb-8 max-w-2xl mx-auto">
            I&apos;m currently open to opportunities in Product Management, Technical Consulting, and roles that bridge technology and business strategy.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact">
              <Button size="lg" className="bg-white text-teal-700 hover:bg-teal-50 gap-2">
                Get in Touch
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-teal-500 gap-2">
              <Download className="w-4 h-4" />
              Download Resume
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default HomeDeferredSections;
