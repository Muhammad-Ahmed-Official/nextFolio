'use client';

import Hero from '@/components/sections/hero';
import Projects from '@/components/sections/projects';
import Experience from '@/components/sections/experience';
import Skills from '@/components/sections/skills';
import Contact from '@/components/sections/contact';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { useEffect } from 'react';
import { initGA } from '@/lib/analytics';

export default function Home() {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID) {
      initGA();
    }
  }, []);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
