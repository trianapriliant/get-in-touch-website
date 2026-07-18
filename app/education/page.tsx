import InnerPage from '@/components/layout/InnerPage';
import { educationData } from '@/data/education';

export default function EducationPage() {
  return (
    <InnerPage
      index="06"
      eyebrow="Education"
      title="A foundation in science and curiosity."
      intro="Formal education gave me an analytical foundation. Independent practice taught me how to turn that thinking into useful digital work."
    >
      <div className="education-list">
        {educationData.map((education, index) => (
          <article key={education.id} className="education-entry">
            <div className="education-marker">
              <span>{String(index + 1).padStart(2, '0')}</span>
              <i aria-hidden="true" />
            </div>
            <div className="education-main">
              <span className="detail-label">{education.period}</span>
              <h2>{education.institution}</h2>
              <h3>{education.degree}</h3>
              <p>{education.description}</p>
            </div>
            <div className="education-score">
              <span>Academic note</span>
              <strong>{education.gpa}</strong>
            </div>
          </article>
        ))}
      </div>
    </InnerPage>
  );
}
