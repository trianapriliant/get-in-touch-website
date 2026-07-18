'use client';

import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import InnerPage from '@/components/layout/InnerPage';
import { experienceData } from '@/data/experience';

export default function ExperiencePage() {
  const [activeExperience, setActiveExperience] = useState(0);

  return (
    <InnerPage
      index="05"
      eyebrow="Experience"
      title="Work that shaped how I think."
      intro="A concise record of the roles, environments, and responsibilities that have shaped my approach to design and development."
    >
      <div className="experience-list">
        {experienceData.map((experience, index) => {
          const isActive = activeExperience === index;

          return (
            <article key={experience.id} className={`experience-entry${isActive ? ' is-active' : ''}`}>
              <button
                type="button"
                className="experience-trigger"
                onClick={() => setActiveExperience(index)}
                aria-expanded={isActive}
              >
                <span className="detail-number">{String(index + 1).padStart(2, '0')}</span>
                <span className="experience-role">
                  <strong>{experience.position}</strong>
                  <span>{experience.company}</span>
                </span>
                <span className="experience-period">{experience.period}</span>
                <ChevronDown size={18} aria-hidden="true" />
              </button>
              {isActive && (
                <div className="experience-detail">
                  <p>{experience.description}</p>
                  <div>
                    <span className="detail-label">Selected responsibilities</span>
                    <ul>
                      {experience.responsibilities.map((responsibility) => (
                        <li key={responsibility}>{responsibility}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </InnerPage>
  );
}
