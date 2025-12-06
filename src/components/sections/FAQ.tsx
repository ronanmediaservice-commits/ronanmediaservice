'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

interface FAQItem {
    _id: string;
    question: string;
    answer: string;
}

interface FAQProps {
    faqs: FAQItem[];
}

export const FAQ = ({ faqs = [] }: FAQProps) => {
    const [activeIndex, setActiveIndex] = useState<number | null>(0);

    // Use passed faqs or empty array
    const safeFaqs = faqs || [];

    return (
        <section id="faq" className="py-24 bg-background">
            <div className="max-w-3xl mx-auto px-6 md:px-12">
                <div className="text-center mb-16">
                    <h2 className="text-5xl md:text-6xl font-bold font-heading mb-4">
                        Questions & Answers
                    </h2>
                    <p className="text-muted-foreground">Everything you need to know about our process.</p>
                </div>

                <div className="space-y-4">
                    {safeFaqs.map((faq, index) => (
                        <div
                            key={faq._id || index}
                            className="border border-border rounded-2xl overflow-hidden bg-secondary/20"
                        >
                            <button
                                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                                className="w-full flex items-center justify-between p-6 text-left"
                            >
                                <span className="text-lg font-medium">{faq.question}</span>
                                <span className="p-2 bg-white rounded-full shadow-sm">
                                    {activeIndex === index ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                                </span>
                            </button>
                            <AnimatePresence>
                                {activeIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <div className="p-6 pt-0 text-muted-foreground leading-relaxed">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
