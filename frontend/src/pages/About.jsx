import React from 'react';
import { Link } from 'react-router-dom';
import { Download, Github, Linkedin, Mail, MapPin, GraduationCap, Briefcase, Award, Code2, Target } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { personalInfo, skills, education, experience, testimonials } from '../data/mock';
import OptimizedImage from '../components/OptimizedImage';

const About = () => {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-b from-slate-50 to-white py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12 items-start">
            {/* Profile Card */}
            <div className="lg:sticky lg:top-24">
              <Card className="overflow-hidden border-0 shadow-xl">
                <div className="h-32 bg-gradient-to-r from-teal-500 to-indigo-500" />
                <CardContent className="p-6 -mt-16">
                  <div className="w-32 h-32 rounded-2xl overflow-hidden border-4 border-white shadow-lg mx-auto mb-4">
                    <OptimizedImage
                      src={personalInfo.photo}
                      alt={personalInfo.name}
                      width={128}
                      height={128}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="text-center">
                    <h1 className="text-2xl font-bold text-slate-900">{personalInfo.name}</h1>
                    <p className="text-slate-300 mb-6">{personalInfo.title}</p>

                    <div className="flex items-center justify-center gap-2 text-sm text-slate-500 mb-4">
                      <MapPin className="w-4 h-4" />
                      {personalInfo.location}
                    </div>

                    <div className="flex justify-center gap-3 mb-6">
                      <a
                        href={personalInfo.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center hover:bg-teal-100 hover:text-teal-700 transition-colors"
                      >
                        <Github className="w-5 h-5" />
                      </a>
                      <a
                        href={personalInfo.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center hover:bg-teal-100 hover:text-teal-700 transition-colors"
                      >
                        <Linkedin className="w-5 h-5" />
                      </a>
                      <a
                        href={`mailto:${personalInfo.email}`}
                        className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center hover:bg-teal-100 hover:text-teal-700 transition-colors"
                      >
                        <Mail className="w-5 h-5" />
                      </a>
                    </div>

                    <Button className="w-full bg-teal-700 hover:bg-teal-800 text-white gap-2">
                      <Download className="w-4 h-4" />
                      Download Resume
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Bio Tabs */}
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <h2 className="text-xl font-bold text-slate-900 mb-4">About Me</h2>
                  <Tabs defaultValue="integrator" className="w-full">
                    <TabsList className="grid w-full grid-cols-3 mb-4">
                      <TabsTrigger value="integrator" className="text-xs sm:text-sm">Hybrid</TabsTrigger>
                      <TabsTrigger value="technologist" className="text-xs sm:text-sm">Technical</TabsTrigger>
                      <TabsTrigger value="strategist" className="text-xs sm:text-sm">Business</TabsTrigger>
                    </TabsList>
                    <TabsContent value="integrator" className="mt-4">
                      <p className="text-slate-300 leading-relaxed">{personalInfo.bios.integrator}</p>
                    </TabsContent>
                    <TabsContent value="technologist" className="mt-4">
                      <p className="text-slate-300 leading-relaxed">{personalInfo.bios.technologist}</p>
                    </TabsContent>
                    <TabsContent value="strategist" className="mt-4">
                      <p className="text-slate-300 leading-relaxed">{personalInfo.bios.strategist}</p>
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>

              {/* Education */}
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center">
                      <GraduationCap className="w-5 h-5 text-indigo-700" />
                    </div>
                    <h2 className="text-xl font-bold text-slate-900">Education</h2>
                  </div>
                  <div className="space-y-6">
                    {education.map((edu, idx) => (
                      <div key={idx} className="relative pl-6 border-l-2 border-indigo-200 last:border-0">
                        <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-indigo-500" />
                        <div>
                          <p className="font-semibold text-slate-900">{edu.degree}</p>
                          <p className="text-slate-300">{edu.school}</p>
                          <p className="text-sm text-slate-500">{edu.year}</p>
                          <div className="flex flex-wrap gap-2 mt-2">
                            {edu.highlights.map((highlight, hIdx) => (
                              <Badge key={hIdx} variant="secondary" className="bg-indigo-50 text-indigo-700 text-xs">
                                {highlight}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Experience */}
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-lg bg-teal-100 flex items-center justify-center">
                      <Briefcase className="w-5 h-5 text-teal-700" />
                    </div>
                    <h2 className="text-xl font-bold text-slate-900">Experience</h2>
                  </div>
                  <div className="space-y-6">
                    {experience.map((exp, idx) => (
                      <div key={idx} className="relative pl-6 border-l-2 border-teal-200 last:border-0">
                        <div className="absolute -left-2 top-0 w-4 h-4 rounded-full bg-teal-500" />
                        <div>
                          <p className="font-semibold text-slate-900">{exp.title}</p>
                          <p className="text-slate-600">{exp.company}</p>
                          <p className="text-sm text-slate-500">{exp.period}</p>
                          <p className="text-sm text-slate-600 mt-2">{exp.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Skills Overview */}
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
                      <Award className="w-5 h-5 text-amber-700" />
                    </div>
                    <h2 className="text-xl font-bold text-slate-900">Skills & Expertise</h2>
                  </div>

                  <div className="grid md:grid-cols-3 gap-6">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <Code2 className="w-4 h-4 text-teal-600" />
                        <h3 className="font-semibold text-slate-700">Technical</h3>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {[...skills.technical.programming, ...skills.technical.frameworks.slice(0, 3)].map(skill => (
                          <Badge key={skill} variant="secondary" className="bg-teal-50 text-teal-700">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <Target className="w-4 h-4 text-amber-600" />
                        <h3 className="font-semibold text-slate-700">Business</h3>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {[...skills.business.analysis, ...skills.business.strategy.slice(0, 2)].map(skill => (
                          <Badge key={skill} variant="secondary" className="bg-amber-50 text-amber-700">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <Briefcase className="w-4 h-4 text-indigo-600" />
                        <h3 className="font-semibold text-slate-700">Tools & Systems</h3>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {[...skills.tools.systems, ...skills.tools.productivity.slice(0, 2)].map(skill => (
                          <Badge key={skill} variant="secondary" className="bg-indigo-50 text-indigo-700">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-white text-center mb-10">What People Say</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="bg-slate-800 border-slate-700">
                <CardContent className="p-6">
                  <p className="text-slate-300 text-sm mb-6 leading-relaxed italic">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-3">
                    <OptimizedImage
                      src={testimonial.image}
                      alt={testimonial.author}
                      width={40}
                      height={40}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-semibold text-white text-sm">{testimonial.author}</p>
                      <p className="text-xs text-slate-400">{testimonial.title}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-teal-600 to-indigo-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Let&apos;s Work Together
          </h2>
          <p className="text-teal-100 mb-8">
            I&apos;m open to opportunities in Product Management, Technical Consulting, and hybrid roles.
          </p>
          <Link to="/contact">
            <Button size="lg" className="bg-white text-teal-700 hover:bg-teal-50">
              Get in Touch
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;