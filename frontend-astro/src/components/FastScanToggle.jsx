import React, { useEffect, useState } from 'react';
import { useStore } from '@nanostores/react';
import { $fastScanMode, toggleFastScan } from '../store/fastScanStore';
import { Zap, ZapOff } from 'lucide-react';
import { Button } from './ui/button';
import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "./ui/tooltip";

/**
 * FastScanToggle - UI component to toggle Fast Scan Mode.
 * Positions itself fixed or can be used in a header.
 */
const FastScanToggle = ({ className = "" }) => {
    const isFastScan = useStore($fastScanMode);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <TooltipProvider>
            <Tooltip>
                <TooltipTrigger asChild>
                    <Button
                        variant={isFastScan ? "default" : "outline"}
                        size="sm"
                        onClick={toggleFastScan}
                        className={`gap-2 rounded-full transition-all duration-300 ${isFastScan
                            ? "bg-amber-500 hover:bg-amber-600 text-white border-amber-600 shadow-lg shadow-amber-500/20"
                            : "hover:border-amber-400 hover:text-amber-600"
                            } ${className}`}
                    >
                        {isFastScan ? (
                            <>
                                <Zap size={16} className="fill-current" />
                                <span className="hidden sm:inline">Fast Scan ON</span>
                            </>
                        ) : (
                            <>
                                <ZapOff size={16} />
                                <span className="hidden sm:inline">Fast Scan</span>
                            </>
                        )}
                    </Button>
                </TooltipTrigger>
                <TooltipContent side="bottom" className="max-w-[200px] text-xs">
                    {isFastScan
                        ? "Switch to the full experience with animations."
                        : "High-density mode. Disables animations for quick scanning."}
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    );
};

export default FastScanToggle;
