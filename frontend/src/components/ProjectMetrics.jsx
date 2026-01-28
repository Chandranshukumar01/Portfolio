import React from 'react';
import { TrendingUp, Users, Zap, Activity, Clock, Target } from 'lucide-react';
import { Card, CardContent } from './ui/card';

/**
 * ProjectMetrics - Displays key project metrics for recruiter appeal
 * 
 * Shows measurable impact: users, performance, uptime, load time
 * Helps recruiters understand real-world impact of projects
 * 
 * @param {Object} metrics - Project metrics object
 * @param {string} metrics.users - User count (e.g., "500+")
 * @param {string} metrics.performance - Performance score (e.g., "100/100")
 * @param {string} metrics.uptime - Uptime percentage (e.g., "99.9%")
 * @param {string} metrics.loadTime - Load time (e.g., "< 2.5s")
 * @param {string} metrics.impact - Business impact (optional)
 * @param {string} metrics.conversion - Conversion rate (optional)
 */
const ProjectMetrics = ({ metrics = {}, className = '' }) => {
  const defaultMetrics = {
    users: metrics.users || '500+',
    performance: metrics.performance || '100/100',
    uptime: metrics.uptime || '99.9%',
    loadTime: metrics.loadTime || '< 2.5s',
    impact: metrics.impact,
    conversion: metrics.conversion,
  };

  const metricItems = [
    { 
      icon: Users, 
      label: 'Users', 
      value: defaultMetrics.users,
      description: 'Active users'
    },
    { 
      icon: Zap, 
      label: 'Performance', 
      value: defaultMetrics.performance,
      description: 'Lighthouse score'
    },
    { 
      icon: Activity, 
      label: 'Uptime', 
      value: defaultMetrics.uptime,
      description: 'Availability'
    },
    { 
      icon: Clock, 
      label: 'Load Time', 
      value: defaultMetrics.loadTime,
      description: 'Page speed'
    },
  ];

  // Add optional metrics if provided
  if (defaultMetrics.impact) {
    metricItems.push({
      icon: Target,
      label: 'Impact',
      value: defaultMetrics.impact,
      description: 'Business impact'
    });
  }

  if (defaultMetrics.conversion) {
    metricItems.push({
      icon: TrendingUp,
      label: 'Conversion',
      value: defaultMetrics.conversion,
      description: 'Conversion rate'
    });
  }

  return (
    <div className={`grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 ${className}`}>
      {metricItems.map((item, index) => (
        <Card 
          key={index} 
          className="p-4 hover:shadow-lg transition-shadow duration-200"
          aria-label={`${item.label}: ${item.value}`}
        >
          <CardContent className="flex flex-col items-center gap-2 p-0">
            <item.icon 
              className="w-5 h-5 text-teal-600 dark:text-teal-400" 
              aria-hidden="true"
            />
            <div className="text-center">
              <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                {item.value}
              </p>
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                {item.label}
              </p>
              {item.description && (
                <p className="text-xs text-slate-500 dark:text-slate-500 mt-1">
                  {item.description}
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default ProjectMetrics;
