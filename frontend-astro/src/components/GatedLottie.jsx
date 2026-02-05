import React from 'react';
import { usePerformanceGate } from '../hooks/usePerformanceGate';
import LottieCanvas from './LottieCanvas';
import MetaphorIcon from './icons/MetaphorIcon';

const GatedLottie = ({ src, metaphor, className, ...props }) => {
    const { meetsThreshold } = usePerformanceGate();

    if (!meetsThreshold || !src) {
        return (
            <div className="flex items-center justify-center bg-slate-900/50 rounded-xl p-8 aspect-video border border-slate-800">
                <MetaphorIcon metaphor={metaphor} className="w-16 h-16 opacity-40" />
            </div>
        );
    }

    return (
        <div className={className}>
            <div className="bg-slate-900/50 rounded-xl aspect-video border border-slate-800 overflow-hidden">
                <LottieCanvas
                    src={src}
                    loop
                    autoplay
                    style={{ width: '100%', height: '100%' }}
                    {...props}
                />
            </div>
        </div>
    );
};

export default GatedLottie;
