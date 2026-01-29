import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Ghost, Home, ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/button';

const NotFound = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4">
            <div className="relative mb-8">
                <div className="absolute inset-0 bg-teal-500 blur-3xl opacity-20 rounded-full animate-pulse" />
                <Ghost className="w-24 h-24 text-slate-300 relative z-10" />
            </div>

            <h1 className="text-6xl font-bold text-slate-900 dark:text-white mb-4">404</h1>
            <h2 className="text-2xl font-semibold text-slate-700 dark:text-slate-300 mb-4">Page Not Found</h2>

            <p className="text-slate-300 max-w-md mb-8">
                The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
            </p>

            <div className="flex gap-4">
                <Link to="/">
                    <Button className="bg-teal-700 hover:bg-teal-800 text-white gap-2">
                        <Home className="w-4 h-4" />
                        Go Home
                    </Button>
                </Link>

                <Button variant="outline" onClick={() => navigate(-1)} className="gap-2">
                    <ArrowLeft className="w-4 h-4" />
                    Go Back
                </Button>
            </div>
        </div>
    );
};

export default NotFound;
