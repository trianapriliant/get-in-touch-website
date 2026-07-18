import Image from 'next/image';
import { skillsBottom, skillsTop } from '@/data/skills';

type DisplaySkill = {
  name: string;
  src?: string;
  color?: string;
};

const defaultGroups = [
  { title: 'Build', skills: skillsTop },
  { title: 'Create', skills: skillsBottom },
];

type SkillMarqueeProps = {
  skills?: DisplaySkill[];
  direction?: 'right' | 'left';
};

export default function SkillMarquee({ skills, direction }: SkillMarqueeProps = {}) {
  const groups = skills
    ? [{ title: direction === 'right' ? 'Build' : 'Create', skills }]
    : defaultGroups;

  return (
    <section id="stack" className="stack-section section-block" aria-labelledby="stack-title">
      <div className="section-shell">
        <div className="section-heading-row compact">
          <div>
            <span className="section-index">03 / Toolkit</span>
            <h2 id="stack-title">Tools change. Curiosity stays.</h2>
          </div>
          <p>A working set of technologies and creative tools—not a checklist.</p>
        </div>

        <div className="stack-groups">
          {groups.map((group) => (
            <div key={group.title} className="stack-group">
              <h3>{group.title}</h3>
              <div className="stack-list">
                {group.skills.map((skill) => (
                  <div key={skill.name} className="stack-item">
                    {skill.src && (
                      <Image
                        src={skill.src}
                        alt=""
                        width={24}
                        height={24}
                        className="stack-icon"
                      />
                    )}
                    <span>{skill.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
