'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { projects } from '@/data/projects';
import type { Project } from '@/types/project';

function ProjectVisual({ project }: { project: Project }) {
  if (project.visual === 'ollo') {
    return (
      <div className="project-visual project-visual-ollo">
        <span className="ollo-orbit orbit-one" aria-hidden="true" />
        <span className="ollo-orbit orbit-two" aria-hidden="true" />
        <div className="ollo-cover-top">
          <Image src={project.image} alt="Ollo app icon" width={104} height={104} className="ollo-app-icon" />
          <span>Built with Flutter</span>
        </div>
        <div className="ollo-device" aria-hidden="true">
          <div className="ollo-device-status"><span>9:41</span><span>● ●</span></div>
          <div className="ollo-device-greeting"><span>Good morning</span><strong>Your money</strong></div>
          <div className="ollo-balance-card">
            <span>Total balance</span>
            <strong>Rp 12.480.000</strong>
            <small>+8.4% this month</small>
          </div>
          <div className="ollo-chart-card">
            <div><span>Spending overview</span><strong>July</strong></div>
            <div className="ollo-chart-bars"><i /><i /><i /><i /><i /><i /><i /></div>
          </div>
          <div className="ollo-quick-row"><span>＋<small>Record</small></span><span>◎<small>Scan</small></span><span>↗<small>Transfer</small></span></div>
        </div>
        <div className="ollo-floating-card" aria-hidden="true"><span>Voice record</span><strong>“Lunch 35k”</strong><i /></div>
        <div className="ollo-cover-copy">
          <span>Personal finance, made calmer.</span>
          <strong>OLLO</strong>
        </div>
        <div className="ollo-metrics" aria-label="Ollo download milestones">
          {project.metrics?.map((metric) => (
            <span key={metric.label}><strong>{metric.value}</strong><small>{metric.label}</small></span>
          ))}
        </div>
      </div>
    );
  }

  if (project.visual === 'timeblck') {
    return (
      <div className="project-visual project-visual-timeblck" aria-hidden="true">
        <div className="timeblck-cover-bar"><span>Timeblck</span><span>Today · 08:00—18:00</span></div>
        <div className="timeblck-board">
          <div className="timeblck-row"><span>08:00</span><i className="timeblock timeblock-mint timeblock-long"><b>Deep work</b><small>08:00—10:30</small></i></div>
          <div className="timeblck-row"><span>10:30</span><i className="timeblock timeblock-violet"><b>Review</b><small>45 min</small></i></div>
          <div className="timeblck-row"><span>12:00</span><i className="timeblock timeblock-empty" /></div>
          <div className="timeblck-row"><span>13:00</span><i className="timeblock timeblock-amber timeblock-medium"><b>Build</b><small>2 hours</small></i></div>
        </div>
        <span className="timeblck-cover-note">Shape time visually.</span>
      </div>
    );
  }

  if (project.visual === 'stalll') {
    return (
      <div className="project-visual project-visual-stalll" aria-hidden="true">
        <div className="stalll-cover-bar"><span>stalll.page/trian</span><span>Infinite canvas</span></div>
        <div className="stalll-bento">
          <div className="stalll-tile stalll-profile"><span>Creator profile</span><strong>Trian.</strong><small>Designer · Developer</small></div>
          <div className="stalll-tile stalll-color"><span>Style</span><i /><i /><i /></div>
          <div className="stalll-tile stalll-links"><span>Links</span><strong>Everything, one place ↗</strong></div>
          <div className="stalll-tile stalll-product"><span>Product</span><strong>Digital pack</strong><small>$24</small></div>
          <div className="stalll-tile stalll-note"><span>Drag. Resize. Make it yours.</span></div>
        </div>
      </div>
    );
  }

  if (project.visual === 'invoice') {
    return (
      <div className="project-visual project-visual-invoice">
        <div className="invoice-cover-bar"><span>InvoiceBooth</span><span>INV—024</span></div>
        <div className="invoice-sheet">
          <div><span>Invoice for</span><strong>Northstar Studio</strong></div>
          <div className="invoice-lines"><i /><i /><i /></div>
          <div className="invoice-total"><span>Total due</span><strong>$4,280</strong></div>
        </div>
        <span className="invoice-cover-note">Create · Preview · Export</span>
      </div>
    );
  }

  return null;
}

export default function ProjectGallery() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="work" className="work-section section-block" aria-labelledby="work-title">
      <div className="section-shell">
        <div className="section-heading-row">
          <div>
            <span className="section-index">01 / Selected work</span>
            <h2 id="work-title">Products in the real world.</h2>
          </div>
          <p>
            Live products across mobile, productivity, commerce, and practical tools—designed and built from idea to release.
          </p>
        </div>

        <div className="featured-grid">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              className={`featured-project featured-project-${index + 1}`}
              initial={reduceMotion ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-12%' }}
              transition={{ duration: 0.62, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`project-image-link project-image-link-${project.visual}`}
                aria-label={`Open ${project.title}`}
              >
                <ProjectVisual project={project} />
                <span className="project-open" aria-hidden="true"><ArrowUpRight size={20} /></span>
              </Link>
              <div className="project-copy">
                <div><span>{String(index + 1).padStart(2, '0')}</span><span>{project.category}</span></div>
                <div className="project-copy-main">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-links" aria-label={`${project.title} links`}>
                    {project.links.map((link) => (
                      <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">
                        {link.label} <ArrowUpRight size={13} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
