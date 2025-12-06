'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
    {
        id: 1,
        name: 'Ryan Gose',
        role: 'CEO, TechFlow',
        image: 'https://i.pravatar.cc/150?img=11',
        text: 'Working with them felt like collaborating with a friend. The energy, the direction, the final shots, absolutely stunning!',
        rating: 5
    },
    {
        id: 2,
        name: 'Sarah Jenkins',
        role: 'Marketing Director',
        image: 'https://i.pravatar.cc/150?img=5',
        text: 'We felt so comfortable during the shoot, and the results were stunning! Highly recommended for any brand.',
        rating: 5
    },
    {
        id: 3,
        name: 'Michael Chen',
        role: 'Architect',
        image: 'https://i.pravatar.cc/150?img=3',
        text: 'They captured the essence of our designs perfectly. The attention to detail is unmatched.',
        rating: 5
    }
];

export const Testimonials = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % testimonials.length);
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

    return (
        <section className="py-24 bg-primary text-white overflow-hidden relative">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="text-center mb-16">
                    <h2 className="text-5xl md:text-6xl font-bold font-heading">
                        Words from Clients
                    </h2>
                </div>

                <div className="relative max-w-4xl mx-auto">
                    <div className="flex items-center justify-between absolute top-1/2 -translate-y-1/2 w-full z-10 -left-4 md:-left-12 pr-8 md:pr-0 w-[calc(100%+2rem)] md:w-[calc(100%+6rem)] pointer-events-none">
                        <button onClick={prev} className="pointer-events-auto p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors backdrop-blur-sm">
                            <ChevronLeft className="w-6 h-6" />
                        </button>
                        <button onClick={next} className="pointer-events-auto p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors backdrop-blur-sm">
                            <ChevronRight className="w-6 h-6" />
                        </button>
                    </div>

                    <div className="overflow-hidden py-10">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentIndex}
                                initial={{ opacity: 0, x: 100 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -100 }}
                                transition={{ duration: 0.5 }}
                                className="bg-white/5 border border-white/10 rounded-[30px] p-8 md:p-12 backdrop-blur-md"
                            >
                                <div className="flex flex-col md:flex-row gap-8 items-center">
                                    <div className="relative w-24 h-24 md:w-32 md:h-32 flex-shrink-0">
                                        <Image
                                            src={testimonials[currentIndex].image}
                                            alt={testimonials[currentIndex].name}
                                            fill
                                            className="object-cover rounded-full border-4 border-white/10"
                                        />
                                    </div>
                                    <div className="text-center md:text-left">
                                        <div className="flex justify-center md:justify-start gap-1 text-accent mb-4">
                                            {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                                                <Star key={i} className="w-5 h-5 fill-current" />
                                            ))}
                                        </div>
                                        <p className="text-xl md:text-2xl font-medium leading-relaxed mb-6">
                                            &quot;{testimonials[currentIndex].text}&quot;
                                        </p>
                                        <div>
                                            <h4 className="text-lg font-bold">{testimonials[currentIndex].name}</h4>
                                            <p className="text-white/50">{testimonials[currentIndex].role}</p>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
};
