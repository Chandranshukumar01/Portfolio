import React from 'react';
import { AlertCircle, Lightbulb, Code, TrendingUp } from 'lucide-react';
import { Card, CardContent } from './ui/card';

/**
 * ProjectNarrative - Structured Problem → Solution → Tech → Outcome display
 * 
 * Shows the thinking process behind projects in a recruiter-friendly format:
 * - Problem: What challenge was being solved
 * - Solution: How it was addressed
 * - Tech Stack: Tools used
 * - Outcome: Measurable results
 * 
 * @param {Object} project - Project object with problem, solution, techStack, outcome
 */
const ProjectNarrative = ({ project, className = '' }) => {
  // Extract outcome from businessImpact or integratorNarrative
  const outcome = project.businessImpact?.[0] || 
                  project.outcome || 
                  'Delivered measurable business value';

  const sections = [
    {
      icon: AlertCircle,
      title: 'Problem',
      content: project.problem,
      color: 'text-red-600 dark:text-red-400',
      bgColor: 'bg-red-50 dark:bg-red-900/20',
      borderColor: 'border-red-200 dark:border-red-800'
    },
    {
      icon: Lightbulb,
      title: 'Solution',
      content: project.integratorNarrative || project.shortDescription,
      color: 'text-amber-600 dark:text-amber-400',
      bgColor: 'bg-amber-50 dark:bg-amber-900/20',
      borderColor: 'border-amber-200 dark:border-amber-800'
    },
    {
      icon: Code,
      title: 'Tech Stack',
      content: project.techStack?.join(', ') || 'Not specified',
      color: 'text-teal-600 dark:text-teal-400',
      bgColor: 'bg-teal-50 dark:bg-teal-900/20',
      borderColor: 'border-teal-200 dark:border-teal-800'
    },
    {
      icon: TrendingUp,
      title: 'Outcome',
      content: outcome,
      color: 'text-green-600 dark:text-green-400',
      bgColor: 'bg-green-50 dark:bg-green-900/20',
      borderColor: 'border-green-200 dark:border-green-800'
    }
  ];

  return (
    <div className={`space-y-4 ${className}`}>
      <div className="mb-4">
        <h4 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-2">
          Project Narrative
        </h4>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Understanding the problem, solution, and impact
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {sections.map((section, index) => (
          <Card 
            key={index}
            className={`${section.bgColor} border ${section.borderColor} transition-all hover:shadow-md`}
          >
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div className={`${section.color} flex-shrink-0 mt-0.5`}>
                  <section.icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="flex-1 min-w-0">
                  <h5 className={`font-semibold ${section.color} mb-2`}>
                    {section.title}
                  </h5>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {section.content}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default ProjectNarrative;
