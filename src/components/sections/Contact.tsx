'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { submitContactForm } from '@/app/actions';

interface ContactProps {
    settings?: {
        phoneNumber?: string;
        address?: string;
        email?: string;
        googleMapsEmbedUrl?: string;
    };
}

export const Contact = ({ settings }: ContactProps) => {
    const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setFormState('submitting');

        const formData = new FormData(e.currentTarget);
        const result = await submitContactForm(formData);

        if (result.success) {
            setFormState('success');
            // Reset form after 3 seconds
            setTimeout(() => setFormState('idle'), 3000);
            (e.target as HTMLFormElement).reset();
        } else {
            setFormState('idle');
            alert(result.message);
        }
    };

    return (
        <section id="contact" className="py-24 bg-primary text-white relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute -top-[20%] -right-[10%] w-[500px] h-[500px] bg-accent/10 rounded-full blur-[100px]" />
                <div className="absolute bottom-[10%] left-[10%] w-[300px] h-[300px] bg-blue-500/10 rounded-full blur-[100px]" />
            </div>

            <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                    {/* Contact Info */}
                    <div>
                        <span className="text-accent font-medium tracking-wider uppercase text-sm mb-2 block">
                            Get in Touch
                        </span>
                        <h2 className="text-5xl md:text-6xl font-bold font-heading mb-8">
                            Let's Create Something <br />
                            <span className="text-white/50">Extraordinary.</span>
                        </h2>
                        <p className="text-white/60 text-lg mb-12 max-w-md">
                            Ready to bring your vision to life? We're here to help you tell your story through cinematic video and photography.
                        </p>

                        <div className="space-y-8">
                            <div className="flex items-start gap-6 group">
                                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-accent group-hover:text-black transition-all duration-300">
                                    <Mail className="w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold mb-1">Email Us</h4>
                                    <p className="text-white/60">{settings?.email || 'ronanmediaservice@gmail.com'}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-6 group">
                                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-accent group-hover:text-black transition-all duration-300">
                                    <Phone className="w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold mb-1">Call Us</h4>
                                    <p className="text-white/60">{settings?.phoneNumber || '+91 8217096700'}</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-6 group">
                                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-accent group-hover:text-black transition-all duration-300">
                                    <MapPin className="w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="text-lg font-bold mb-1">Visit Us</h4>
                                    <p className="text-white/60">{settings?.address || 'Bangalore'}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white/5 border border-white/10 rounded-[30px] p-8 md:p-12">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-white/80 ml-1">First Name</label>
                                    <Input name="firstName" placeholder="John" required />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-white/80 ml-1">Last Name</label>
                                    <Input name="lastName" placeholder="Doe" required />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-white/80 ml-1">Email</label>
                                <Input name="email" type="email" placeholder="john@example.com" required />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-white/80 ml-1">Subject</label>
                                <Input name="subject" placeholder="Project Inquiry" required />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-white/80 ml-1">Message</label>
                                <Textarea name="message" placeholder="Tell us about your project..." className="min-h-[150px]" required />
                            </div>

                            <Button
                                type="submit"
                                variant="primary"
                                className="w-full bg-white text-black hover:bg-accent hover:text-black h-12 text-base"
                                disabled={formState === 'submitting' || formState === 'success'}
                            >
                                {formState === 'submitting' ? (
                                    'Sending...'
                                ) : formState === 'success' ? (
                                    'Message Sent!'
                                ) : (
                                    <span className="flex items-center gap-2">
                                        Send Message <Send className="w-4 h-4" />
                                    </span>
                                )}
                            </Button>
                        </form>
                    </div>
                </div>

                {/* Map Section */}
                {settings?.googleMapsEmbedUrl && (() => {
                    let embedUrl = settings.googleMapsEmbedUrl;
                    const isIframe = embedUrl.includes('<iframe');

                    if (isIframe) {
                        // Extract src using a more robust regex (handles single/double quotes)
                        const match = embedUrl.match(/src=["']([^"']+)["']/);
                        if (match && match[1]) {
                            embedUrl = match[1];
                        }
                    }

                    return (
                        <div className="mt-16 w-full h-[400px] rounded-[30px] overflow-hidden border border-white/10 bg-white/5 relative z-10">
                            <iframe
                                src={embedUrl}
                                width="100%"
                                height="100%"
                                style={{ border: 0, filter: 'grayscale(100%) invert(92%) contrast(83%)' }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                className="w-full h-full"
                            />
                        </div>
                    );
                })()}
            </div>
        </section>
    );
};
