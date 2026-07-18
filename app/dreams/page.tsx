import InnerPage from '@/components/layout/InnerPage';

const aspirations = [
  ['Useful technology', 'Create products that improve everyday life through clarity, empathy, and real utility—not novelty alone.'],
  ['Inclusive practice', 'Help make accessibility and thoughtful design part of the foundation instead of something added at the end.'],
  ['Work with meaning', 'Contribute to education, research, sustainability, and other spaces where digital work can create lasting value.'],
  ['Shared knowledge', 'Keep learning openly, contribute to the community, and eventually help other designers and developers grow.'],
];

export default function DreamsPage() {
  return (
    <InnerPage
      index="10"
      eyebrow="Aspirations"
      title="Ambition, with a reason behind it."
      intro="The kind of future I want to move toward—professionally, creatively, and in the impact the work leaves behind."
    >
      <div className="aspiration-grid">
        {aspirations.map(([title, description], index) => (
          <article key={title}>
            <span className="detail-number">{String(index + 1).padStart(2, '0')}</span>
            <h2>{title}</h2>
            <p>{description}</p>
          </article>
        ))}
      </div>
      <blockquote className="detail-quote">
        <p>Stay curious enough to ask better questions, and practical enough to make the answers useful.</p>
      </blockquote>
    </InnerPage>
  );
}
