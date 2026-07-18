import InnerPage from '@/components/layout/InnerPage';
import { microProjectsData, ongoingProjectsData, type WorkInProgress } from '@/data/projectsOngoing';

function WorkCard({ project, index, compact = false }: { project: WorkInProgress; index: number; compact?: boolean }) {
  return (
    <article className={`now-card${compact ? ' now-card-compact' : ''}`}>
      <div className={`now-cover now-cover-${project.tone}`} aria-hidden="true">
        <span>{String(index + 1).padStart(2, '0')}</span>
        <strong>{project.title.slice(0, 2).toUpperCase()}</strong>
        <i />
      </div>
      <div className="now-card-copy">
        <div><span className="status-pill">{project.status}</span><span className="detail-label">{project.descriptor}</span></div>
        <h2>{project.title}</h2>
        <p>{project.description}</p>
      </div>
    </article>
  );
}

export default function ProjectsOngoingPage() {
  return (
    <InnerPage
      index="08"
      eyebrow="Now"
      title="Ideas currently taking shape."
      intro="Products in active development and smaller experiments made to test an interaction, workflow, or playful idea."
    >
      <div className="now-section">
        <div className="now-section-heading">
          <span className="section-index">01 / Products in progress</span>
          <p>Longer-form products being designed and developed toward a complete release.</p>
        </div>
        <div className="now-grid now-grid-products">
          {ongoingProjectsData.map((project, index) => <WorkCard key={project.id} project={project} index={index} />)}
        </div>
      </div>

      <div className="now-section">
        <div className="now-section-heading">
          <span className="section-index">02 / Micro projects</span>
          <p>Small, focused builds where one useful idea is enough reason to make something.</p>
        </div>
        <div className="now-grid now-grid-micro">
          {microProjectsData.map((project, index) => <WorkCard key={project.id} project={project} index={index + ongoingProjectsData.length} compact />)}
        </div>
      </div>
    </InnerPage>
  );
}
