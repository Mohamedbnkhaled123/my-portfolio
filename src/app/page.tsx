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
      {/* Global Seamless Ambient Glow Layer (pure radial gradients, zero blur filter cost) */}
      <div className="fixed inset-0 z-[-1] pointer-events-none" aria-hidden="true">
        <div
          className="absolute -top-24 -right-24 w-[640px] h-[640px] opacity-40"
          style={{ background: 'radial-gradient(circle, var(--glow-magenta) 0%, transparent 70%)' }}
        />
        <div
          className="absolute top-1/3 -left-24 w-[640px] h-[640px] opacity-30"
          style={{ background: 'radial-gradient(circle, rgba(6,182,212,0.16) 0%, transparent 70%)' }}
        />
        <div
          className="absolute bottom-1/4 -right-24 w-[720px] h-[720px] opacity-30"
          style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.18) 0%, transparent 70%)' }}
        />
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[960px] h-[480px] opacity-40"
          style={{ background: 'radial-gradient(ellipse at bottom, rgba(139,92,246,0.18) 0%, rgba(6,182,212,0.1) 40%, transparent 72%)' }}
        />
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
