import React, { use, Suspense } from 'react';
import { Card, CardContent } from './ui/card';
import { Quote } from 'lucide-react';
import OptimizedImage from './OptimizedImage';
import { testimonials as staticTestimonials } from '../data/mock';

// Simulate async data fetching
const testimonialsPromise = new Promise((resolve) => {
    setTimeout(() => {
        resolve(staticTestimonials);
    }, 1000); // Artificial delay to show Suspense
});

const TestimonialsList = () => {
    // React 19: use() hooks handles the promise unwrapping and Suspense triggering
    const testimonials = use(testimonialsPromise);

    return (
        <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
                <Card key={testimonial.id} className="bg-slate-800 border-slate-700">
                    <CardContent className="p-6">
                        <Quote className="w-8 h-8 text-teal-500 mb-4" />
                        <p className="text-slate-300 text-sm mb-6 leading-relaxed">
                            &ldquo;{testimonial.quote}&rdquo;
                        </p>
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-full overflow-hidden">
                                <OptimizedImage
                                    src={testimonial.image}
                                    alt={testimonial.author}
                                    width={48}
                                    height={48}
                                    client:visible
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div>
                                <p className="font-semibold text-white">{testimonial.author}</p>
                                <p className="text-sm text-slate-400">{testimonial.title}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
};

const Testimonials = () => {
    return (
        <Suspense fallback={
            <div className="grid md:grid-cols-3 gap-6">
                {[1, 2, 3].map((i) => (
                    <Card key={i} className="bg-slate-800 border-slate-700 h-64 animate-pulse">
                        <CardContent className="p-6">
                            <div className="h-8 w-8 bg-slate-700 rounded mb-4"></div>
                            <div className="h-20 bg-slate-700 rounded mb-6"></div>
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-full bg-slate-700"></div>
                                <div>
                                    <div className="h-4 w-24 bg-slate-700 rounded mb-2"></div>
                                    <div className="h-3 w-16 bg-slate-700 rounded"></div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        }>
            <TestimonialsList />
        </Suspense>
    );
};

export default Testimonials;
