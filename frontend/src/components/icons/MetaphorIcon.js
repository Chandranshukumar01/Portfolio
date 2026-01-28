import React from 'react';
import { TrendingUp, Zap, Shield, Users, Layers, Globe, Code, Database, Server } from 'lucide-react';
import { cn } from '@/lib/utils';

const ICON_MAP = {
    // Business Metaphors
    scale: TrendingUp,
    speed: Zap,
    security: Shield,
    collaboration: Users,
    architecture: Layers,
    global: Globe,

    // Technical Fallbacks (if needed)
    code: Code,
    database: Database,
    server: Server,
};

const MetaphorIcon = ({ metaphor, className, ...props }) => {
    const IconComponent = ICON_MAP[metaphor.toLowerCase()] || Code; // Default to Code if not found

    return (
        <IconComponent
            className={cn("w-6 h-6 text-primary", className)}
            {...props}
            aria-label={`Icon representing ${metaphor}`}
        />
    );
};

export default MetaphorIcon;
