

import React from 'react';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

// Data for the service pages
const servicesData: Record<string, {
    title: string;
    subtitle: string;
    description: string;
    image: string;
    features: string[];
    benefits: { title: string; desc: string }[];
}> = {
    'video-production': {
        title: 'Video Production',
        subtitle: 'Cinematic Storytelling',
        description: 'We bring your vision to life with high-end video production. From initial concept to final color grade, our team handles every step of the process to ensure your message resonates with your audience.',
        image: 'https://images.unsplash.com/photo-1601506521937-0121a7fc2a6b?auto=format&fit=crop&q=80&w=2000',
        features: ['Commercial Ads', 'Corporate Videos', 'Documentaries', 'Music Videos', 'Social Media Reels', 'AI-Enhanced Content'],
        benefits: [
            { title: 'Cinematic Quality', desc: 'Shot on cinema cameras with professional lighting and sound.' },
            { title: 'Expert Editing', desc: 'Seamless storytelling with advanced color grading and sound design.' },
            { title: 'Creative Direction', desc: 'Unique concepts tailored to your brand identity.' }
        ]
    },
    'brand-identity': {
        title: 'Brand Identity',
        subtitle: 'Visuals That Speak',
        description: 'Your brand is more than just a logo. We create comprehensive brand identity systems that define who you are and how you connect with your audience across all touchpoints.',
        image: 'https://images.unsplash.com/photo-1634942537034-2531766767d1?auto=format&fit=crop&q=80&w=2000',
        features: ['Logo Design', 'Brand Guidelines', 'Color Palettes', 'Typography', 'Stationery Design', 'Brand Strategy'],
        benefits: [
            { title: 'Cohesive Look', desc: 'A unified visual language across all platforms.' },
            { title: 'Memorable Design', desc: 'Stand out from competitors with a unique aesthetic.' },
            { title: 'Scalable Assets', desc: 'Vector-based designs ready for any application.' }
        ]
    },
    'motion-graphics': {
        title: 'Motion Graphics',
        subtitle: 'Bringing Ideas to Life',
        description: 'Add a new dimension to your content with dynamic motion graphics. Whether it’s 2D animation, 3D modeling, or kinetic typography, we create visuals that captivate and explain.',
        image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=2000',
        features: ['2D Animation', '3D Animation', 'Explainer Videos', 'Title Sequences', 'Logo Reveals', 'UI Animation'],
        benefits: [
            { title: 'Engaging Content', desc: 'Keep viewers watching longer with dynamic visuals.' },
            { title: 'Clear Communication', desc: 'Simplify complex ideas through visual storytelling.' },
            { title: 'Modern Aesthetic', desc: 'Cutting-edge techniques that look fresh and professional.' }
        ]
    },
    'photography': {
        title: 'Photography',
        subtitle: 'Capturing Moments',
        description: 'Professional photography that elevates your brand. We specialize in capturing authentic moments, stunning products, and compelling portraits that tell your story.',
        image: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?auto=format&fit=crop&q=80&w=2000',
        features: ['Product Photography', 'Event Coverage', 'Portrait Sessions', 'Lifestyle Shoots', 'Architectural', 'Fashion'],
        benefits: [
            { title: 'High Resolution', desc: 'Crystal clear images suitable for print and digital.' },
            { title: 'Professional Lighting', desc: 'Studio and on-location lighting setups for perfect results.' },
            { title: 'Retouching', desc: 'Expert post-processing to ensure every image looks its best.' }
        ]
    }
};

import { client } from '@/sanity/lib/client';
import { SITE_SETTINGS_QUERY } from '@/sanity/lib/queries';
import { Metadata } from 'next';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const service = servicesData[slug];

    if (!service) {
        return {
            title: 'Service Not Found',
        };
    }

    return {
        title: `${service.title} | Mediia`,
        description: service.description,
    };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const service = servicesData[slug];
    const settings = await client.fetch(SITE_SETTINGS_QUERY);

    if (!service) {
        return notFound();
    }

    return (
        <main className="bg-background min-h-screen">
            <Navbar settings={settings} />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 px-6 overflow-hidden">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div>
                        <span className="text-accent font-medium tracking-wider uppercase text-sm mb-2 block">
                            {service.subtitle}
                        </span>
                        <h1 className="text-5xl md:text-7xl font-bold font-heading mb-6">
                            {service.title}
                        </h1>
                        <p className="text-muted-foreground text-lg md:text-xl mb-8 leading-relaxed max-w-lg">
                            {service.description}
                        </p>
                        <div className="flex gap-4">
                            <Link href="/#contact">
                                <Button size="lg" className="group">
                                    Start Project
                                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                </Button>
                            </Link>
                            <Link href="/#contact">
                                <Button variant="outline" size="lg">Contact Us</Button>
                            </Link>
                        </div>
                    </div>

                    <div className="relative rounded-[40px] overflow-hidden aspect-video shadow-2xl">
                        <Image
                            src={service.image}
                            alt={service.title}
                            fill
                            className="object-cover"
                            priority
                            unoptimized
                        />
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 bg-secondary/30">
                <div className="max-w-7xl mx-auto px-6 md:px-12">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold font-heading mb-4">What We Offer</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Tailored solutions to meet your specific needs.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {service.features.map((feature, index) => (
                            <div key={index} className="bg-background p-6 rounded-2xl border border-border flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                                    <CheckCircle2 className="w-5 h-5" />
                                </div>
                                <span className="font-medium">{feature}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="py-20 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {service.benefits.map((benefit, index) => (
                            <div key={index} className="p-8 rounded-3xl bg-primary text-white">
                                <h3 className="text-xl font-bold mb-4 text-accent">{benefit.title}</h3>
                                <p className="text-white/70 leading-relaxed">{benefit.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer settings={settings} />
        </main>
    );
}
