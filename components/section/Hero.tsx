'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import dynamic from 'next/dynamic';

const LiquidEther = dynamic(() => import('@/components/visual/LiquidEther'), {
  ssr: false,
});

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="top" className="hero-section" aria-labelledby="hero-title">
      <div className="hero-liquid" aria-hidden="true">
        {!reduceMotion && (
          <LiquidEther
            colors={['#2af5d2', '#0c8f7c', '#8cf7e5']}
            mouseForce={14}
            cursorSize={92}
            resolution={0.34}
            iterationsPoisson={20}
            iterationsViscous={18}
            autoDemo
            autoSpeed={0.28}
            autoIntensity={1.4}
            autoResumeDelay={2400}
          />
        )}
      </div>
      <div className="hero-vignette" aria-hidden="true" />

      <div className="section-shell hero-content">
        <motion.div
          className="hero-kicker"
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
        >
          <span className="availability-dot" aria-hidden="true" />
          Available for selected projects
        </motion.div>

        <motion.h1
          id="hero-title"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.72, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          I design digital products{' '}
          <span>and build what makes them work.</span>
        </motion.h1>

        <motion.div
          className="hero-bottom"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2 }}
        >
          <p>
            Designer and developer focused on useful interfaces, thoughtful systems,
            and visual experiments for the web.
          </p>
          <div className="hero-actions">
            <a href="#work" className="button-primary">
              Explore selected work <ArrowDown size={16} />
            </a>
            <a href="#contact" className="button-secondary">
              Let&apos;s work together <ArrowUpRight size={16} />
            </a>
          </div>
        </motion.div>

        <div className="hero-meta" aria-label="Profile summary">
          <span>Based in Indonesia</span>
          <span>Design · Development · Creative technology</span>
          <span>Scroll to explore ↓</span>
        </div>
      </div>
    </section>
  );
}
