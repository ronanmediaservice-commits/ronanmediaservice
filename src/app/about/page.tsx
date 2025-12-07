import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/Button';
import { ArrowRight, Zap, Target, Heart } from 'lucide-react';

import { client } from '@/sanity/lib/client';
import { SITE_SETTINGS_QUERY } from '@/sanity/lib/queries';

export default async function AboutPage() {
    const settings = await client.fetch(SITE_SETTINGS_QUERY);

    return (
        <main className="min-h-screen bg-background text-foreground">
            <Navbar settings={settings} />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 px-6 overflow-hidden">
                <div className="max-w-7xl mx-auto text-center">
                    <span className="text-accent font-medium tracking-wider uppercase text-sm mb-4 block">
                        Our Story
                    </span>
                    <h1 className="text-5xl md:text-7xl font-bold font-heading mb-8 leading-tight">
                        Redefining the Art of <br />
                        <span className="text-muted/50">Visual Storytelling</span>
                    </h1>
                    <p className="text-muted-foreground text-xl max-w-2xl mx-auto leading-relaxed">
                        We are more than just a media agency. We are architects of emotion, crafting visual experiences that transcend the ordinary and leave a lasting mark on the world.
                    </p>
                </div>

                {/* Hero Image */}
                <div className="mt-16 relative w-full h-[50vh] md:h-[70vh] rounded-[40px] overflow-hidden">
                    <Image
                        src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2000&auto=format&fit=crop"
                        alt="Mediia Team at work"
                        fill
                        className="object-cover"
                        priority
                    />
                    <div className="absolute inset-0 bg-black/20" />
                </div>
            </section>

            {/* The Narrative Section */}
            <section className="py-24 px-6 bg-secondary/20">
                <div className="max-w-4xl mx-auto space-y-12">
                    <div className="space-y-6">
                        <h2 className="text-3xl md:text-4xl font-bold font-heading">The Genesis</h2>
                        <p className="text-lg leading-relaxed text-muted-foreground">
                            It began with a simple belief: that every brand, every individual, and every idea has a story waiting to be told. Founded in 2026, Mediia emerged from the convergence of cinema, technology, and design. We didn&apos;t just want to take photos or shoot videos; we wanted to capture the essence of a moment.
                        </p>
                        <p className="text-lg leading-relaxed text-muted-foreground">
                            What started as a small passionate team in a garage studio has now evolved into a premier global agency. We&apos;ve weathered the shifts in digital trends, always staying ahead of the curve, embracing new technologies like AI and VR while staying true to the timeless principles of composition and lighting.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div className="relative aspect-square rounded-3xl overflow-hidden">
                            <Image
                                src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=1000"
                                alt="Brainstorming session"
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div className="space-y-6">
                            <h2 className="text-3xl md:text-4xl font-bold font-heading">Our Philosophy</h2>
                            <p className="text-lg leading-relaxed text-muted-foreground">
                                We believe in &ldquo;Visual Alchemy&rdquo;—the process of transforming raw concepts into golden masterpieces. We don&apos;t just document; we interpret. Our approach is deeply collaborative, ensuring that your voice is amplified through our lens.
                            </p>
                            <p className="text-lg leading-relaxed text-muted-foreground">
                                Perfection is not our goal; connection is. We strive to create content that stops the scroll, evokes emotion, and drives action.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="py-24 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold font-heading mb-4">Our Core Values</h2>
                        <p className="text-muted-foreground">The pillars that define our work and culture.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: Zap,
                                title: "Innovation",
                                desc: "We constantly push boundaries, exploring new techniques and technologies to keep your content fresh and futuristic."
                            },
                            {
                                icon: Heart,
                                title: "Passion",
                                desc: "We love what we do, and it shows. Every frame is crafted with care, dedication, and an unyielding commitment to quality."
                            },
                            {
                                icon: Target,
                                title: "Impact",
                                desc: "We focus on results. Beautiful visuals are meaningless if they don't achieve your goals. We design for impact."
                            }
                        ].map((item, idx) => (
                            <div key={idx} className="bg-primary p-8 rounded-3xl text-white group hover:scale-105 transition-transform duration-300">
                                <div className="w-14 h-14 bg-white/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-black transition-colors">
                                    <item.icon className="w-7 h-7" />
                                </div>
                                <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                                <p className="text-white/70 leading-relaxed">
                                    {item.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>



            {/* CTA */}
            <section className="py-24 px-6 text-center">
                <div className="max-w-3xl mx-auto space-y-8">
                    <h2 className="text-4xl md:text-5xl font-bold font-heading">Ready to write your story?</h2>
                    <p className="text-xl text-muted-foreground">Let&apos;s collaborate and create something extraordinary together.</p>
                    <Link href="/#contact">
                        <Button size="lg" className="group">
                            Start a Project
                            <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </Link>
                </div>
            </section>

            <Footer settings={settings} />
        </main>
    );
}
