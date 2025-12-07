import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

import { client } from '@/sanity/lib/client';
import { SITE_SETTINGS_QUERY } from '@/sanity/lib/queries';

export default async function PrivacyPolicyPage() {
    const settings = await client.fetch(SITE_SETTINGS_QUERY);

    return (
        <main className="min-h-screen bg-background text-foreground">
            <Navbar settings={settings} />

            <section className="pt-32 pb-24 px-6 md:px-12 max-w-4xl mx-auto">
                <span className="text-accent font-medium tracking-wider uppercase text-sm mb-4 block">
                    Legal
                </span>
                <h1 className="text-4xl md:text-6xl font-bold font-heading mb-8">
                    Privacy Policy
                </h1>

                <div className="prose prose-lg dark:prose-invert max-w-none space-y-8 leading-relaxed text-foreground">
                    <p className="text-xl text-foreground font-medium">Last Updated: January 2026</p>

                    <p>
                        At Mediia, we respect your privacy and are committed to protecting the personal information you share with us. This policy outlines how we collect, use, and safeguard your data.
                    </p>

                    <section>
                        <h2 className="text-2xl font-bold text-foreground mb-4">1. Information We Collect</h2>
                        <ul className="list-disc pl-6 space-y-2">
                            <li><strong className="text-foreground">Personal Information:</strong> Name, email address, phone number, and company name when you fill out our contact forms or inquire about services.</li>
                            <li><strong className="text-foreground">Usage Data:</strong> Information on how you access and use our website, including device type, browser version, and pages visited (via cookies).</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-foreground mb-4">2. How We Use Your Information</h2>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>To provide and manage our services.</li>
                            <li>To communicate with you regarding your inquiries, projects, and updates.</li>
                            <li>To improve our website functionality and user experience.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-foreground mb-4">3. Data Sharing</h2>
                        <p>
                            We do not sell or rent your personal information to third parties. We may share data with trusted third-party service providers (e.g., hosting, analytics) who assist us in operating our website, strictly for those purposes.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-foreground mb-4">4. Your Rights</h2>
                        <p>
                            You have the right to access, correct, or request deletion of your personal data. If you wish to exercise these rights, please contact us.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-foreground mb-4">5. Cookies</h2>
                        <p>
                            We use cookies to enhance your browsing experience. You can choose to disable cookies through your browser settings, though this may affect some website features.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-foreground mb-4">6. Contact Us</h2>
                        <p>
                            If you have questions about this Privacy Policy, please contact us at <a href="mailto:ronanmediaservice@gmail.com" className="text-accent hover:underline">ronanmediaservice@gmail.com</a>.
                        </p>
                    </section>
                </div>
            </section>

            <Footer settings={settings} />
        </main>
    );
}
