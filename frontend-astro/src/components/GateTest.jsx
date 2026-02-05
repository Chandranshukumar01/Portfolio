import React from 'react';
import { usePerformanceGate } from '../hooks/usePerformanceGate';

const GateTest = () => {
    const { meetsThreshold, systemMetrics } = usePerformanceGate();

    return (
        <div
            className="fixed bottom-4 right-4 bg-black/80 text-white p-4 rounded-lg shadow-lg z-50 text-xs font-mono"
            data-testid="performance-gate-widget"
        >
            <h3 className="font-bold border-b border-gray-600 mb-2 pb-1">Performance Gate</h3>
            <div className="flex items-center gap-2">
                <span className={`w-3 h-3 rounded-full ${meetsThreshold ? 'bg-green-500' : 'bg-red-500'}`}></span>
                <span data-testid="gate-status">Heavy Visuals: {meetsThreshold ? 'ENABLED' : 'DISABLED'}</span>
            </div>
            <div className="mt-2 text-gray-400">
                <p>Cores: {systemMetrics?.cores ?? (typeof navigator !== 'undefined' ? navigator.hardwareConcurrency : 'N/A')}</p>
                <p>Memory: {systemMetrics?.memory ?? (typeof navigator !== 'undefined' ? navigator.deviceMemory : 'N/A')} GB</p>
            </div>
        </div>
    );
};

export default GateTest;
