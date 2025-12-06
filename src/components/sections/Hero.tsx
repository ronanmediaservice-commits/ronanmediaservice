'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Play } from 'lucide-react';

export const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-background">
            <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                {/* Left: Image (Cinematic) */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="relative z-20 order-2 lg:order-1"
                >
                    <div className="relative rounded-[40px] overflow-hidden shadow-2xl aspect-[4/5] max-w-md mx-auto lg:mx-0 group">
                        <Image
                            src="https://images.unsplash.com/photo-1605647540924-852290f6b0d5?q=80&w=1000&auto=format&fit=crop"
                            alt="Filmmaker with Camera"
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                            priority
                            unoptimized
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />



                        {/* Floating elements */}
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                            className="absolute top-10 right-10 w-20 h-20 bg-accent/20 backdrop-blur-md rounded-full border border-white/20"
                        />
                    </div>
                </motion.div>

                {/* Right: Content */}
                <div className="flex flex-col gap-8 relative z-20 order-1 lg:order-2">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <span className="text-accent font-medium tracking-wider uppercase text-sm mb-2 block">
                            Premium Media Agency
                        </span>
                        <h1 className="text-6xl md:text-8xl font-bold font-heading leading-[1.1] mb-6">
                            Crafting Your <br />
                            <span className="text-muted/50">Visual</span> Legacy
                        </h1>
                        <p className="text-muted-foreground text-lg md:text-xl max-w-lg mb-8 leading-relaxed">
                            We are a full-service creative agency specializing in Video Production, Brand Identity, Motion Graphics, and Photography. We bring your vision to life with cinematic quality and strategic design.
                        </p>

                        <div className="flex flex-wrap items-center gap-4">
                            <Link href="#contact">
                                <Button size="lg" className="group">
                                    Start Project
                                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                </Button>
                            </Link>
                            <Link href="#portfolio">
                                <Button variant="outline" size="lg">View Showreel</Button>
                            </Link>
                        </div>
                    </motion.div>


                </div>
            </div>

            {/* Background Elements */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-secondary/20 to-transparent -z-0 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background to-transparent z-10" />
        </section>
    );
};
