'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';

export const About = () => {
    return (
        <section id="about" className="py-24 relative overflow-hidden bg-background">
            <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                {/* Left: Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="text-accent font-medium tracking-wider uppercase text-sm mb-2 block">
                        About Us
                    </span>
                    <h2 className="text-5xl md:text-6xl font-bold font-heading mb-6">
                        Where Vision <br />
                        Meets <span className="text-muted/50">Reality</span>
                    </h2>
                    <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                        We are a collective of creatives, designers, and storytellers obsessed with the art of visual communication. From brand identity to cinematic video, we craft experiences that resonate and inspire.
                    </p>

                    <Link href="/about">
                        <Button>Read More</Button>
                    </Link>
                </motion.div>

                {/* Right: Image */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="relative"
                >
                    <div className="relative rounded-[40px] overflow-hidden aspect-square">
                        <Image
                            src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=2000&auto=format&fit=crop"
                            alt="About Us"
                            fill
                            className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    </div>

                    {/* Floating Card */}
                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="absolute -bottom-6 left-4 right-4 md:-bottom-10 md:-left-10 md:right-auto bg-white p-4 md:p-6 rounded-2xl md:rounded-3xl shadow-xl max-w-xs md:max-w-sm"
                    >
                        <p className="text-black font-medium text-base md:text-lg">&ldquo;Cinema is a matter of what&apos;s in the frame and what&apos;s out.&rdquo;</p>
                        <p className="text-muted-foreground text-xs md:text-sm mt-2">- Martin Scorsese</p>
                    </motion.div>
                </motion.div>
            </div>

            {/* Background Silhouette (Abstract) */}
            <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-secondary/10 to-transparent -z-10" />
        </section>
    );
};
