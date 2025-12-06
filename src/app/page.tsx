import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Portfolio } from "@/components/sections/Portfolio";
import { FAQ } from "@/components/sections/FAQ";


import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/layout/Footer";
import { client } from "@/sanity/lib/client";
import { PROJECTS_QUERY, FAQS_QUERY, SITE_SETTINGS_QUERY } from "@/sanity/lib/queries";

export const revalidate = 60; // Revalidate every 60 seconds

export default async function Home() {
  const projects = await client.fetch(PROJECTS_QUERY);
  const faqs = await client.fetch(FAQS_QUERY);
  const settings = await client.fetch(SITE_SETTINGS_QUERY);

  return (
    <main className="min-h-screen bg-background text-foreground overflow-hidden">
      <Navbar settings={settings} />
      <Hero />
      <About />
      <Services />
      <Portfolio projects={projects} />
      <FAQ faqs={faqs} />


      <Contact settings={settings} />
      <Footer settings={settings} />
    </main>
  );
}
