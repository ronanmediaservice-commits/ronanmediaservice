import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

import { client } from '@/sanity/lib/client';
import { SITE_SETTINGS_QUERY } from '@/sanity/lib/queries';

export default async function TermsPage() {
    const settings = await client.fetch(SITE_SETTINGS_QUERY);

    return (
        <main className="min-h-screen bg-background text-foreground">
            <Navbar settings={settings} />

            <section className="pt-32 pb-24 px-6 md:px-12 max-w-4xl mx-auto">
                <span className="text-accent font-medium tracking-wider uppercase text-sm mb-4 block">
                    Legal
                </span>
                <h1 className="text-4xl md:text-6xl font-bold font-heading mb-8">
                    Terms & Conditions
                </h1>

                <div className="prose prose-lg dark:prose-invert max-w-none space-y-8 leading-relaxed text-foreground">
                    <p className="text-xl text-foreground font-medium">Last Updated: January 2026</p>

                    <section>
                        <h2 className="text-2xl font-bold text-foreground mb-4">1. Agreement to Terms</h2>
                        <p>
                            By accessing our website and using our services, you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, you may not use our services.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-foreground mb-4">2. Services</h2>
                        <p>
                            Mediia provides photography, videography, brand identity, and motion graphics services. Detailed scope of work, deliverables, and timelines will be defined in individual service agreements or contracts signed with clients.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-foreground mb-4">3. Intellectual Property</h2>
                        <p className="mb-3">Unless otherwise stated in a specific client contract:</p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li><strong className="text-foreground">Client Content:</strong> You retain all rights to the raw assets and materials you provide to us.</li>
                            <li><strong className="text-foreground">Deliverables:</strong> Upon full payment, we grant you a perpetual, non-exclusive, worldwide license to use the final deliverables for your business purposes.</li>
                            <li><strong className="text-foreground">Agency Rights:</strong> Mediia retains the right to use the work created for self-promotion, including in our portfolio and social media, unless a non-disclosure agreement (NDA) is signed.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-foreground mb-4">4. Payment Terms</h2>
                        <p>
                            A non-refundable deposit is typically required to book our services. The remaining balance is due upon project completion or as per the milestones outlined in the service agreement. Late payments may incur additional fees.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-foreground mb-4">5. Revisions and Modifications</h2>
                        <p>
                            Our standard packages include a set number of revision rounds. Additional revisions beyond the agreed scope will be billed at our standard hourly rate.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-foreground mb-4">6. Liability</h2>
                        <p>
                            Mediia will not be liable for any indirect, special, or consequential damages arising out of or in connection with the use of our services. Our total liability shall not exceed the amount paid by you for the specific service in question.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-foreground mb-4">7. Contact Us</h2>
                        <p>
                            If you have any questions about these Terms, please contact us at <a href="mailto:ronanmediaservice@gmail.com" className="text-accent hover:underline">ronanmediaservice@gmail.com</a>.
                        </p>
                    </section>
                </div>
            </section>

            <Footer settings={settings} />
        </main>
    );
}
