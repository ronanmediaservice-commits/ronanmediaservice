'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Camera, Briefcase, Heart, Coffee, ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

const services = [
    {
        slug: 'video-production',
        icon: Camera,
        title: 'Video Production',
        desc: 'From concept to final cut, we handle every aspect of video production with cinematic quality.',
        items: ['Commercial Ads', 'Corporate Videos', 'Documentaries', 'Music Videos']
    },
    {
        slug: 'brand-identity',
        icon: Briefcase,
        title: 'Brand Identity',
        desc: 'Create a lasting impression with cohesive brand visuals that tell your unique story.',
        items: ['Logo Design', 'Brand Guidelines', 'Color Palettes', 'Typography']
    },
    {
        slug: 'motion-graphics',
        icon: Heart,
        title: 'Motion Graphics',
        desc: 'Bring your ideas to life with stunning animations and motion design that captivate viewers.',
        items: ['2D Animation', '3D Animation', 'Explainer Videos', 'Title Sequences']
    },
    {
        slug: 'photography',
        icon: Coffee,
        title: 'Photography',
        desc: 'Professional photography services that capture moments and elevate your visual content.',
        items: ['Product Photography', 'Event Coverage', 'Portrait Sessions', 'Lifestyle Shoots']
    },
];

export const Services = () => {
    return (
        <section id="services" className="py-24 bg-primary text-white relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="text-center mb-16">
                    <span className="text-accent font-medium tracking-wider uppercase text-sm mb-2 block">
                        Our Expertise
                    </span>
                    <h2 className="text-5xl md:text-6xl font-bold font-heading">
                        Production Services
                    </h2>
                    <p className="text-white/60 mt-4 max-w-2xl mx-auto">
                        Comprehensive creative solutions for your brand.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative p-8 rounded-[30px] border border-white/10 bg-white/5 hover:bg-white/10 transition-all duration-500 hover:-translate-y-2 overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity">
                                <ArrowUpRight className="w-6 h-6 text-accent" />
                            </div>

                            <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-black transition-colors">
                                <service.icon className="w-6 h-6" />
                            </div>

                            <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                            <p className="text-white/60 mb-6">{service.desc}</p>

                            <ul className="space-y-2 mb-8">
                                {service.items.map((item, i) => (
                                    <li key={i} className="flex items-center text-sm text-white/80">
                                        <span className="w-1.5 h-1.5 rounded-full bg-accent mr-2" />
                                        {item}
                                    </li>
                                ))}
                            </ul>

                            <Link href={`/services/${service.slug}`} className="w-full block">
                                <Button variant="outline" className="w-full border-white/20 text-white hover:bg-white hover:text-black group-hover:border-accent group-hover:bg-accent group-hover:text-black">
                                    Learn More
                                </Button>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
