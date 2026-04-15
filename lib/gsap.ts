"use client";

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLayoutEffect, useEffect } from 'react';

// Ensure plugins are only registered on the client-side
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
  
  // Default ScrollTrigger config for all reveal animations
  ScrollTrigger.defaults({
    start: 'top 82%',
    toggleActions: 'play none none none'
  });
}

export const useIsomorphicLayoutEffect = 
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export { gsap, ScrollTrigger };
