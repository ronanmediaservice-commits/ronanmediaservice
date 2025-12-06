'use client';

import React from 'react';
import Link from 'next/link';
import { Facebook, Twitter, Instagram, Linkedin, Youtube } from 'lucide-react';

import { urlFor } from '@/sanity/lib/image';
import Image from 'next/image';

import { SanityImageSource } from '@sanity/image-url';

interface FooterProps {
    settings?: {
        brandName?: string;
        logo?: SanityImageSource;
        phoneNumber?: string;
        address?: string;
        email?: string;
        socialLinks?: {
            facebook?: string;
            instagram?: string;
            linkedin?: string;
            youtube?: string;
        };
    };
}

export const Footer = ({ settings }: FooterProps) => {
    return (
        <footer className="bg-background pt-24 pb-12 border-t border-border">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    {/* Column 1: Brand */}
                    <div>
                        <Link href="/" className="flex items-center gap-2 mb-6">
                            {settings?.logo && (
                                <div className="relative w-10 h-10">
                                    <Image
                                        src={urlFor(settings.logo).url()}
                                        alt={settings.brandName || 'Logo'}
                                        fill
                                        className="object-contain"
                                    />
                                </div>
                            )}
                            <span className="text-2xl font-bold font-heading tracking-tighter">
                                {settings?.brandName || 'Mediia'}<span className="text-accent">.</span>
                            </span>
                        </Link>
                        <p className="text-muted-foreground leading-relaxed mb-6">
                            A creative collective obsessed with the art of visual communication. From brand identity to cinematic production, we craft experiences that resonate.
                        </p>
                    </div>

                    {/* Column 2: Navigation */}
                    <div>
                        <h4 className="font-bold text-lg mb-6">Navigation</h4>
                        <ul className="space-y-4">
                            {[
                                { name: 'Home', href: '/' },
                                { name: 'About Us', href: '/#about' },
                                { name: 'Services', href: '/#services' },
                                { name: 'Portfolio', href: '/#portfolio' }
                            ].map((item) => (
                                <li key={item.name}>
                                    <Link href={item.href} className="text-muted-foreground hover:text-primary transition-colors">
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: Quick Links */}
                    <div>
                        <h4 className="font-bold text-lg mb-6">Quick Link</h4>
                        <ul className="space-y-4">
                            {[
                                { name: 'Contact Us', href: '/#contact' },
                                { name: 'FAQ', href: '/#faq' },

                            ].map((item) => (
                                <li key={item.name}>
                                    <Link href={item.href} className="text-muted-foreground hover:text-primary transition-colors">
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 4: Information */}
                    <div>
                        <h4 className="font-bold text-lg mb-6">Information</h4>
                        <ul className="space-y-4">
                            <li className="text-muted-foreground">{settings?.phoneNumber || '+91 8217096700'}</li>
                            <li className="text-muted-foreground">{settings?.address || 'Bangalore'}</li>
                            <li className="text-muted-foreground">{settings?.email || 'ronanmediaservice@gmail.com'}</li>
                        </ul>

                        <div className="flex gap-4 mt-8">
                            {(() => {
                                const hasSocialSettings = settings?.socialLinks && Object.values(settings.socialLinks).some(Boolean);

                                if (hasSocialSettings) {
                                    // CMS Driven
                                    return [
                                        { icon: Facebook, href: settings?.socialLinks?.facebook },
                                        { icon: Instagram, href: settings?.socialLinks?.instagram },
                                        { icon: Linkedin, href: settings?.socialLinks?.linkedin },
                                        { icon: Youtube, href: settings?.socialLinks?.youtube },
                                    ].map((item, i) => (
                                        item.href ? (
                                            <a key={i} href={item.href} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center hover:bg-accent hover:text-black transition-colors">
                                                <item.icon className="w-5 h-5" />
                                            </a>
                                        ) : null
                                    ));
                                } else {
                                    // Default / Fallback (Show all with #)
                                    return [Facebook, Instagram, Linkedin, Youtube].map((Icon, i) => (
                                        <a key={i} href="#" className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center hover:bg-accent hover:text-black transition-colors">
                                            <Icon className="w-5 h-5" />
                                        </a>
                                    ));
                                }
                            })()}
                        </div>
                    </div>
                </div>

                <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-muted-foreground">© 2025 {settings?.brandName || 'Mediia'}. All rights reserved.</p>
                    <div className="flex gap-8">
                        <Link href="/terms" className="text-sm text-muted-foreground hover:text-primary">Terms & Conditions</Link>
                        <Link href="/privacy-policy" className="text-sm text-muted-foreground hover:text-primary">Privacy Policy</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};
