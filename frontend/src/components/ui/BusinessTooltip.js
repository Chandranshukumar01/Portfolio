import React from 'react';
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip";
import { Info } from 'lucide-react';

const BusinessTooltip = ({ term, definition, children }) => {
    return (
        <TooltipProvider>
            <Tooltip delayDuration={300}>
                <TooltipTrigger asChild>
                    <span className="inline-flex items-center gap-1 cursor-help border-b border-dotted border-gray-400 hover:border-primary transition-colors">
                        {children || term}
                        <Info className="w-3 h-3 opacity-50" />
                    </span>
                </TooltipTrigger>
                <TooltipContent className="max-w-xs bg-slate-900 text-white p-3 border-slate-800">
                    <p className="font-semibold text-sm mb-1 text-primary">{term}</p>
                    <p className="text-xs leading-relaxed text-gray-300">{definition}</p>
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    );
};

export default BusinessTooltip;
