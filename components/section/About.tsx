'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';

const services = [
  'Product interfaces',
  'Web development',
  'Creative direction',
  'Visual systems',
];

export default function About() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="about" className="about-section section-block" aria-labelledby="about-title">
      <div className="section-shell about-grid">
        <motion.div
          className="about-portrait"
          initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-15%' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src="/images/profile/profile.png"
            alt="Portrait of Trian Aprilianto"
            fill
            sizes="(max-width: 767px) 100vw, 42vw"
            className="about-portrait-image"
          />
          <div className="portrait-caption">
            <span>Trian Aprilianto</span>
            <span>Designer / Developer</span>
          </div>
        </motion.div>

        <div className="about-copy">
          <span className="section-index">02 / About</span>
          <h2 id="about-title">
            Curious by nature.
            <span>Practical by design.</span>
          </h2>
          <p className="about-lead">
            I move between design and development to turn early ideas into clear,
            useful digital experiences. My work combines visual sensitivity with
            the patience to make the details function properly.
          </p>
          <p>
            I&apos;m especially interested in products where interface, technology,
            and identity need to feel like one coherent system.
          </p>

          <div className="service-list" aria-label="Capabilities">
            {services.map((service, index) => (
              <div key={service}>
                <span>0{index + 1}</span>
                <strong>{service}</strong>
              </div>
            ))}
          </div>

          <a href="https://github.com/trianapriliant" target="_blank" rel="noopener noreferrer" className="text-link">
            More about how I work <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
