import InnerPage from '@/components/layout/InnerPage';

const interests = [
  { name: 'Photography', note: 'Light, composition, everyday stories', number: '01' },
  { name: 'Reading', note: 'Science fiction, psychology, technology', number: '02' },
  { name: 'Cooking', note: 'Process, improvisation, shared tables', number: '03' },
  { name: 'Gaming', note: 'Systems, storytelling, interaction', number: '04' },
  { name: 'Outdoors', note: 'Distance from screens and new perspective', number: '05' },
  { name: 'New tools', note: '3D, motion, sound, unfamiliar workflows', number: '06' },
];

export default function HobbiesPage() {
  return (
    <InnerPage
      index="11"
      eyebrow="Outside work"
      title="The interests that keep the work alive."
      intro="Things I return to away from the screen—and the unexpected ways they continue to influence how I observe and create."
    >
      <div className="interest-list">
        {interests.map((interest) => (
          <article key={interest.name}>
            <span className="detail-number">{interest.number}</span>
            <h2>{interest.name}</h2>
            <p>{interest.note}</p>
          </article>
        ))}
      </div>
    </InnerPage>
  );
}
