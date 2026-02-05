import React, { useState, useRef, useCallback } from 'react';
import emailjs from '@emailjs/browser';
import { Mail, MapPin, Linkedin, Github, Send, CheckCircle, Calendar, Clock } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { Badge } from '../components/ui/badge';
import { personalInfo } from '../data/mock';

import { toast } from 'sonner';
import env from '../config/env';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  }, []);

  const form = useRef();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const { serviceId, templateId, publicKey } = env.emailJs;

    if (!serviceId || !templateId || !publicKey) {
      console.warn('EmailJS keys are missing. Check your .env file.');
      toast.error('Contact form is currently disabled (configuration missing).');
      setIsSubmitting(false);
      return;
    }

    try {
      await emailjs.sendForm(serviceId, templateId, form.current, publicKey);
      setIsSubmitted(true);
      toast.success('Message sent successfully!');
      setFormData({ name: '', email: '', company: '', subject: '', message: '' });
    } catch (error) {
      console.error('EmailJS Error:', error);
      toast.error('Failed to send message. Please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactMethods = [
    {
      icon: Mail,
      label: 'Email',
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
      color: 'teal'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'Connect on LinkedIn',
      href: personalInfo.linkedin,
      color: 'blue'
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'View my code',
      href: personalInfo.github,
      color: 'slate'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: personalInfo.location,
      href: null,
      color: 'amber'
    }
  ];

  const opportunities = [
    'Product Management',
    'Technical Consulting',
    'Business Analysis',
    'Strategy Roles',
    'Full-Stack Development',
    'Data Science'
  ];

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-b from-slate-900 to-slate-800 py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge className="bg-teal-500/20 text-teal-300 border-teal-500/30 mb-4">
              Let&apos;s Connect
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Get in Touch
            </h1>
            <p className="text-xl text-slate-300">
              I&apos;m currently open to new opportunities and collaborations. Whether you have a question or just want to say hi, I&apos;ll try my best to get back to you!
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contact Info */}
            <div className="space-y-6">
              {/* Contact Methods */}
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <h2 className="text-lg font-bold text-slate-900 mb-6">Contact Information</h2>
                  <div className="space-y-4">
                    {contactMethods.map(({ icon: Icon, label, value, href, color }) => (
                      <div key={label} className="flex items-start gap-4">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${color === 'teal' ? 'bg-teal-100 text-teal-700' :
                          color === 'blue' ? 'bg-blue-100 text-blue-700' :
                            color === 'amber' ? 'bg-amber-100 text-amber-700' :
                              'bg-slate-100 text-slate-700'
                          }`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-slate-500">{label}</p>
                          {href ? (
                            <a
                              href={href}
                              target={href.startsWith('mailto') ? undefined : '_blank'}
                              rel="noopener noreferrer"
                              className="text-slate-900 hover:text-teal-600 transition-colors"
                            >
                              {value}
                            </a>
                          ) : (
                            <p className="text-slate-900">{value}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Availability */}
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <h2 className="text-lg font-bold text-slate-900 mb-4">Availability</h2>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                      <span className="text-slate-700">Open to Opportunities</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-slate-500">
                      <Clock className="w-4 h-4" />
                      <span>Response within 24-48 hours</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-slate-500">
                      <Calendar className="w-4 h-4" />
                      <span>Available for immediate start</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Interested In */}
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <h2 className="text-lg font-bold text-slate-900 mb-4">Interested In</h2>
                  <div className="flex flex-wrap gap-2">
                    {opportunities.map(opp => (
                      <Badge key={opp} variant="secondary" className="bg-teal-50 text-teal-700">
                        {opp}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="border-0 shadow-lg">
                <CardContent className="p-6 lg:p-8">
                  {isSubmitted ? (
                    <div className="text-center py-12">
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <CheckCircle className="w-8 h-8 text-green-600" />
                      </div>
                      <h2 className="text-2xl font-bold text-slate-900 mb-2">Message Sent!</h2>
                      <p className="text-slate-600 dark:text-slate-300 max-w-md mb-8">
                        Thank you for reaching out. I&apos;ll get back to you within 24-48 hours.
                      </p>
                      <Button
                        onClick={() => setIsSubmitted(false)}
                        variant="outline"
                      >
                        Send Another Message
                      </Button>
                    </div>
                  ) : (
                    <>
                      <h2 className="text-xl font-bold text-slate-900 mb-6">Send a Message</h2>
                      <form ref={form} onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid sm:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="name">Full Name *</Label>
                            <Input
                              id="name"
                              name="name"
                              value={formData.name}
                              onChange={handleChange}
                              placeholder="John Doe"
                              required
                              className="border-slate-200 focus:border-teal-500 focus:ring-teal-500"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="email">Email Address *</Label>
                            <Input
                              id="email"
                              name="email"
                              type="email"
                              value={formData.email}
                              onChange={handleChange}
                              placeholder="john@company.com"
                              required
                              className="border-slate-200 focus:border-teal-500 focus:ring-teal-500"
                            />
                          </div>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <Label htmlFor="company">Company / Organization</Label>
                            <Input
                              id="company"
                              name="company"
                              value={formData.company}
                              onChange={handleChange}
                              placeholder="Acme Inc."
                              className="border-slate-200 focus:border-teal-500 focus:ring-teal-500"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="subject">Subject *</Label>
                            <Input
                              id="subject"
                              name="subject"
                              value={formData.subject}
                              onChange={handleChange}
                              placeholder="Job Opportunity / Collaboration"
                              required
                              className="border-slate-200 focus:border-teal-500 focus:ring-teal-500"
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="message">Message *</Label>
                          <Textarea
                            id="message"
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            placeholder="Tell me about the opportunity or your project..."
                            required
                            rows={6}
                            className="border-slate-200 focus:border-teal-500 focus:ring-teal-500 resize-none"
                          />
                        </div>

                        <Button
                          type="submit"
                          size="lg"
                          className="w-full sm:w-auto bg-teal-700 hover:bg-teal-800 text-white gap-2"
                          disabled={isSubmitting}
                        >
                          {isSubmitting ? (
                            <>
                              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                              Sending...
                            </>
                          ) : (
                            <>
                              Send Message
                              <Send className="w-4 h-4" />
                            </>
                          )}
                        </Button>
                      </form>
                    </>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-slate-900 text-center mb-8">Quick Actions</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            <a href={`mailto:${personalInfo.email}`}>
              <Card className="border-2 border-slate-200 hover:border-teal-500 transition-colors cursor-pointer h-full">
                <CardContent className="p-6 text-center">
                  <Mail className="w-8 h-8 text-teal-600 mx-auto mb-3" />
                  <h3 className="font-semibold text-slate-900 mb-1">Email Me</h3>
                  <p className="text-sm text-slate-500">Direct email</p>
                </CardContent>
              </Card>
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer">
              <Card className="border-2 border-slate-200 hover:border-blue-500 transition-colors cursor-pointer h-full">
                <CardContent className="p-6 text-center">
                  <Linkedin className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                  <h3 className="font-semibold text-slate-900 mb-1">LinkedIn</h3>
                  <p className="text-sm text-slate-500">Professional network</p>
                </CardContent>
              </Card>
            </a>
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer">
              <Card className="border-2 border-slate-200 hover:border-slate-500 transition-colors cursor-pointer h-full">
                <CardContent className="p-6 text-center">
                  <Github className="w-8 h-8 text-slate-700 mx-auto mb-3" />
                  <h3 className="font-semibold text-slate-900 mb-1">GitHub</h3>
                  <p className="text-sm text-slate-500">View my code</p>
                </CardContent>
              </Card>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default React.memo(Contact);