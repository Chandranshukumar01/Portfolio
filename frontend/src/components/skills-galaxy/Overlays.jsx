import React from 'react';

export const TitleOverlay = () => (
    <div className="absolute top-8 left-8 z-10">
        <h2 className="text-3xl font-bold text-white mb-2">
            Skills Galaxy
        </h2>
        <p className="text-slate-400">
            Interactive 3D visualization • Drag to rotate • Click nodes to explore
        </p>
    </div>
);

export const Legend = () => (
    <div className="absolute top-8 right-8 z-10 bg-slate-900/90 backdrop-blur-sm p-4 rounded-lg border border-white/10">
        <h3 className="text-white font-semibold mb-3 text-sm">Legend</h3>
        <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-teal-500" />
                <span className="text-slate-300">Technical Skills</span>
            </div>
            <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-amber-500" />
                <span className="text-slate-300">Business Skills</span>
            </div>
        </div>
    </div>
);

export const SelectedSkillOverlay = ({ skill }) => {
    if (!skill) return null;
    return (
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 bg-slate-900/95 backdrop-blur-sm p-6 rounded-xl border border-white/10 max-w-md">
            <h3 className="text-xl font-bold text-white mb-2">{skill}</h3>
            <p className="text-slate-400 text-sm">
                Click other nodes to explore connections
            </p>
        </div>
    );
};

export const RendererBadge = ({ rendererType }) => (
    <div className="absolute top-24 left-8 z-10">
        <div className={`bg-slate-900/90 backdrop-blur-sm px-3 py-1.5 rounded-lg border ${rendererType === 'WebGPU' ? 'border-emerald-500/50' : 'border-white/10'
            }`}>
            <span className="text-xs text-slate-400">
                Renderer: <span className={`font-semibold ${rendererType === 'WebGPU' ? 'text-emerald-400' : 'text-teal-400'
                    }`}>
                    {rendererType}
                    {rendererType === 'WebGPU' && ' ⚡'}
                </span>
            </span>
        </div>
    </div>
);

export const ControlsHint = () => (
    <div className="absolute bottom-8 right-8 z-10 text-slate-500 text-sm text-right">
        <div><span aria-hidden="true">🖱️</span> Drag to orbit</div>
        <div><span aria-hidden="true">🔍</span> Scroll to zoom</div>
        <div><span aria-hidden="true">👆</span> Click nodes to select</div>
    </div>
);
