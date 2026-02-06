import React from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { GraduationCap } from 'lucide-react';

/**
 * EducationList - Standard linear view of education milestones.
 * Ported and refactored from about.astro for Duo-Mode support.
 */
const EducationList = ({ education = [] }) => {
    return (
        <Card className="border-0 shadow-lg dark:bg-slate-900">
            <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-lg bg-indigo-100 dark:bg-indigo-900/50 flex items-center justify-center">
                        <GraduationCap className="w-5 h-5 text-indigo-700 dark:text-indigo-400" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">Education</h3>
                </div>
                <div className="relative space-y-6 before:absolute before:left-2 before:top-2 before:bottom-0 before:w-0.5 before:bg-slate-100 dark:before:bg-slate-800">
                    {education.map((edu, index) => (
                        <div key={index} className="relative pl-8 group">
                            <div className="absolute left-0 top-1 w-4 h-4 rounded-full bg-white dark:bg-slate-900 border-4 border-indigo-500 group-hover:scale-110 transition-transform" />
                            <div>
                                <p className="font-semibold text-slate-900 dark:text-white">{edu.degree}</p>
                                <p className="text-slate-600 dark:text-slate-400">{edu.school}</p>
                                <p className="text-sm text-slate-500 mb-2">{edu.year}</p>
                                <div className="flex flex-wrap gap-2">
                                    {edu.highlights.map((highlight, hIndex) => (
                                        <Badge
                                            key={hIndex}
                                            variant="secondary"
                                            className="bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 text-xs"
                                        >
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
    );
};

export default EducationList;
