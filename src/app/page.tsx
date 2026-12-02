import React from 'react';
import dynamic from 'next/dynamic';
import { Hero } from '@/components/sections/Hero';
import { Navbar } from '@/components/Navbar';

const About = dynamic(() => import('@/components/sections/About').then((m) => m.About));
const Skills = dynamic(() => import('@/components/sections/Skills').then((m) => m.Skills));
const Experience = dynamic(() => import('@/components/sections/Experience').then((m) => m.Experience));
const Projects = dynamic(() => import('@/components/sections/Projects').then((m) => m.Projects));
const Education = dynamic(() => import('@/components/sections/Education').then((m) => m.Education));
const Contact = dynamic(() => import('@/components/sections/Contact').then((m) => m.Contact));
const Footer = dynamic(() => import('@/components/sections/Footer').then((m) => m.Footer));

export default function HomePage() {
  return (
    <div className="min-h-screen relative overflow-x-hidden flex flex-col justify-between">
      {/* Global Seamless Ambient Glow Layer */}
      <div className="fixed inset-0 z-[-1] pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-radial from-[var(--glow-magenta)] to-transparent opacity-40 blur-3xl -z-10"></div>
        <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-gradient-radial from-[rgba(6,182,212,0.12)] to-transparent opacity-30 blur-3xl -z-10"></div>
        <div className="absolute bottom-1/4 right-0 w-[600px] h-[600px] bg-gradient-radial from-[rgba(139,92,246,0.15)] to-transparent opacity-30 blur-3xl -z-10"></div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[800px] h-[400px] bg-gradient-radial from-[rgba(139,92,246,0.18)] via-[rgba(6,182,212,0.1)] to-transparent blur-3xl -z-10"></div>
      </div>

      <Navbar />

      <main className="pt-16 sm:pt-20 flex-1 flex flex-col w-full">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
