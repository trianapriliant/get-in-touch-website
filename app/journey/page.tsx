import InnerPage from '@/components/layout/InnerPage';

const chapters = [
  {
    title: 'A scientific starting point',
    text: 'My path began in physics, where patient observation, structured experiments, and learning how to question assumptions became part of my everyday thinking.',
  },
  {
    title: 'Discovering the web',
    text: 'Design and development gave that analytical mindset a more immediate canvas. I became interested in how a few deliberate decisions could make technology clearer and more useful.',
  },
  {
    title: 'Learning through real work',
    text: 'Internships, freelance projects, and self-directed experiments taught me to work with constraints, communicate with different people, and carry ideas from rough concepts into functioning outcomes.',
  },
  {
    title: 'Still moving forward',
    text: 'The direction continues to evolve. I am building a practice where product thinking, interface design, code, and visual curiosity can strengthen one another.',
  },
];

export default function JourneyPage() {
  return (
    <InnerPage
      index="09"
      eyebrow="Journey"
      title="The path was never perfectly linear."
      intro="A few chapters that explain how science, curiosity, and making things gradually became one connected practice."
    >
      <div className="chapter-list">
        {chapters.map((chapter, index) => (
          <article key={chapter.title}>
            <span className="detail-number">{String(index + 1).padStart(2, '0')}</span>
            <h2>{chapter.title}</h2>
            <p>{chapter.text}</p>
          </article>
        ))}
      </div>
    </InnerPage>
  );
}
