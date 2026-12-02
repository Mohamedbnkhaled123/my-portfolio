'use client';

import React from 'react';
import { LazyMotion } from 'framer-motion';

const loadFeatures = () =>
  new Promise<typeof import('framer-motion').domAnimation>((resolve) => {
    const load = () => import('framer-motion').then((res) => resolve(res.domAnimation));
    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      window.requestIdleCallback(load, { timeout: 1500 });
    } else {
      setTimeout(load, 250);
    }
  });

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      {children}
    </LazyMotion>
  );
}
