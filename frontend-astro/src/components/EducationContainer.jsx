import React, { useState, useEffect } from 'react';
import { useStore } from '@nanostores/react';
import { $fastScanMode } from '../store/fastScanStore';
import EducationList from './EducationList';
import EducationDial from './EducationDial';
import { Button } from './ui/button';
import { List, Compass, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * EducationContainer - Manages Duo-Mode switching logic.
 * Automatically forces 'list' view if Fast Scan Mode is active.
 */
const EducationContainer = ({ education = [] }) => {
    const isFastScan = useStore($fastScanMode);
    const [viewMode, setViewMode] = useState('list'); // 'list' or 'exploration'
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    // Force list view if Fast Scan is ON
    useEffect(() => {
        if (isFastScan) {
            setViewMode('list');
        }
    }, [isFastScan]);

    if (!isMounted) return null;

    return (
        <section className="space-y-6">
            {/* Mode Switcher */}
            {!isFastScan && (
                <div className="flex items-center justify-end gap-2 px-2">
                    <div className="bg-slate-100 dark:bg-slate-800 p-1 rounded-xl flex gap-1">
                        <Button
                            variant={viewMode === 'list' ? "default" : "ghost"}
                            size="sm"
                            onClick={() => setViewMode('list')}
                            className="rounded-lg gap-2 text-xs h-8"
                        >
                            <List size={14} />
                            List
                        </Button>
                        <Button
                            variant={viewMode === 'exploration' ? "default" : "ghost"}
                            size="sm"
                            onClick={() => setViewMode('exploration')}
                            className={`rounded-lg gap-2 text-xs h-8 ${viewMode === 'exploration' ? 'bg-indigo-600 hover:bg-indigo-700' : ''}`}
                        >
                            <Compass size={14} />
                            Interactive Timeline
                            <Sparkles size={12} className="text-amber-400" />
                        </Button>
                    </div>
                </div>
            )}

            {/* Content Area */}
            <div className="min-h-[400px]">
                <AnimatePresence mode="wait">
                    {viewMode === 'list' ? (
                        <motion.div
                            key="list"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.3 }}
                        >
                            <EducationList education={education} />
                        </motion.div>
                    ) : (
                        <motion.div
                            key="exploration"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 1.05 }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                            className="bg-white dark:bg-slate-900 rounded-3xl p-4 md:p-8 border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden"
                        >
                            <EducationDial education={education} />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
};

export default EducationContainer;
