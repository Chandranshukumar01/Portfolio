import React from 'react';
import { Link } from 'react-router-dom';
import GatedLottie from './GatedLottie';
import { ArrowRight } from 'lucide-react';

const PathwayCard = ({ title, description, path, lottieSrc, metaphor, buttonText }) => {
    return (
        <div className="group bg-slate-900 border border-slate-800 rounded-2xl p-6 transition-all hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/5 flex flex-col h-full">
            <div className="mb-6 overflow-hidden rounded-xl bg-slate-950">
                <GatedLottie
                    src={lottieSrc}
                    metaphor={metaphor}
                    className="aspect-video w-full transition-transform duration-500 group-hover:scale-105"
                />
            </div>

            <h3 className="text-2xl font-bold text-white mb-3 flex items-center gap-2">
                {title}
            </h3>

            <p className="text-gray-400 mb-8 leading-relaxed flex-grow">
                {description}
            </p>

            <Link
                to={path}
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full font-semibold transition-transform hover:scale-105 active:scale-95 self-start"
            >
                {buttonText}
                <ArrowRight className="w-4 h-4" />
            </Link>
        </div>
    );
};

export default PathwayCard;
